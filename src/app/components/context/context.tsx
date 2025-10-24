"use client";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

interface Message {
  id: number;
  src: StaticImport;
  title: string;
  desc?: string;
}

interface MessageContextType {
  selectedMessage: Message | null;
  loading: boolean;
  progress: number;
  failed: boolean;
  sliderPos: number;
  retryCount: number;
  connected: boolean;
  handleMessageClick: (msg: Message) => void;
  simulateFailure: () => void;
  setSelectedMessage: React.Dispatch<React.SetStateAction<Message | null>>;
  connectManually: () => void;
}

export const MessageContext = createContext<MessageContextType | undefined>(
  undefined
);

export const useMessage = () => {
  const context = useContext(MessageContext);
  if (!context)
    throw new Error("useMessage must be used within a MessageProvider");
  return context;
};

export const MessageProvider = ({ children }: { children: ReactNode }) => {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [failed, setFailed] = useState(false);
  const [sliderPos, setSliderPos] = useState(0);
  const [retryCount, setRetryCount] = useState(0);
  const [connected, setConnected] = useState(false);

  // Reset connected state when selecting a new message
  useEffect(() => {
    if (selectedMessage) {
      setConnected(false);
    }
  }, [selectedMessage]);

  const simulateFailure = async () => {
    setLoading(true);
    setFailed(false);
    setSliderPos(0);
    setRetryCount(0);

    const maxRetries = 3;
    let attempt = 0;
    let success = false;

    while (attempt < maxRetries && !success) {
      setRetryCount(attempt + 1);
      try {
        console.log(`Attempt ${attempt + 1} of ${maxRetries}`);
        const response = await fetch("/api/error", { method: "GET" });

        if (!response.ok) {
          let errorData;
          try {
            errorData = await response.json();
          } catch {
            errorData = { error: "Invalid JSON response" };
          }
          console.error("API error:", errorData);
          attempt++;
          if (attempt < maxRetries)
            await new Promise((res) => setTimeout(res, 1000));
        } else {
          console.log("API success:", await response.json());
          success = true;
        }
      } catch (error) {
        console.error("Network or unexpected error:", error);
        attempt++;
        if (attempt < maxRetries)
          await new Promise((res) => setTimeout(res, 1000));
      }
    }

    if (!success) setFailed(true);
    setLoading(false);
  };

  const connectManually = async () => {
    setLoading(true);
    setFailed(false);
    setSliderPos(0);
    setRetryCount(0);

    // Simulate manual connection taking 3+ seconds
    await new Promise((res) => setTimeout(res, 3500));

    setConnected(true);
    setLoading(false);
  };

  const handleMessageClick = (msg: Message) => {
    setSelectedMessage(msg);
    simulateFailure();
  };

  useEffect(() => {
    if (loading && !connected) {
      const interval = setInterval(() => {
        setSliderPos((prev) => (prev >= 95 ? 95 : prev + 2)); // Stall at 95%
      }, 30);
      return () => clearInterval(interval);
    }
  }, [loading, connected]);

  return (
    <MessageContext.Provider
      value={{
        selectedMessage,
        setSelectedMessage,
        loading,
        progress,
        failed,
        sliderPos,
        retryCount,
        connected,
        handleMessageClick,
        simulateFailure,
        connectManually,
      }}
    >
      {children}
    </MessageContext.Provider>
  );
};
