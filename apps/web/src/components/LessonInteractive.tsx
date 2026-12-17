import {HighlightedPre} from "./HighlightedCode";
import { additionalLessons } from "../additionalLessons";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
export default function Interactive({ topic }: { topic: string }) {
  const [n, setN] = useState(16);
  const [choice, setChoice] = useState("main");
  const [count, setCount] = useState(0);
  const extra = additionalLessons.find((l) => l.id === topic);
  if (extra)
    return (
      <section className="lab">
        <span className="muted">
          Guided prediction - educational simulation
        </span>
        <h3>{extra.subtitle}</h3>
        <p>{extra.text}</p>
        <label>
          Choose the expected approach
          <select value={choice} onChange={(e) => setChoice(e.target.value)}>
            <option value="">Select an approach</option>
            {extra.options.map((option, index) => (
              <option key={option} value={String(index)}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <button
          disabled={choice === "main" || choice === ""}
          onClick={() => setCount(count + 1)}
        >
          Check prediction
        </button>
        {count > 0 && (
          <p role="status">
            {choice === "0" ? "Correct. " : "Review this approach. "}
            {extra.feedback}
          </p>
        )}
      </section>
    );
  return (
    <section className="lab">
      <span className="muted">Interactive model · educational simulation</span>
      {topic === "html" ? (
        <>
          <label>
            Choose an element
            <select value={choice} onChange={(e) => setChoice(e.target.value)}>
              <option>main</option>
              <option>header</option>
              <option>button</option>
            </select>
          </label>
          <div className="structure">
            &lt;body&gt;
            <div className="highlight">
              &lt;{choice}&gt;{" "}
              {choice === "main"
                ? "Your page’s unique content"
                : choice === "header"
                  ? "Introduction and navigation"
                  : "An interactive action"}{" "}
              &lt;/{choice}&gt;
            </div>
            &lt;/body&gt;
          </div>
        </>
      ) : topic === "css" ? (
        <>
          <label>
            Padding: {n}px
            <input
              type="range"
              min="0"
              max="40"
              value={n}
              onChange={(e) => setN(+e.target.value)}
            />
          </label>
          <div className="box-model" style={{ padding: n }}>
            <div>200px content</div>
          </div>
          <p>Rendered width: {200 + n * 2}px (border excluded)</p>
        </>
      ) : topic === "javascript" ? (
        <>
          <label>
            Operation
            <select value={choice} onChange={(e) => setChoice(e.target.value)}>
              <option value="map">map(n =&gt; n * 2)</option>
              <option value="filter">filter(n =&gt; n &gt; 2)</option>
            </select>
          </label>
          <code>
            [1, 2, 3, 4] → {choice === "filter" ? "[3, 4]" : "[2, 4, 6, 8]"}
          </code>
        </>
      ) : topic === "typescript" ? (
        <>
          <label>
            Argument type
            <select value={choice} onChange={(e) => setChoice(e.target.value)}>
              <option value="number">number: 42</option>
              <option value="string">string: "42"</option>
            </select>
          </label>
          <HighlightedPre>function double(n: number) &#123; return n * 2; &#125;</HighlightedPre>
          <p>
            {choice === "string"
              ? "Type error: string is not assignable to number."
              : "Type check passes → 84"}
          </p>
        </>
      ) : topic === "react" ? (
        <>
          <HighlightedPre>const [count, setCount] = useState(0)</HighlightedPre>
          <div className="counter">{count}</div>
          <button onClick={() => setCount(count + 1)}>
            setCount(count + 1)
          </button>
          <p>State update → render → updated counter</p>
        </>
      ) : topic === "node" ? (
        <>
          <HighlightedPre>log('A'); setTimeout(() =&gt; log('B'), 0); log('C');</HighlightedPre>
          <button onClick={() => setCount(Math.min(3, count + 1))}>
            Advance event loop
          </button>
          <div className="pipeline">
            {["A · synchronous", "C · synchronous", "B · timer"]
              .slice(0, count)
              .map((x) => (
                <span key={x}>{x}</span>
              ))}
          </div>
        </>
      ) : topic === "express" ? (
        <>
          <label>
            Authentication middleware
            <select value={choice} onChange={(e) => setChoice(e.target.value)}>
              <option value="next">Call next()</option>
              <option value="stop">Send 401 response</option>
              <option value="hang">Do neither</option>
            </select>
          </label>
          <div className="pipeline">
            <span>Request</span>
            <ArrowRight />
            <span>Auth</span>
            <ArrowRight />
            <span>
              {choice === "stop"
                ? "401 Unauthorized"
                : choice === "hang"
                  ? "Waiting…"
                  : "Route → 200 OK"}
            </span>
          </div>
        </>
      ) : topic === "mongodb" ? (
        <>
          <label>
            Minimum price: {n}
            <input
              type="range"
              min="0"
              max="40"
              value={n}
              onChange={(e) => setN(+e.target.value)}
            />
          </label>
          <HighlightedPre>{`{ price: { $gte: ${n} } }`}</HighlightedPre>
          <div className="pipeline">
            {[
              { name: "Notebook", price: 10 },
              { name: "Keyboard", price: 25 },
              { name: "Mouse", price: 35 },
            ].map((x) => (
              <span style={{ opacity: x.price >= n ? 1 : 0.35 }} key={x.name}>
                {x.name} · ${x.price}
                {x.price >= n ? " · match" : ""}
              </span>
            ))}
          </div>
        </>
      ) : (
        <>
          <label>
            Assignment
            <select value={choice} onChange={(e) => setChoice(e.target.value)}>
              <option value="share">b = a</option>
              <option value="copy">b = a.copy()</option>
            </select>
          </label>
          <button onClick={() => setCount(count + 1)}>b.append(3)</button>
          <HighlightedPre>
            a ={" "}
            {JSON.stringify([
              1,
              2,
              ...(choice === "copy" ? [] : Array(count).fill(3)),
            ])}
            {"\n"}b = {JSON.stringify([1, 2, ...Array(count).fill(3)])}
          </HighlightedPre>
        </>
      )}
    </section>
  );
}
