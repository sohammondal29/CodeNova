import { KeyRoundIcon, LoaderIcon } from "lucide-react";
import { useEffect, useState } from "react";

function JoinByCallIdModal({
  isOpen,
  onClose,
  onJoin,
  isJoining,
  targetSession,
}) {
  const [callId, setCallId] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setCallId("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = callId.trim();
    if (!trimmed) return;
    onJoin(trimmed);
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-primary/10 rounded-xl">
            <KeyRoundIcon className="size-6 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-xl">Join Session with Call ID</h3>
            <p className="text-sm text-base-content/60">
              {targetSession
                ? `Enter the Call ID for "${targetSession.problem}"`
                : "Enter the unique Call ID shared by the session host"}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="label">
              <span className="label-text font-semibold">Call ID</span>
              <span className="label-text-alt text-error">*</span>
            </label>
            <input
              type="text"
              className="input input-bordered w-full font-mono tracking-wider"
              placeholder="e.g. CN-A7K9M2P4"
              value={callId}
              onChange={(e) => setCallId(e.target.value)}
              autoFocus
            />
          </div>

          <div className="modal-action mt-6">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClose}
              disabled={isJoining}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary gap-2"
              disabled={isJoining || !callId.trim()}
            >
              {isJoining ? (
                <LoaderIcon className="size-4 animate-spin" />
              ) : (
                <KeyRoundIcon className="size-4" />
              )}
              {isJoining ? "Joining..." : "Join Session"}
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  );
}

export default JoinByCallIdModal;
