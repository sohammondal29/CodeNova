import { useUser } from "@clerk/clerk-react";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { sessionApi } from "../api/sessions";
import { useEndSession, useJoinSession, useSessionById } from "../hooks/useSessions";
import { LANGUAGE_CONFIG, PROBLEMS } from "../data/problems";
import { executeCode } from "../lib/piston";
import Navbar from "../components/Navbar";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { evaluateTestOutput, getDifficultyBadgeClass } from "../lib/utils";
import { showTestFeedback } from "../lib/testFeedback";
import {
  BookOpenIcon,
  CheckIcon,
  Code2Icon,
  CopyIcon,
  EyeIcon,
  EyeOffIcon,
  KeyRoundIcon,
  Loader2Icon,
  LockIcon,
  LogOutIcon,
  PhoneOffIcon,
  VideoIcon,
} from "lucide-react";
import toast from "react-hot-toast";
import CodeEditorPanel from "../components/CodeEditorPanel";
import OutputPanel from "../components/OutputPanel";
import { socket } from "../lib/socket";

import useStreamClient from "../hooks/useStreamClient";
import { StreamCall, StreamVideo } from "@stream-io/video-react-sdk";
import VideoCallUI from "../components/VideoCallUI";

const INTERVIEW_DURATION = 60 * 60; // 60 minutes

function SessionPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useUser();
  const queryClient = useQueryClient();

  const [output, setOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showConnectionError, setShowConnectionError] = useState(false);
  const [timeLeft, setTimeLeft] = useState(INTERVIEW_DURATION);
  const [joinCallId, setJoinCallId] = useState("");
  const [copiedCallId, setCopiedCallId] = useState(false);
  const [showCallId, setShowCallId] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [mobileTab, setMobileTab] = useState("problem");
  const [hasUnreadChat, setHasUnreadChat] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const handleChange = (e) => setIsMobile(e.matches);
    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const hasAutoEndedRef = useRef(false);
  const hasRedirectedRef = useRef(false);
  const hasCodeSyncedRef = useRef(false);

  useEffect(() => {
    hasAutoEndedRef.current = false;
    hasRedirectedRef.current = false;
    hasCodeSyncedRef.current = false;
    setHasUnreadChat(false);
  }, [id]);

  const redirectToDashboard = useCallback(
    (message) => {
      if (hasRedirectedRef.current) return;
      hasRedirectedRef.current = true;
      queryClient.invalidateQueries({ queryKey: ["activeSessions"] });
      queryClient.invalidateQueries({ queryKey: ["myRecentSessions"] });
      if (message) {
        toast(message);
      }
      navigate("/dashboard");
    },
    [navigate, queryClient]
  );

  const {
    data: sessionData,
    isLoading: loadingSession,
    error: sessionError,
    refetch,
  } = useSessionById(id);

  const joinSessionMutation = useJoinSession();
  const endSessionMutation = useEndSession();

  const session = sessionData?.session;

  const isHost = session?.host?.clerkId === user?.id;
  const isParticipant = session?.participant?.clerkId === user?.id;

  const { call, isInitializingCall, streamClient, chatClient, channel } = useStreamClient(
    session,
    loadingSession,
    isHost,
    isParticipant
  );

  const problemData = session?.problem
    ? Object.values(PROBLEMS).find((p) => p.title === session.problem)
    : null;

  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [code, setCode] = useState(
    problemData?.starterCode?.[selectedLanguage] || ""
  );

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const getTimerColor = () => {
    if (timeLeft <= 5 * 60) return "text-error";
    if (timeLeft <= 10 * 60) return "text-warning";
    return "text-success";
  };

  // redirect when session ends
  useEffect(() => {
    if (!session || loadingSession) return;

    if (session.status === "completed") {
      redirectToDashboard();
    }
  }, [session, loadingSession, redirectToDashboard]);

  // listen for server-broadcast session completion
  useEffect(() => {
    const handleSessionEnded = ({ sessionId } = {}) => {
      if (sessionId && sessionId !== id) return;
      redirectToDashboard("Session has ended.");
    };

    socket.on("session-ended", handleSessionEnded);

    return () => {
      socket.off("session-ended", handleSessionEnded);
    };
  }, [id, redirectToDashboard]);

  // populate starter code once on load if no synced room code has arrived yet
  useEffect(() => {
    if (!hasCodeSyncedRef.current && problemData?.starterCode?.[selectedLanguage]) {
      setCode(problemData.starterCode[selectedLanguage]);
    }
  }, [problemData, selectedLanguage]);

  // timer based on session createdAt so both users see the same countdown and auto-end at 00:00
  useEffect(() => {
    if (!session?.createdAt || session?.status !== "active") return;

    const startTime = new Date(session.createdAt).getTime();
    let intervalId = null;
    let participantFallbackId = null;
    let retryTimeoutId = null;

    const finalizeExpiredSession = async () => {
      if (hasAutoEndedRef.current || hasRedirectedRef.current) return;
      if (!isHost && !isParticipant) {
        refetch();
        return;
      }

      hasAutoEndedRef.current = true;

      try {
        await sessionApi.endSession(id);
        redirectToDashboard("Session time reached 00:00. Session ended.");
      } catch (error) {
        const statusCode = error?.response?.status;
        // Handle slight client/server clock skew if server still sees a moment remaining
        if (statusCode === 403) {
          hasAutoEndedRef.current = false;
          retryTimeoutId = setTimeout(() => {
            refetch();
            finalizeExpiredSession();
          }, 2000);
          return;
        }
        refetch();
      }
    };

    const updateTimer = () => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const remaining = Math.max(INTERVIEW_DURATION - elapsed, 0);
      setTimeLeft(remaining);

      if (remaining === 0) {
        if (intervalId) {
          clearInterval(intervalId);
          intervalId = null;
        }

        if (isHost) {
          finalizeExpiredSession();
        } else if (isParticipant) {
          // Allow host or backend sweep a brief moment to complete first
          participantFallbackId = setTimeout(finalizeExpiredSession, 1500);
        } else {
          refetch();
        }
      }
    };

    updateTimer();
    intervalId = setInterval(updateTimer, 1000);

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (participantFallbackId) clearTimeout(participantFallbackId);
      if (retryTimeoutId) clearTimeout(retryTimeoutId);
    };
  }, [
    session?.createdAt,
    session?.status,
    isHost,
    isParticipant,
    id,
    refetch,
    redirectToDashboard,
  ]);

  // join socket room and restore latest room snapshot on load or reconnect
  useEffect(() => {
    if (!session?.callId) return;

    const joinRoom = () => {
      socket.emit("join-room", session.callId);
      console.log("JOINED ROOM:", session.callId);
    };

    const handleRoomState = ({ code: savedCode, language: savedLanguage, output: savedOutput } = {}) => {
      if (savedLanguage && savedLanguage in LANGUAGE_CONFIG) {
        hasCodeSyncedRef.current = true;
        setSelectedLanguage(savedLanguage);
      }

      if (savedCode !== undefined) {
        hasCodeSyncedRef.current = true;
        setCode(savedCode);
      }

      if (savedOutput !== undefined) {
        setOutput(savedOutput);
      }
    };

    socket.on("room-state", handleRoomState);
    socket.on("connect", joinRoom);

    if (socket.connected) {
      joinRoom();
    }

    return () => {
      socket.off("room-state", handleRoomState);
      socket.off("connect", joinRoom);
    };
  }, [session?.callId]);

  // receive realtime code updates
  useEffect(() => {
    const handleReceiveCode = ({ code: newCode, language: newLanguage } = {}) => {
      console.log("RECEIVED CODE");

      if (newCode !== undefined) {
        hasCodeSyncedRef.current = true;
        setCode(newCode);
      }

      if (newLanguage && newLanguage in LANGUAGE_CONFIG) {
        hasCodeSyncedRef.current = true;
        setSelectedLanguage(newLanguage);
      }
    };

    socket.on("receive-code", handleReceiveCode);

    return () => {
      socket.off("receive-code", handleReceiveCode);
    };
  }, []);

  // receive realtime output updates
  useEffect(() => {
    const handleReceiveOutput = ({ output: newOutput }) => {
      setOutput(newOutput);
      setIsRunning(false);
      showTestFeedback(newOutput);
    };

    socket.on("receive-output", handleReceiveOutput);

    return () => {
      socket.off("receive-output", handleReceiveOutput);
    };
  }, []);

  // show connection error only after delay
  useEffect(() => {
    let timeout;

    if (!isInitializingCall && (!streamClient || !call)) {
      timeout = setTimeout(() => {
        setShowConnectionError(true);
      }, 5000);
    } else {
      setShowConnectionError(false);
    }

    return () => clearTimeout(timeout);
  }, [isInitializingCall, streamClient, call]);

  const handleLanguageChange = async (e) => {
    const newLang = e.target.value;

    hasCodeSyncedRef.current = true;
    setSelectedLanguage(newLang);

    const starterCode = problemData?.starterCode?.[newLang] || "";

    setCode(starterCode);
    setOutput(null);

    // sync language and clear stale output snapshot
    if (session?.callId) {
      socket.emit("code-change", {
        roomId: session.callId,
        code: starterCode,
        language: newLang,
      });
      socket.emit("output-change", {
        roomId: session.callId,
        output: null,
      });
    }
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput(null);

    const result = await executeCode(selectedLanguage, code);
    const evaluatedOutput = evaluateTestOutput(result, problemData, selectedLanguage);

    setOutput(evaluatedOutput);

    // sync output and test status with peer
    if (session?.callId) {
      socket.emit("output-change", {
        roomId: session.callId,
        output: evaluatedOutput,
      });
    }

    setIsRunning(false);
    showTestFeedback(evaluatedOutput);
  };

  const handleEndSession = () => {
    if (confirm("Are you sure you want to end this session?")) {
      hasRedirectedRef.current = true;
      endSessionMutation.mutate(id, {
        onSuccess: () => {
          navigate("/dashboard");
        },
        onError: () => {
          hasRedirectedRef.current = false;
        },
      });
    }
  };

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    const trimmed = joinCallId.trim();
    if (!trimmed) return;

    joinSessionMutation.mutate(
      { id, callId: trimmed },
      {
        onSuccess: () => {
          setJoinCallId("");
          refetch();
        },
      }
    );
  };

  const handleCopyCallId = async () => {
    if (!session?.callId) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(session.callId);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = session.callId;
      textArea.setAttribute("readonly", "");
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(textArea);

      if (!copied) {
        toast.error("Failed to copy Call ID");
        return;
      }
    }

    setCopiedCallId(true);
    toast.success("Call ID copied!");
    setTimeout(() => setCopiedCallId(false), 2000);
  };

  if (loadingSession) {
    return (
      <div className="min-h-dvh bg-base-100 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2Icon className="w-10 h-10 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (sessionError || !session) {
    return (
      <div className="min-h-dvh bg-base-100 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
          <div className="card bg-base-200 border border-base-300 shadow-xl max-w-md w-full">
            <div className="card-body p-5 sm:p-6 items-center text-center">
              <h2 className="card-title text-2xl">Session Not Found</h2>
              <p className="text-base-content/70">
                This coding session does not exist or is no longer available.
              </p>
              <button
                onClick={() => navigate("/dashboard")}
                className="btn btn-primary mt-4"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isHost && !isParticipant) {
    if (session.participant) {
      return (
        <div className="min-h-dvh bg-base-100 flex flex-col">
          <Navbar />
          <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
            <div className="card bg-base-200 border border-base-300 shadow-xl max-w-md w-full">
              <div className="card-body p-5 sm:p-6 items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-error/10 flex items-center justify-center mb-2">
                  <LockIcon className="w-8 h-8 text-error" />
                </div>
                <h2 className="card-title text-2xl">Session is Full</h2>
                <p className="text-base-content/70">
                  This 1-on-1 coding session already has 2 participants.
                </p>
                <button
                  onClick={() => navigate("/dashboard")}
                  className="btn btn-primary mt-4"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-dvh bg-base-100 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
          <div className="card bg-base-200 border-2 border-primary/20 shadow-xl max-w-md w-full">
            <div className="card-body p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-primary/10 rounded-xl">
                  <KeyRoundIcon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="card-title text-2xl">Enter Call ID to Join</h2>
                  <p className="text-sm text-base-content/60">
                    Ask the host for the unique session Call ID
                  </p>
                </div>
              </div>

              <div className="bg-base-100 rounded-xl p-4 my-3 border border-base-300 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-lg">{session.problem}</span>
                  <span
                    className={`badge badge-sm ${getDifficultyBadgeClass(
                      session.difficulty
                    )}`}
                  >
                    {session.difficulty?.slice(0, 1).toUpperCase() +
                      session.difficulty?.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-base-content/60">
                  Host: {session.host?.name}
                </p>
              </div>

              <form onSubmit={handleJoinSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="label">
                    <span className="label-text font-semibold">Call ID</span>
                    <span className="label-text-alt text-error">*</span>
                  </label>
                  <input
                    type="text"
                    className="input input-bordered w-full font-mono tracking-wider"
                    placeholder="e.g. CN-A7K9M2P4"
                    value={joinCallId}
                    onChange={(e) => setJoinCallId(e.target.value)}
                    autoFocus
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate("/dashboard")}
                    className="btn btn-ghost"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary gap-2"
                    disabled={joinSessionMutation.isPending || !joinCallId.trim()}
                  >
                    {joinSessionMutation.isPending ? (
                      <Loader2Icon className="w-4 h-4 animate-spin" />
                    ) : (
                      <KeyRoundIcon className="w-4 h-4" />
                    )}
                    {joinSessionMutation.isPending ? "Verifying..." : "Join Session"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const difficultyLabel = session?.difficulty
    ? session.difficulty.slice(0, 1).toUpperCase() + session.difficulty.slice(1)
    : "Easy";

  const callIdPill =
    (isHost || isParticipant) && session?.callId ? (
      <div className="inline-flex items-center gap-1.5 badge badge-outline badge-primary h-auto py-1.5 px-2.5 md:py-3 md:px-3 font-mono text-xs md:text-sm whitespace-nowrap max-w-full">
        <KeyRoundIcon className="w-3.5 h-3.5 shrink-0" />
        <span className="truncate">
          Call ID: {showCallId ? session.callId : "••••••••••"}
        </span>
        <button
          type="button"
          onClick={() => setShowCallId((prev) => !prev)}
          className="btn btn-ghost btn-xs px-1 min-h-0 h-5 shrink-0"
          title={showCallId ? "Hide Call ID" : "Show Call ID"}
        >
          {showCallId ? (
            <EyeOffIcon className="w-3.5 h-3.5" />
          ) : (
            <EyeIcon className="w-3.5 h-3.5" />
          )}
        </button>
        <button
          type="button"
          onClick={handleCopyCallId}
          className="btn btn-ghost btn-xs px-1 min-h-0 h-5 shrink-0"
          title="Copy Call ID"
        >
          {copiedCallId ? (
            <CheckIcon className="w-3.5 h-3.5 text-success" />
          ) : (
            <CopyIcon className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    ) : null;

  const statusControls = (
    <div className="flex items-center gap-2 md:gap-3 flex-nowrap shrink-0">
      <span
        className={`badge badge-md md:badge-lg whitespace-nowrap shrink-0 ${getDifficultyBadgeClass(
          session?.difficulty
        )}`}
      >
        {difficultyLabel}
      </span>

      <span className={`badge badge-md md:badge-lg whitespace-nowrap shrink-0 ${getTimerColor()}`}>
        {formatTime(timeLeft)}
      </span>

      {isHost && session?.status === "active" && (
        <button
          onClick={handleEndSession}
          disabled={endSessionMutation.isPending}
          className="btn btn-error btn-xs md:btn-sm gap-1.5 md:gap-2 whitespace-nowrap shrink-0"
        >
          {endSessionMutation.isPending ? (
            <Loader2Icon className="w-3.5 h-3.5 md:w-4 md:h-4 animate-spin" />
          ) : (
            <LogOutIcon className="w-3.5 h-3.5 md:w-4 md:h-4" />
          )}
          <span>End Session</span>
        </button>
      )}

      {session?.status === "completed" && (
        <span className="badge badge-ghost badge-md md:badge-lg whitespace-nowrap shrink-0">
          Completed
        </span>
      )}
    </div>
  );

  const problemBodySections = (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      {problemData?.description && (
        <div className="bg-base-100 rounded-xl shadow-sm p-4 md:p-5 border border-base-300">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-base-content">
            Description
          </h2>
          <div className="space-y-3 text-sm md:text-base leading-relaxed">
            <p className="text-base-content/90">
              {problemData.description.text}
            </p>
            {problemData.description.notes?.map((note, idx) => (
              <p key={idx} className="text-base-content/90">
                {note}
              </p>
            ))}
          </div>
        </div>
      )}

      {problemData?.examples && problemData.examples.length > 0 && (
        <div className="bg-base-100 rounded-xl shadow-sm p-4 md:p-5 border border-base-300">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-base-content">
            Examples
          </h2>

          <div className="space-y-4">
            {problemData.examples.map((example, idx) => (
              <div key={idx}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="badge badge-sm">{idx + 1}</span>
                  <p className="font-semibold text-base-content">
                    Example {idx + 1}
                  </p>
                </div>

                <div className="bg-base-200 rounded-lg p-3 md:p-4 font-mono text-xs md:text-sm space-y-1.5 overflow-x-auto">
                  <div className="flex flex-col sm:flex-row sm:gap-2">
                    <span className="text-primary font-bold min-w-[70px]">
                      Input:
                    </span>
                    <span className="break-words">{example.input}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:gap-2">
                    <span className="text-secondary font-bold min-w-[70px]">
                      Output:
                    </span>
                    <span className="break-words">{example.output}</span>
                  </div>

                  {example.explanation && (
                    <div className="pt-2 border-t border-base-300 mt-2">
                      <span className="text-base-content/60 font-sans text-xs">
                        <span className="font-semibold">Explanation:</span>{" "}
                        {example.explanation}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {problemData?.constraints && problemData.constraints.length > 0 && (
        <div className="bg-base-100 rounded-xl shadow-sm p-4 md:p-5 border border-base-300">
          <h2 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-base-content">
            Constraints
          </h2>

          <ul className="space-y-2 text-base-content/90">
            {problemData.constraints.map((constraint, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="text-primary">•</span>
                <code className="text-xs md:text-sm break-words">{constraint}</code>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const codeEditorElement = (
    <CodeEditorPanel
      selectedLanguage={selectedLanguage}
      code={code}
      isRunning={isRunning}
      onLanguageChange={handleLanguageChange}
      onCodeChange={(value) => {
        hasCodeSyncedRef.current = true;
        setCode(value);

        if (session?.callId) {
          socket.emit("code-change", {
            roomId: session.callId,
            code: value,
            language: selectedLanguage,
          });
        }
      }}
      onRunCode={handleRunCode}
    />
  );

  const videoPanelContent = (
    <div className="h-full bg-base-200 p-3 md:p-4 overflow-auto">
      {isInitializingCall ? (
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <Loader2Icon className="w-10 h-10 md:w-12 md:h-12 mx-auto animate-spin text-primary mb-4" />
            <p className="text-base md:text-lg">Connecting to video call...</p>
          </div>
        </div>
      ) : showConnectionError ? (
        <div className="h-full flex items-center justify-center">
          <div className="card bg-base-100 shadow-xl max-w-md">
            <div className="card-body items-center text-center">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-error/10 rounded-full flex items-center justify-center mb-4">
                <PhoneOffIcon className="w-10 h-10 md:w-12 md:h-12 text-error" />
              </div>
              <h2 className="card-title text-xl md:text-2xl">Connection Failed</h2>
              <p className="text-sm md:text-base text-base-content/70">
                Unable to connect to the video call
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-full min-h-[420px]">
          <StreamVideo client={streamClient}>
            <StreamCall call={call}>
              <VideoCallUI
                chatClient={chatClient}
                channel={channel}
                isVisible={!isMobile || mobileTab === "video"}
                onUnreadChange={setHasUnreadChat}
              />
            </StreamCall>
          </StreamVideo>
        </div>
      )}
    </div>
  );

  return (
    <div className="h-dvh bg-base-100 flex flex-col overflow-hidden">
      <Navbar />

      {isMobile ? (
        <div className="flex-1 min-h-0 flex flex-col">
          {/* MOBILE SESSION SUMMARY & TAB SWITCHER */}
          <div className="bg-base-100 border-b border-base-300 px-3 py-2.5 space-y-2 shrink-0">
            <div className="min-w-0">
              <h1 className="text-lg font-bold text-base-content leading-tight truncate">
                {session?.problem || "Loading..."}
              </h1>
              <p className="text-xs text-base-content/60 truncate">
                {problemData?.category ? `${problemData.category} • ` : ""}
                Host: {session?.host?.name || "Loading..."} •{" "}
                {session?.participant ? 2 : 1}/2
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              {statusControls}
              {callIdPill}
            </div>

            <div className="grid grid-cols-3 gap-1.5 pt-0.5">
              <button
                type="button"
                onClick={() => setMobileTab("problem")}
                className={`btn btn-sm gap-1.5 ${
                  mobileTab === "problem" ? "btn-primary" : "btn-ghost bg-base-200"
                }`}
              >
                <BookOpenIcon className="size-4" />
                <span>Problem</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileTab("code")}
                className={`btn btn-sm gap-1.5 ${
                  mobileTab === "code" ? "btn-primary" : "btn-ghost bg-base-200"
                }`}
              >
                <Code2Icon className="size-4" />
                <span>Code</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileTab("video")}
                className={`btn btn-sm gap-1.5 relative ${
                  mobileTab === "video" ? "btn-primary" : "btn-ghost bg-base-200"
                }`}
              >
                <VideoIcon className="size-4" />
                <span>Video</span>
                {hasUnreadChat && mobileTab !== "video" && (
                  <span
                    className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-base-100 pointer-events-none"
                    aria-label="New chat message"
                  />
                )}
              </button>
            </div>
          </div>

          {/* MOBILE PANELS (kept mounted so editor state and video call persist across tab switches) */}
          <div
            className={
              mobileTab === "problem"
                ? "flex-1 min-h-0 overflow-y-auto bg-base-200"
                : "hidden"
            }
          >
            {problemBodySections}
          </div>

          <div
            className={
              mobileTab === "code"
                ? "flex-1 min-h-0 flex flex-col"
                : "hidden"
            }
          >
            <div className="flex-[65] min-h-0">{codeEditorElement}</div>
            <div className="flex-[35] min-h-[140px] border-t border-base-300">
              <OutputPanel output={output} />
            </div>
          </div>

          <div
            className={
              mobileTab === "video"
                ? "flex-1 min-h-0 flex flex-col"
                : "hidden"
            }
          >
            {videoPanelContent}
          </div>
        </div>
      ) : (
        <div className="flex-1 min-h-0">
          <PanelGroup direction="horizontal">
            {/* LEFT PANEL */}
            <Panel defaultSize={50} minSize={30}>
              <PanelGroup direction="vertical">
                {/* PROBLEM PANEL */}
                <Panel defaultSize={50} minSize={20}>
                  <div className="h-full overflow-y-auto bg-base-200">
                    <div className="p-6 bg-base-100 border-b border-base-300">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="min-w-0">
                          <h1 className="text-3xl font-bold text-base-content">
                            {session?.problem || "Loading..."}
                          </h1>

                          {problemData?.category && (
                            <p className="text-base-content/60 mt-1">
                              {problemData.category}
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-3 mt-2">
                            <p className="text-base-content/60">
                              Host: {session?.host?.name || "Loading..."} •{" "}
                              {session?.participant ? 2 : 1}/2 participants
                            </p>

                            {callIdPill}
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-3 shrink-0">
                          {statusControls}
                        </div>
                      </div>
                    </div>

                    {problemBodySections}
                  </div>
                </Panel>

                <PanelResizeHandle className="h-2 bg-base-300 hover:bg-primary transition-colors cursor-row-resize" />

                {/* CODE PANEL */}
                <Panel defaultSize={50} minSize={20}>
                  <PanelGroup direction="vertical">
                    <Panel defaultSize={70} minSize={30}>
                      {codeEditorElement}
                    </Panel>

                    <PanelResizeHandle className="h-2 bg-base-300 hover:bg-primary transition-colors cursor-row-resize" />

                    <Panel defaultSize={30} minSize={15}>
                      <OutputPanel output={output} />
                    </Panel>
                  </PanelGroup>
                </Panel>
              </PanelGroup>
            </Panel>

            <PanelResizeHandle className="w-2 bg-base-300 hover:bg-primary transition-colors cursor-col-resize" />

            {/* VIDEO PANEL */}
            <Panel defaultSize={50} minSize={30}>
              {videoPanelContent}
            </Panel>
          </PanelGroup>
        </div>
      )}
    </div>
  );
}

export default SessionPage;