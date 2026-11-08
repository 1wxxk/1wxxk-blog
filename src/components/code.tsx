import { Children, type ReactNode, type ComponentPropsWithoutRef } from "react";
import { codeToHtml, type BundledLanguage } from "shiki";
import { CopyFrame, TabGroup } from "./code-client";

export async function CodeBlock({
  code,
  language = "java",
  title,
}: {
  code: string;
  language?: string;
  title?: string;
}) {
  let html: string;
  try {
    html = await codeToHtml(code.trim(), {
      lang: language as BundledLanguage,
      themes: { light: "github-light", dark: "github-dark" },
    });
  } catch {
    html = await codeToHtml(code.trim(), {
      lang: "text",
      themes: { light: "github-light", dark: "github-dark" },
    });
  }
  return (
    <CopyFrame label={title || language} source={code.trim()}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </CopyFrame>
  );
}
export function MdxPre({
  children,
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  return (
    <CopyFrame label="source">
      <pre {...props}>{children}</pre>
    </CopyFrame>
  );
}
export async function CodeTabs({
  tabs,
  labels,
  children,
}: {
  tabs?: { label: string; code: string; language?: string }[];
  labels?: string[];
  children?: ReactNode;
}) {
  if (tabs)
    return (
      <TabGroup labels={tabs.map((t) => t.label)}>
        {await Promise.all(
          tabs.map(async (t, i) => (
            <CodeBlock
              key={i}
              code={t.code}
              language={t.language}
              title={t.label}
            />
          )),
        )}
      </TabGroup>
    );
  return (
    <TabGroup
      labels={
        labels || Children.toArray(children).map((_, i) => `파일 ${i + 1}`)
      }
    >
      {children}
    </TabGroup>
  );
}
