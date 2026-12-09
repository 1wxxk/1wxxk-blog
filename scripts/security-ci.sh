#!/usr/bin/env bash
set -euo pipefail
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp/bin" "$tmp/rules/gate" "$tmp/rules/review"
fetch() {
  local url="$1" digest="$2" dest="$3"
  curl --fail --silent --show-error --location --retry 2 --max-time 120 "$url" -o "$dest"
  printf '%s  %s\n' "$digest" "$dest" | sha256sum -c -
}
install_tool() {
  local name="$1" url="$2" digest="$3"
  mkdir -p "$tmp/$name"
  fetch "$url" "$digest" "$tmp/$name.tar.gz"
  tar -xzf "$tmp/$name.tar.gz" -C "$tmp/$name"
  local binary
  binary="$(find "$tmp/$name" -type f -name "$name" -print -quit)"
  test -n "$binary"
  install -m 755 "$binary" "$tmp/bin/$name"
}
install_tool gitleaks https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz 551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb
install_tool actionlint https://github.com/rhysd/actionlint/releases/download/v1.7.12/actionlint_1.7.12_linux_amd64.tar.gz 8aca8db96f1b94770f1b0d72b6dddcb1ebb8123cb3712530b08cc387b349a3d8
install_tool zizmor https://github.com/zizmorcore/zizmor/releases/download/v1.33.1/zizmor-x86_64-unknown-linux-gnu.tar.gz 3e6a301c7a820a2501915f5a9de8c0486da82bdec7965f068477538a98743d43
"$tmp/bin/actionlint" -color=false
"$tmp/bin/zizmor" --offline .github/workflows
"$tmp/bin/gitleaks" git --redact=100 --no-banner --log-opts="--all" --exit-code 1 .
base=https://raw.githubusercontent.com/semgrep/semgrep-rules/8eb1ac1eaf0926a8b0434a68552f74edcda40db4
fetch "$base/javascript/browser/security/dom-based-xss.yaml" d34055a348ee0d5e6f5587825bd14c9546997550e624e3966e5ef8438f86381d "$tmp/rules/gate/dom-based-xss.yaml"
fetch "$base/javascript/browser/security/eval-detected.yaml" 356589363d16cda8bd2ca1d296ce2b6953105ee4c751ddbbc9bcde5849341811 "$tmp/rules/gate/eval-detected.yaml"
fetch "$base/javascript/lang/security/detect-eval-with-expression.yaml" 3b8fe2524b094c72c34aaa6d21b0408ffdac2471a335125cf726993253777951 "$tmp/rules/gate/detect-eval-with-expression.yaml"
fetch "$base/javascript/browser/security/insecure-document-method.yaml" c2071baab4896cb66b3337ef2d901c9c772a6cbcfd4b2c942efb74ee0be3b7f3 "$tmp/rules/review/insecure-document-method.yaml"
fetch "$base/typescript/react/security/audit/react-dangerouslysetinnerhtml.yaml" 794094512be7f7dcaa49a4b1edf621dbdf1f984b4f29ab09a23538c0e59c2136 "$tmp/rules/review/react-dangerouslysetinnerhtml.yaml"
image=semgrep/semgrep@sha256:0c8dfa7aa1ca8c50233ec9110e8cd88d139dedd603d56507493f74c6f4b3e062
docker pull "$image"
scan() {
  docker run --rm --network none -v "$PWD:/src:ro" -v "$tmp/rules:/rules:ro" -w /src "$image" semgrep scan --metrics=off --disable-version-check "$@"
}
scan --strict --error --config /rules/gate src public/my-cheongyak/app.js public/my-cheongyak/http-status.js public/my-cheongyak/modules
scan --strict --config /rules/review --json src public/my-cheongyak/app.js public/my-cheongyak/http-status.js public/my-cheongyak/modules > "$tmp/review.json"
mkdir -p test-results
python3 - "$tmp/review.json" <<'PY'
import json,sys
with open(sys.argv[1]) as f: d=json.load(f)
summary={"findings":[{"rule":x["check_id"],"path":x["path"],"line":x["start"]["line"],"severity":x["extra"]["severity"]} for x in d["results"]],"errors":len(d.get("errors",[]))}
with open("test-results/security-review.json","w") as f:json.dump(summary,f,indent=2)
print("Review candidates:",len(summary["findings"]),"scanner errors:",summary["errors"])
if summary["errors"]:sys.exit(1)
PY
