import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, ArrowUpRight, Check } from "lucide-react";
import { api } from "../api";
import { lessons } from "../lessons";
export default function LearningInvitation({
  id,
  suggestion,
  onDismiss,
}: {
  id: string;
  suggestion: any;
  onDismiss: () => void;
}) {
  const [explored, setExplored] = useState(false);
  const [error, setError] = useState("");
  async function mark(status: string) {
    try {
      await api("/progress/" + suggestion.topic, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
      onDismiss();
    } catch (e: any) {
      setError(e.message);
    }
  }
  return (
    <section className="inline-learning">
      <BookOpen size={18} />
      <div>
        <strong>
          {lessons.find((l) => l.id === suggestion.topic)?.name} lesson
        </strong>
        <p>
          {suggestion.evidence}.{" "}
          {explored
            ? "Opened in a separate tab. Your coding task continues."
            : "Review the concept while your coding task continues."}
        </p>
      </div>
      {explored ? (
        <button className="plain" onClick={onDismiss}>
          <Check size={14} />
          Explored
        </button>
      ) : (
        <Link
          target="_blank"
          to={"/lesson/" + id + "/" + suggestion.topic}
          onClick={() => setExplored(true)}
        >
          Explore <ArrowUpRight size={14} />
        </Link>
      )}
      <button className="plain" onClick={() => mark("later")}>
        Learn later
      </button>
      <button className="plain" onClick={() => mark("known")}>
        Already know
      </button>
      {error && <p className="error">{error}</p>}
    </section>
  );
}
