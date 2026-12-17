import React from "react";
import test from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import MessageContent from "../src/components/MessageContent";
import { lessons } from "../src/lessons";
import { lessonDetails } from "../src/lessonDetails";
test("renders response tables as tables instead of pipe-separated paragraphs", () => {
  const html = renderToStaticMarkup(
    <MessageContent
      role="assistant"
      text={"| Checkout | Pricing |\n| --- | --- |\n| v1 | Passed |"}
    />,
  );
  assert.match(html, /<table>/);
  assert.match(html, /<th>Checkout<\/th>/);
  assert.match(html, /<td>Passed<\/td>/);
  assert.match(html, /table-scroll/);
});
test("keeps code blocks, inline code and multiline input readable", () => {
  const html = renderToStaticMarkup(
    <MessageContent
      role="assistant"
      text={
        "Use `price`.\n\n```js\nconst price = 25;\nconsole.log(price);\n```"
      }
    />,
  );
  assert.match(
    html.replace(/<\/?span[^>]*>/g, ""),
    /<pre><code class="language-js hljs">const price = 25;\nconsole.log\(price\);\n<\/code><\/pre>/,
  );
  assert.match(html, /hljs-keyword/);
  assert.match(html, /Copy code/);
  const input = renderToStaticMarkup(
    <MessageContent role="user" text={"first line\n  second_line()"} />,
  );
  assert.match(input, /plain-message/);
  assert.ok(input.includes("first line\n  second_line()"));
});
test("compatibility prompts retain raw context but display structured JSON and source separately", () => {
  const text =
    'Explain these existing compatibility results. Results: [{"passed":true,"checkout":"v1"}] Example source: const x = 1;';
  const html = renderToStaticMarkup(<MessageContent role="user" text={text} />);
  assert.match(html, /Request context and recorded results/);
  assert.match(html, /Service source/);
  assert.match(html, /Original request/);
  assert.ok(html.includes("const x = 1;"));
  assert.match(html.replace(/<[^>]*>/g,""), /&quot;passed&quot;: true/);
});
test("escapes unsafe raw HTML and replaces prose em dashes without altering code", () => {
  const html = renderToStaticMarkup(
    <MessageContent
      role="assistant"
      text={"A — B\n\n`a—b`\n\n<script>alert(1)</script>"}
    />,
  );
  assert.ok(html.includes("A - B"));
  assert.ok(html.includes("a—b"));
  assert.ok(!html.includes("<script>"));
});
test("every lesson has definitions, detailed explanations and a code example", () => {
  assert.equal(lessons.length, 50);
  for (const lesson of lessons) {
    const details = lessonDetails[lesson.id];
    assert.equal(details.terms.length, 3);
    assert.ok(details.explanation.join(" ").split(/\s+/).length > 100);
    assert.ok(details.code.includes("\n"));
    assert.ok(details.mistake.length > 50);
  }
});

test("response links preserve their destination",()=>{const html=renderToStaticMarkup(<MessageContent role="assistant" text="[Reference](https://example.com/reference)"/>);assert.ok(html.includes('href="https://example.com/reference"'));assert.ok(html.includes('rel="noreferrer"'));});
