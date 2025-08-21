import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { ModelSelector } from "./ModelSelector";

const meta: Meta<typeof ModelSelector> = {
  title: "Components/ModelSelector",
  component: ModelSelector,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ModelSelector>;

export const Default: Story = {};
