import confetti from "canvas-confetti";
import toast from "react-hot-toast";

export function triggerConfetti() {
  confetti({
    particleCount: 80,
    spread: 250,
    origin: { x: 0.2, y: 0.6 },
  });

  confetti({
    particleCount: 80,
    spread: 250,
    origin: { x: 0.8, y: 0.6 },
  });
}

export function showTestFeedback(result) {
  if (!result) return;

  if (!result.success) {
    toast.error("Code execution failed!");
    return;
  }

  if (result.testsPassed === true) {
    triggerConfetti();
    toast.success("All tests passed! Great job!");
  } else if (result.testsPassed === false) {
    toast.error("Tests failed. Check your output!");
  }
}
