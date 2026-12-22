import React from "react";

export default function AgenticAiIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <img
      src="/images/ai-agent-logo.png"
      alt="AI Agent"
      className={`${className} object-contain dark:invert`}
    />
  );
}
