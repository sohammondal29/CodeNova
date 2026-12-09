import { useState, useEffect } from "react";
import { StreamChat } from "stream-chat";
import toast from "react-hot-toast";
import { initializeStreamClient, disconnectStreamClient } from "../lib/stream";
import { sessionApi } from "../api/sessions";

let streamLifecycleQueue = Promise.resolve();

function enqueueStreamLifecycle(task) {
  const next = streamLifecycleQueue.then(task, task);
  streamLifecycleQueue = next.catch(() => {});
  return next;
}

async function teardownStreamSession(videoCall, chatClientInstance) {
  if (videoCall) {
    try {
      await videoCall.leave();
    } catch (error) {
      console.error("Error leaving video call:", error);
    }
  }

  if (chatClientInstance?.userID) {
    try {
      await chatClientInstance.disconnectUser();
    } catch (error) {
      console.error("Error disconnecting chat user:", error);
    }
  }

  try {
    await disconnectStreamClient();
  } catch (error) {
    console.error("Error disconnecting Stream video client:", error);
  }
}

function useStreamClient(session, loadingSession, isHost, isParticipant) {
  const [streamClient, setStreamClient] = useState(null);
  const [call, setCall] = useState(null);
  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [isInitializingCall, setIsInitializingCall] = useState(true);

  const callId = session?.callId;
  const sessionStatus = session?.status;

  useEffect(() => {
    if (loadingSession || !callId) return;
    if (!isHost && !isParticipant) return;
    if (sessionStatus === "completed") {
      setIsInitializingCall(false);
      return;
    }

    let cancelled = false;
    let videoCall = null;
    let chatClientInstance = null;

    const initCall = async () => {
      if (cancelled) return;

      setIsInitializingCall(true);

      try {
        const { token, userId, userName, userImage } =
          await sessionApi.getStreamToken();

        if (cancelled) return;

        const client = await initializeStreamClient(
          {
            id: userId,
            name: userName,
            image: userImage,
          },
          token
        );

        if (cancelled) return;
        setStreamClient(client);

        videoCall = client.call("default", callId);
        await videoCall.join({ create: true });

        if (cancelled) return;
        setCall(videoCall);

        const apiKey = import.meta.env.VITE_STREAM_API_KEY;
        chatClientInstance = StreamChat.getInstance(apiKey);

        if (
          chatClientInstance.userID &&
          chatClientInstance.userID !== userId
        ) {
          await chatClientInstance.disconnectUser();
        }

        if (!chatClientInstance.userID) {
          await chatClientInstance.connectUser(
            {
              id: userId,
              name: userName,
              image: userImage,
            },
            token
          );
        }

        if (cancelled) return;
        setChatClient(chatClientInstance);

        const chatChannel = chatClientInstance.channel("messaging", callId);
        await chatChannel.watch();

        if (cancelled) return;
        setChannel(chatChannel);
      } catch (error) {
        if (!cancelled) {
          console.error("Error initializing Stream:", error);
          toast.error("Failed to join video call");
        }
      } finally {
        if (!cancelled) {
          setIsInitializingCall(false);
        }
      }
    };

    enqueueStreamLifecycle(initCall);

    return () => {
      cancelled = true;
      enqueueStreamLifecycle(async () => {
        await teardownStreamSession(videoCall, chatClientInstance);
      });
      setStreamClient(null);
      setCall(null);
      setChatClient(null);
      setChannel(null);
    };
  }, [callId, sessionStatus, loadingSession, isHost, isParticipant]);

  return {
    streamClient,
    call,
    chatClient,
    channel,
    isInitializingCall,
  };
}

export default useStreamClient;