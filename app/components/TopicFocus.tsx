"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { matchesTopic } from "../lib/focus";

interface TopicFocusContextValue {
  activeTopic: string | null;
  toggleTopic: (topic: string) => void;
  clearTopic: () => void;
}

const TopicFocusContext = createContext<TopicFocusContextValue>({
  activeTopic: null,
  toggleTopic: () => {},
  clearTopic: () => {},
});

export function TopicFocusProvider({ children }: { children: ReactNode }) {
  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  const value = useMemo<TopicFocusContextValue>(
    () => ({
      activeTopic,
      toggleTopic: (topic: string) =>
        setActiveTopic((prev) => (prev === topic ? null : topic)),
      clearTopic: () => setActiveTopic(null),
    }),
    [activeTopic]
  );

  return (
    <TopicFocusContext.Provider value={value}>
      {children}
    </TopicFocusContext.Provider>
  );
}

export function useTopicFocus() {
  return useContext(TopicFocusContext);
}

export function TopicChip({
  topic,
  className = "",
}: {
  topic: string;
  className?: string;
}) {
  const { activeTopic, toggleTopic } = useTopicFocus();
  const active = activeTopic === topic;

  return (
    <button
      type="button"
      onClick={() => toggleTopic(topic)}
      aria-pressed={active}
      className={`${className} cursor-pointer transition-colors duration-200 ${
        active
          ? "!border-saffron !bg-saffron !text-cream"
          : "hover:border-saffron hover:text-saffron"
      }`}
    >
      {topic}
    </button>
  );
}

export function FocusTarget({
  as = "div",
  tags,
  className = "",
  children,
  id,
}: {
  as?: "div" | "article" | "li";
  tags: string[];
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  const { activeTopic } = useTopicFocus();
  const lit = matchesTopic(activeTopic, tags);
  const Tag = as;

  return (
    <Tag
      id={id}
      className={`${className} transition-opacity duration-300 ${
        activeTopic && !lit ? "opacity-35" : "opacity-100"
      }`}
    >
      {children}
    </Tag>
  );
}
