import type { NextApiRequest, NextApiResponse } from "next";

type Model = {
  id: string;
  name: string;
};

const models: Model[] = [
  { id: "gpt-3.5", name: "GPT-3.5" },
  { id: "gpt-4", name: "GPT-4" },
  { id: "custom", name: "Custom AI" },
];

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Model[]>
) {
  res.status(200).json(models);
}
