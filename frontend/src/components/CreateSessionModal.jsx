import { CheckIcon, Code2Icon, LoaderIcon, PlusIcon, SearchIcon, XIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { PROBLEMS } from "../data/problems";
import { filterProblems, getDifficultyBadgeClass } from "../lib/utils";

const DIFFICULTY_FILTERS = ["All", "Easy", "Medium", "Hard"];

function CreateSessionModal({
  isOpen,
  onClose,
  roomConfig,
  setRoomConfig,
  onCreateRoom,
  isCreating,
}) {
  const problems = Object.values(PROBLEMS);
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");

  useEffect(() => {
    if (!isOpen) {
      setSearchQuery("");
      setDifficultyFilter("All");
    }
  }, [isOpen]);

  const filteredProblems = useMemo(
    () => filterProblems(problems, searchQuery, difficultyFilter),
    [problems, searchQuery, difficultyFilter]
  );

  if (!isOpen) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-2xl">
        <h3 className="font-bold text-2xl mb-6">Create New Session</h3>

        <div className="space-y-6">
          {/* PROBLEM SEARCH & SELECTION */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="label p-0">
                <span className="label-text font-semibold">Select Problem</span>
                <span className="label-text-alt text-error ml-1">*</span>
              </label>
              <span className="text-xs text-base-content/60">
                {filteredProblems.length} of {problems.length} problems
              </span>
            </div>

            <div className="relative">
              <SearchIcon className="size-4 text-base-content/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && filteredProblems.length === 1) {
                    e.preventDefault();
                    const onlyMatch = filteredProblems[0];
                    setRoomConfig({
                      problem: onlyMatch.title,
                      difficulty: onlyMatch.difficulty,
                    });
                  }
                }}
                placeholder="Type to search problems (e.g. Two Sum, Dynamic Programming, Hard)..."
                className="input input-bordered w-full pl-10 pr-10"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="btn btn-ghost btn-xs btn-circle absolute right-2.5 top-1/2 -translate-y-1/2"
                  title="Clear search"
                >
                  <XIcon className="size-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {DIFFICULTY_FILTERS.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setDifficultyFilter(level)}
                  className={`btn btn-xs ${
                    difficultyFilter === level ? "btn-primary" : "btn-ghost"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            <div className="max-h-56 overflow-y-auto rounded-xl border border-base-300 bg-base-200/60 divide-y divide-base-300">
              {filteredProblems.length > 0 ? (
                filteredProblems.map((problem) => {
                  const isSelected = roomConfig.problem === problem.title;
                  return (
                    <button
                      key={problem.id}
                      type="button"
                      onClick={() =>
                        setRoomConfig({
                          difficulty: problem.difficulty,
                          problem: problem.title,
                        })
                      }
                      className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors hover:bg-base-300/60 ${
                        isSelected ? "bg-primary/10 border-l-4 border-primary" : ""
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold truncate">{problem.title}</span>
                          {isSelected && <CheckIcon className="size-4 text-primary shrink-0" />}
                        </div>
                        <p className="text-xs text-base-content/60 truncate">{problem.category}</p>
                      </div>
                      <span
                        className={`badge badge-sm shrink-0 ${getDifficultyBadgeClass(
                          problem.difficulty
                        )}`}
                      >
                        {problem.difficulty}
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="py-8 text-center text-sm text-base-content/60">
                  No problems match &ldquo;{searchQuery}&rdquo;
                </div>
              )}
            </div>
          </div>

          {/* ROOM SUMMARY */}
          {roomConfig.problem && (
            <div className="alert alert-success">
              <Code2Icon className="size-5" />
              <div>
                <p className="font-semibold">Room Summary:</p>
                <p>
                  Problem: <span className="font-medium">{roomConfig.problem}</span>
                </p>
                <p>
                  Max Participants: <span className="font-medium">2 (1-on-1 session)</span>
                </p>
                <p className="text-sm opacity-90 mt-1">
                  A unique Call ID will be generated for this session—share it so another user can
                  join.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="modal-action">
          <button className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>

          <button
            className="btn btn-primary gap-2"
            onClick={onCreateRoom}
            disabled={isCreating || !roomConfig.problem}
          >
            {isCreating ? (
              <LoaderIcon className="size-5 animate-spin" />
            ) : (
              <PlusIcon className="size-5" />
            )}

            {isCreating ? "Creating..." : "Create"}
          </button>
        </div>
      </div>
      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  );
}
export default CreateSessionModal;
