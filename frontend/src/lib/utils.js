export const getDifficultyBadgeClass = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case "easy":
      return "badge-success";
    case "medium":
      return "badge-warning";
    case "hard":
      return "badge-error";
    default:
      return "badge-ghost";
  }
};

export const filterProblems = (problems, searchQuery, difficultyFilter = "All") => {
  const query = searchQuery.trim().toLowerCase();

  return problems.filter((problem) => {
    const matchesDifficulty =
      difficultyFilter === "All" ||
      problem.difficulty?.toLowerCase() === difficultyFilter.toLowerCase();

    if (!matchesDifficulty) return false;
    if (!query) return true;

    return (
      problem.title?.toLowerCase().includes(query) ||
      problem.category?.toLowerCase().includes(query) ||
      problem.difficulty?.toLowerCase().includes(query)
    );
  });
};

export const normalizeOutput = (output = "") => {
  return String(output)
    .trim()
    .split("\n")
    .map((line) =>
      line
        .trim()
        .replace(/\[\s+/g, "[")
        .replace(/\s+\]/g, "]")
        .replace(/\s*,\s*/g, ",")
    )
    .filter((line) => line.length > 0)
    .join("\n");
};

export const checkIfTestsPassed = (actualOutput, expectedOutput) => {
  return normalizeOutput(actualOutput) === normalizeOutput(expectedOutput);
};

export const evaluateTestOutput = (result, problem, language) => {
  if (!result) return null;

  if (!result.success) {
    return {
      ...result,
      testsPassed: null,
    };
  }

  const expectedOutput = problem?.expectedOutput?.[language];
  if (expectedOutput === undefined) {
    return result;
  }

  const testsPassed = checkIfTestsPassed(result.output ?? "", expectedOutput);
  return {
    ...result,
    testsPassed,
    expectedOutput,
  };
};
