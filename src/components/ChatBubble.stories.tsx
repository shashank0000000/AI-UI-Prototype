import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { ChatBubble, ChatBubbleProps } from "./ChatBubble";

const meta: Meta<ChatBubbleProps> = {
  title: "Components/ChatBubble",
  component: ChatBubble,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<ChatBubbleProps>;

export const UserMessage: Story = {
  args: {
    role: "user",
    content: "Hello! This is a user message.",
  },
};

export const AssistantMessage: Story = {
  args: {
    role: "assistant",
    content: "Hello! This is an AI response.",
  },
};

export const LongMessage: Story = {
  args: {
    role: "assistant",
    content:
      "This is a long message example to show how the chat bubble wraps text properly across multiple lines in the interface.",
  },
};
