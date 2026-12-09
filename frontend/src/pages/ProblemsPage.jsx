import { useMemo, useState } from "react";
import { Link } from "react-router";
import Navbar from "../components/Navbar";

import { PROBLEMS } from "../data/problems";
import { ChevronRightIcon, Code2Icon, SearchIcon, XIcon } from "lucide-react";
import { filterProblems, getDifficultyBadgeClass } from "../lib/utils";

const DIFFICULTY_FILTERS = ["All", "Easy", "Medium", "Hard"];

function ProblemsPage() {
  const problems = Object.values(PROBLEMS);
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");

  const filteredProblems = useMemo(
    () => filterProblems(problems, searchQuery, difficultyFilter),
    [problems, searchQuery, difficultyFilter]
  );

  const easyProblemsCount = problems.filter((p) => p.difficulty === "Easy").length;
  const mediumProblemsCount = problems.filter((p) => p.difficulty === "Medium").length;
  const hardProblemsCount = problems.filter((p) => p.difficulty === "Hard").length;

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
        {/* HEADER */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-4xl font-bold mb-1.5 sm:mb-2">Practice Problems</h1>
          <p className="text-sm sm:text-base text-base-content/70">
            Sharpen your coding skills with these curated problems
          </p>
        </div>

        {/* SEARCH & FILTER BAR */}
        <div className="card bg-base-100 shadow-sm mb-6">
          <div className="card-body p-4 flex flex-col md:flex-row md:items-center gap-4">
            <div className="relative flex-1">
              <SearchIcon className="size-4 text-base-content/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search problems by title, topic, or difficulty..."
                className="input input-bordered w-full pl-10 pr-10"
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
                  className={`btn btn-sm ${
                    difficultyFilter === level ? "btn-primary" : "btn-ghost"
                  }`}
                >
                  {level}
                </button>
              ))}
              <span className="text-sm text-base-content/60 ml-auto sm:ml-2">
                {filteredProblems.length} / {problems.length}
              </span>
            </div>
          </div>
        </div>

        {/* PROBLEMS LIST */}
        <div className="space-y-4">
          {filteredProblems.length > 0 ? (
            filteredProblems.map((problem) => (
              <Link
                key={problem.id}
                to={`/problem/${problem.id}`}
                className="card bg-base-100 hover:scale-[1.01] transition-transform"
              >
                <div className="card-body p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    {/* LEFT SIDE */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start sm:items-center gap-3 mb-2">
                        <div className="size-10 sm:size-12 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Code2Icon className="size-5 sm:size-6 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h2 className="text-base sm:text-xl font-bold">{problem.title}</h2>
                            <span className={`badge badge-sm sm:badge-md ${getDifficultyBadgeClass(problem.difficulty)}`}>
                              {problem.difficulty}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-base-content/60">{problem.category}</p>
                        </div>
                      </div>
                      <p className="text-sm sm:text-base text-base-content/80 mb-1 sm:mb-3">{problem.description.text}</p>
                    </div>
                    {/* RIGHT SIDE */}

                    <div className="flex items-center justify-end sm:justify-start gap-1.5 sm:gap-2 text-primary text-sm sm:text-base shrink-0">
                      <span className="font-medium">Solve</span>
                      <ChevronRightIcon className="size-4 sm:size-5" />
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="card bg-base-100">
              <div className="card-body items-center text-center py-12">
                <SearchIcon className="size-10 text-base-content/30 mb-2" />
                <h3 className="text-lg font-semibold">No matching problems found</h3>
                <p className="text-sm text-base-content/60">
                  Try a different title, topic, or difficulty filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setDifficultyFilter("All");
                  }}
                  className="btn btn-primary btn-sm mt-3"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* STATS FOOTER */}
        <div className="mt-8 sm:mt-12 card bg-base-100 shadow-lg">
          <div className="card-body">
            <div className="stats stats-vertical lg:stats-horizontal">
              <div className="stat">
                <div className="stat-title">Total Problems</div>
                <div className="stat-value text-primary">{problems.length}</div>
              </div>

              <div className="stat">
                <div className="stat-title">Easy</div>
                <div className="stat-value text-success">{easyProblemsCount}</div>
              </div>
              <div className="stat">
                <div className="stat-title">Medium</div>
                <div className="stat-value text-warning">{mediumProblemsCount}</div>
              </div>
              <div className="stat">
                <div className="stat-title">Hard</div>
                <div className="stat-value text-error">{hardProblemsCount}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ProblemsPage;
