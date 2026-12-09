import axiosInstance from "./axios";

export async function executeCode(language, code) {
  try {
    const { data } = await axiosInstance.post("/code/execute", {
      language,
      code,
    });

    return {
      success: true,
      output: data.stdout || data.output || data.stderr || "No output",
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      error: error.response?.data?.message || error.message || "Execution failed",
    };
  }
}
