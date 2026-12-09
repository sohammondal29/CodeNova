import {
  CallingState,
  SpeakerLayout,
  useCallStateHooks,
  ToggleAudioPublishingButton,
  ToggleAudioOutputButton,
  ToggleVideoPublishingButton,
  ScreenShareButton,
  CancelCallButton,
} from "@stream-io/video-react-sdk";
import { Loader2Icon, MessageSquareIcon, UsersIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import {
  Channel,
  Chat,
  MessageInput,
  MessageList,
  Thread,
  Window,
} from "stream-chat-react";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import "stream-chat-react/dist/css/v2/index.css";
import { useTheme } from "../context/themeContext";

function VideoCallUI({ chatClient, channel, isVisible = true, onUnreadChange }) {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { useCallCallingState, useParticipantCount } = useCallStateHooks();
  const callingState = useCallCallingState();
  const participantCount = useParticipantCount();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [unreadChannelKey, setUnreadChannelKey] = useState(null);

  const isChatViewing = isChatOpen && isVisible;
  const isChatViewingRef = useRef(isChatViewing);
  isChatViewingRef.current = isChatViewing;

  const channelKey = channel?.cid || channel?.id || null;
  const hasUnreadMessages =
    Boolean(channelKey && unreadChannelKey === channelKey) && !isChatViewing;

  useEffect(() => {
    onUnreadChange?.(hasUnreadMessages);
  }, [hasUnreadMessages, onUnreadChange]);

  useEffect(() => {
    return () => {
      onUnreadChange?.(false);
    };
  }, [onUnreadChange]);

  useEffect(() => {
    if (!channel || !channelKey) return;

    let active = true;

    Promise.resolve().then(() => {
      if (!active || isChatViewingRef.current) return;
      if ((channel.countUnread?.() || 0) > 0) {
        setUnreadChannelKey(channelKey);
      }
    });

    const handleNewMessage = (event) => {
      const senderId = event?.user?.id || event?.message?.user?.id;
      if (chatClient?.userID && senderId === chatClient.userID) return;

      if (isChatViewingRef.current) {
        channel.markRead?.().catch(() => {});
        return;
      }

      setUnreadChannelKey(channelKey);
    };

    const subscription = channel.on("message.new", handleNewMessage);

    return () => {
      active = false;
      if (typeof subscription?.unsubscribe === "function") {
        subscription.unsubscribe();
      } else {
        channel.off?.("message.new", handleNewMessage);
      }
    };
  }, [channel, channelKey, chatClient]);

  useEffect(() => {
    if (!channel || !isChatViewing) return;

    Promise.resolve(channel.markRead?.())
      .catch(() => {})
      .finally(() => {
        setUnreadChannelKey((prev) => (prev === channelKey ? null : prev));
      });
  }, [channel, channelKey, isChatViewing]);

  const handleToggleChat = () => {
    setIsChatOpen((prev) => {
      const next = !prev;
      if (next) {
        setUnreadChannelKey(null);
      }
      return next;
    });
  };

  if (callingState === CallingState.JOINING) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <Loader2Icon className="w-12 h-12 mx-auto animate-spin text-primary mb-4" />
          <p className="text-lg">Joining call...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full min-h-[380px] flex gap-3 relative str-video">
      <div className="flex-1 min-w-0 min-h-0 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 bg-base-100 p-2.5 sm:p-3 rounded-lg shadow shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <UsersIcon className="w-4 h-4 sm:w-5 sm:h-5 text-primary shrink-0" />
            <span className="font-semibold text-sm sm:text-base truncate">
              {participantCount}{" "}
              {participantCount === 1 ? "participant" : "participants"}
            </span>
          </div>

          {chatClient && channel && (
            <button
              onClick={handleToggleChat}
              className={`btn btn-sm gap-2 shrink-0 relative ${
                isChatOpen ? "btn-primary" : "btn-ghost"
              }`}
              title={isChatOpen ? "Hide chat" : "Show chat"}
            >
              <MessageSquareIcon className="size-4" />
              <span>Chat</span>
              {hasUnreadMessages && (
                <span
                  className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-base-100 pointer-events-none"
                  aria-label="New chat message"
                />
              )}
            </button>
          )}
        </div>

        <div className="flex-1 min-h-[240px] bg-base-300 rounded-lg overflow-y-auto overflow-x-hidden relative">
          <SpeakerLayout />
        </div>

        <div className="bg-base-100 p-2 sm:p-3 rounded-lg shadow flex flex-wrap justify-center gap-2 sm:gap-3 shrink-0">
          <ToggleAudioPublishingButton />
          <ToggleVideoPublishingButton />
          <ToggleAudioOutputButton />
          <ScreenShareButton />
          <CancelCallButton onLeave={() => navigate("/dashboard")} />
        </div>
      </div>

      {chatClient && channel && (
        <div
          className={`h-full min-h-0 flex flex-col rounded-lg shadow overflow-hidden transition-all duration-300 ease-in-out ${
            isDark ? "bg-[#272a30]" : "bg-base-100 border border-base-300"
          } ${
            isChatOpen
              ? "absolute inset-0 z-20 w-full md:static md:inset-auto md:z-auto md:w-80 opacity-100"
              : "w-0 opacity-0 pointer-events-none"
          }`}
        >
          {isChatOpen && (
            <>
              <div
                className={`p-3 border-b flex items-center justify-between shrink-0 ${
                  isDark
                    ? "bg-[#1c1e22] border-[#3a3d44] text-white"
                    : "bg-base-200 border-base-300 text-base-content"
                }`}
              >
                <h3 className="font-semibold">Session Chat</h3>
                <button
                  onClick={() => setIsChatOpen(false)}
                  className="opacity-70 hover:opacity-100 transition-opacity"
                  title="Close chat"
                >
                  <XIcon className="size-5" />
                </button>
              </div>
              <div
                className={`flex-1 min-h-0 flex flex-col overflow-hidden ${
                  isDark ? "stream-chat-dark" : "stream-chat-light"
                }`}
              >
                <Chat
                  client={chatClient}
                  theme={isDark ? "str-chat__theme-dark" : "str-chat__theme-light"}
                >
                  <Channel channel={channel}>
                    <Window>
                      <MessageList />
                      <MessageInput />
                    </Window>
                    <Thread />
                  </Channel>
                </Chat>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default VideoCallUI;