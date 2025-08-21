import type { NextApiRequest, NextApiResponse } from "next";

type Template = {
  id: string;
  name: string;
  content: string;
};

const templates: Template[] = [
  { id: "1", name: "Greeting", content: "Hello! How can I help you today?" },
  { id: "2", name: "Summary", content: "Please summarize the following text:" },
  { id: "3", name: "Translation", content: "Translate this text to French:" },
];

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Template[]>
) {
  res.status(200).json(templates);
}
