import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { PromptEditor, PromptEditorProps } from "./PromptEditor";

const meta: Meta<PromptEditorProps> = {
  title: "Components/PromptEditor",
  component: PromptEditor,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<PromptEditorProps>;

export const Default: Story = {
  args: {
    onSend: (prompt: string) => alert(`Prompt sent: ${prompt}`),
  },
};
