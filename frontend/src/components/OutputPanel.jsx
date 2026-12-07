import { CheckCircle2Icon, XCircleIcon } from "lucide-react";

function OutputPanel({ output }) {
  return (
    <div className="h-full bg-base-100 flex flex-col">
      <div className="px-4 py-2 bg-base-200 border-b border-base-300 font-semibold text-sm flex items-center justify-between gap-2">
        <span>Output</span>

        {output?.success && output?.testsPassed === true && (
          <span className="badge badge-success badge-sm gap-1">
            <CheckCircle2Icon className="size-3.5" />
            All Tests Passed
          </span>
        )}

        {output?.success && output?.testsPassed === false && (
          <span className="badge badge-error badge-sm gap-1">
            <XCircleIcon className="size-3.5" />
            Tests Failed
          </span>
        )}

        {output && !output.success && (
          <span className="badge badge-error badge-sm gap-1">
            <XCircleIcon className="size-3.5" />
            Execution Failed
          </span>
        )}
      </div>

      <div className="flex-1 overflow-auto p-4">
        {output === null ? (
          <p className="text-base-content/50 text-sm">Click "Run Code" to see the output here...</p>
        ) : output.success ? (
          output.testsPassed === false ? (
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-base-content/60 mb-1">
                  Your Output
                </p>
                <pre className="text-sm font-mono text-base-content whitespace-pre-wrap">
                  {output.output}
                </pre>
              </div>

              {output.expectedOutput !== undefined && (
                <div className="pt-2 border-t border-base-300">
                  <p className="text-xs font-semibold uppercase tracking-wide text-base-content/60 mb-1">
                    Expected Output
                  </p>
                  <pre className="text-sm font-mono text-success whitespace-pre-wrap">
                    {output.expectedOutput}
                  </pre>
                </div>
              )}
            </div>
          ) : (
            <pre className="text-sm font-mono text-success whitespace-pre-wrap">{output.output}</pre>
          )
        ) : (
          <div>
            {output.output && (
              <pre className="text-sm font-mono text-base-content whitespace-pre-wrap mb-2">
                {output.output}
              </pre>
            )}
            <pre className="text-sm font-mono text-error whitespace-pre-wrap">{output.error}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
export default OutputPanel;
