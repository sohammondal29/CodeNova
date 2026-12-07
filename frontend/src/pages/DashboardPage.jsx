import { useNavigate } from "react-router";
import { useUser } from "@clerk/clerk-react";
import { useState } from "react";
import {
  useActiveSessions,
  useCreateSession,
  useJoinSession,
  useJoinSessionByCallId,
  useMyRecentSessions,
} from "../hooks/useSessions";

import Navbar from "../components/Navbar";
import WelcomeSection from "../components/WelcomeSection";
import StatsCards from "../components/StatsCards";
import ActiveSessions from "../components/ActiveSessions";
import RecentSessions from "../components/RecentSessions";
import CreateSessionModal from "../components/CreateSessionModal";
import JoinByCallIdModal from "../components/JoinByCallIdModal";

function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useUser();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [selectedSessionToJoin, setSelectedSessionToJoin] = useState(null);
  const [roomConfig, setRoomConfig] = useState({
    problem: "",
    difficulty: "",
  });

  const createSessionMutation = useCreateSession();
  const joinSessionMutation = useJoinSession();
  const joinByCallIdMutation = useJoinSessionByCallId();

  const { data: activeSessionsData, isLoading: loadingActiveSessions } =
    useActiveSessions();
  const { data: recentSessionsData, isLoading: loadingRecentSessions } =
    useMyRecentSessions();

  const handleCreateRoom = () => {
    if (!roomConfig.problem || !roomConfig.difficulty) return;

    createSessionMutation.mutate(
      {
        problem: roomConfig.problem,
        difficulty: roomConfig.difficulty.toLowerCase(),
      },
      {
        onSuccess: (data) => {
          setShowCreateModal(false);
          navigate(`/session/${data.session._id}`);
        },
      }
    );
  };

  const handleJoinWithCallId = (callId) => {
    const onSuccess = (data) => {
      setShowJoinModal(false);
      setSelectedSessionToJoin(null);
      navigate(`/session/${data.session._id}`);
    };

    if (selectedSessionToJoin) {
      joinSessionMutation.mutate(
        { id: selectedSessionToJoin._id, callId },
        { onSuccess }
      );
      return;
    }

    joinByCallIdMutation.mutate(callId, { onSuccess });
  };

  const activeSessions = activeSessionsData?.sessions || [];
  const recentSessions = recentSessionsData?.sessions || [];

  const isUserInSession = (session) => {
    if (!user?.id) return false;

    return (
      session.host?.clerkId === user.id ||
      session.participant?.clerkId === user.id
    );
  };

  return (
    <>
      <div className="min-h-screen bg-base-300 flex flex-col">
        <Navbar />

        <div className="flex-1">
          <WelcomeSection
            onCreateSession={() => setShowCreateModal(true)}
            onJoinByCallId={() => {
              setSelectedSessionToJoin(null);
              setShowJoinModal(true);
            }}
          />

          {/* Grid layout */}
          <div className="container mx-auto px-6 pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <StatsCards
                activeSessionsCount={activeSessions.length}
                recentSessionsCount={recentSessions.length}
              />
              <ActiveSessions
                sessions={activeSessions}
                isLoading={loadingActiveSessions}
                isUserInSession={isUserInSession}
                onJoinSession={(session) => {
                  setSelectedSessionToJoin(session);
                  setShowJoinModal(true);
                }}
              />
            </div>

            <RecentSessions
              sessions={recentSessions}
              isLoading={loadingRecentSessions}
            />
          </div>
        </div>

        {/* Footer at the very bottom */}
        <div className="w-full pb-8 text-center text-sm text-base-content/50">
          <p>Created by Soham Mondal</p>
          <p>
            For any query contact{" "}
            <a
              href="mailto:sohammondal29@gmail.com"
              className="text-primary hover:underline"
            >
              sohammondal29@gmail.com
            </a>
          </p>
        </div>
      </div>

      <CreateSessionModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        roomConfig={roomConfig}
        setRoomConfig={setRoomConfig}
        onCreateRoom={handleCreateRoom}
        isCreating={createSessionMutation.isPending}
      />

      <JoinByCallIdModal
        isOpen={showJoinModal}
        onClose={() => {
          setShowJoinModal(false);
          setSelectedSessionToJoin(null);
        }}
        onJoin={handleJoinWithCallId}
        isJoining={
          joinSessionMutation.isPending || joinByCallIdMutation.isPending
        }
        targetSession={selectedSessionToJoin}
      />
    </>
  );
}

export default DashboardPage;