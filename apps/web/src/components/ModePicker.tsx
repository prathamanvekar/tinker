import { useRef, useEffect } from "react";
import { MessageSquare, Wrench, ChevronDown, Check } from "lucide-react";
export default function ModePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (mode: string) => void;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node) && ref.current)
        ref.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && ref.current) ref.current.open = false;
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <details ref={ref} className="mode-picker">
      <summary aria-label={"Task mode: " + value}>
        {value === "ask" ? <MessageSquare size={15} /> : <Wrench size={15} />}{" "}
        {value === "ask" ? "Ask" : "Build"}
        <ChevronDown size={13} />
      </summary>
      <div className="mode-options" role="group" aria-label="Task mode">
        {["ask", "build"].map((mode) => (
          <button
            type="button"
            key={mode}
            aria-label={
              mode === "ask"
                ? "Ask - read and explain code"
                : "Build - make repository changes"
            }
            aria-pressed={value === mode}
            onClick={() => {
              onChange(mode);
              if (ref.current) ref.current.open = false;
            }}
          >
            <span>
              <strong>{mode === "ask" ? "Ask" : "Build"}</strong>
              <small>
                {mode === "ask"
                  ? "Read and explain code"
                  : "Make changes in this repository"}
              </small>
            </span>
            {value === mode && <Check size={15} />}
          </button>
        ))}
      </div>
    </details>
  );
}
