import { useRef, useEffect, useState } from "react";
import { X } from "lucide-react";
import ProjectForm from "../pages/ProjectForm";
export default function ConnectProjectModal({
  onClose,
  onConnected,
}: {
  onClose: () => void;
  onConnected: (project: any) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    node.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = previous;
    };
  }, []);
  return (
    <dialog
      className="connect-project-modal"
      ref={dialog}
      aria-labelledby="connect-project-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) {
          const rect = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < rect.left ||
            e.clientX > rect.right ||
            e.clientY < rect.top ||
            e.clientY > rect.bottom
          )
            onClose();
        }
      }}
    >
      <button
        className="modal-close icon-button"
        aria-label="Close connect project"
        disabled={busy}
        onClick={onClose}
      >
        <X size={19} />
      </button>
      <ProjectForm embedded onConnected={onConnected} onBusyChange={setBusy} />
    </dialog>
  );
}
