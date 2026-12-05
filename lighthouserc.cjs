module.exports = {ci: {
  collect: {staticDistDir:"./out",numberOfRuns:3,url:["http://localhost/","http://localhost/blog.html","http://localhost/projects/my-cheongyak.html"],settings:{preset:"desktop",chromeFlags:"--headless --no-sandbox"}},
  assert: {assertions:{"categories:performance":["warn",{minScore:0.8}],"categories:accessibility":["warn",{minScore:0.9}],"categories:best-practices":["warn",{minScore:0.85}],"categories:seo":["warn",{minScore:0.9}]}},
  upload:{target:"filesystem",outputDir:"./.lighthouseci/reports"}
}};
