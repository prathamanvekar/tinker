import React from "react";
import hljs from "highlight.js/lib/core";
import javascript from "highlight.js/lib/languages/javascript";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import css from "highlight.js/lib/languages/css";
import python from "highlight.js/lib/languages/python";
import json from "highlight.js/lib/languages/json";
import bash from "highlight.js/lib/languages/bash";
import sql from "highlight.js/lib/languages/sql";
import yaml from "highlight.js/lib/languages/yaml";
import dockerfile from "highlight.js/lib/languages/dockerfile";
import graphql from "highlight.js/lib/languages/graphql";
for (const [name, grammar] of Object.entries({
  javascript,
  typescript,
  xml,
  css,
  python,
  json,
  bash,
  sql,
  yaml,
  dockerfile,
  graphql,
}))
  hljs.registerLanguage(name, grammar);
const aliases: Record<string, string> = {
  html: "xml",
  jsx: "javascript",
  tsx: "typescript",
  js: "javascript",
  ts: "typescript",
  py: "python",
  sh: "bash",
  shell: "bash",
  yml: "yaml",
  react: "javascript",
  node: "javascript",
  express: "javascript",
  mongodb: "javascript",
  nextjs: "javascript",
  vue: "xml",
  angular: "xml",
  svelte: "xml",
  tailwind: "xml",
  git: "bash",
  docker: "dockerfile",
  postgresql: "sql",
  mysql: "sql",
  sqlite: "sql",
  "github-actions": "yaml",
  kubernetes: "yaml",
  prisma: "typescript",
  zod: "typescript",
  jest: "javascript",
  vitest: "javascript",
  playwright: "javascript",
  redux: "javascript",
  zustand: "javascript",
  "tanstack-query": "javascript",
  "react-router": "xml",
  supabase: "javascript",
  npm: "bash",
  vite: "javascript",
  webpack: "javascript",
  eslint: "bash",
  prettier: "bash",
};
export default function HighlightedCode({
  code,
  language,
  className = "",
}: {
  code: string;
  language?: string;
  className?: string;
}) {
  const html = React.useMemo(() => {
    if (
      code.length > 20000 ||
      ["text", "plaintext", "txt"].includes(language || "")
    )
      return null;
    try {
      const resolved = aliases[language || ""] || language;
      return resolved && hljs.getLanguage(resolved)
        ? hljs.highlight(code, { language: resolved, ignoreIllegals: true })
            .value
        : hljs.highlightAuto(code, [
            "javascript",
            "xml",
            "python",
            "json",
            "bash",
            "sql",
          ]).value;
    } catch {
      return null;
    }
  }, [code, language]);
  return html === null ? (
    <code className={className}>{code}</code>
  ) : (
    <code
      className={className + " hljs"}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function HighlightedPre({children}:{children:React.ReactNode}){function text(node:React.ReactNode):string{if(typeof node==='string'||typeof node==='number')return String(node);if(Array.isArray(node))return node.map(text).join('');if(React.isValidElement<{children?:React.ReactNode}>(node))return text(node.props.children);return '';}return <pre><HighlightedCode code={text(children)}/></pre>;}
