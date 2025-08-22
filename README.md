# AI UI Prototype

Frontend-only AI UI prototype built with **Next.js**, **TypeScript (strict mode)**, **Tailwind CSS**, and **Storybook**. Demonstrates a polished AI interface exposing essential features.

---

## 1. Research

### Platforms Reviewed
1. **OpenAI Playground**: Allows experimenting with GPT models, adjustable parameters, and prompt templates.  
2. **Hugging Face Spaces**: Community-shared AI demos with easy-to-use UI and model switching.  
3. **Anthropic Claude UI**: Chat-based AI interface with role-based responses.  
4. **Microsoft Copilot Lab**: AI integrations with document/code context and parameter control.

### Chosen Features
- Model Selector (GPT-3.5, GPT-4, Custom)  
- Prompt Editor with save/load templates  
- Parameters Panel (temperature, max tokens, etc.)  
- Chat/Output Area with copy/download JSON actions  
- Theme Toggle (light/dark)  
- Responsive Layout (mobile → desktop)  

---

## 2. Design

### Mockup
[View Figma Mockup](https://www.figma.com/design/DfdpjYNKaYEYavCFUWfTLN/AI-UI-Prototype?node-id=0-1&t=tXNqU6xs4ywP3bhZ-1)

### Tailwind Mapping
- **Spacing:** `p-2`, `p-4`, `space-y-3`  
- **Typography:** `text-sm`, `text-lg`, `font-bold`  
- **Colors:** `bg-gray-50`, `bg-gray-900`, `text-gray-900`, `text-gray-100`, `bg-blue-500`  

### Translation to Code
- Header → `flex justify-between p-4 shadow-md`  
- Sidebar → `w-full md:w-1/4 p-4 border-r dark:border-gray-700`  
- Chat Section → `flex-1 p-4 flex flex-col overflow-y-auto`  
- Components mapped individually with Tailwind classes and props.

---

## 3. Development

### Implementation Notes
- **ModelSelector** fetches models from `/api/models` mock API.  
- **PromptEditor** fetches templates from `/api/templates` and allows sending prompts.  
- **ParametersPanel** provides sliders for AI settings.  
- **ChatBubble** displays messages with `user`/`assistant` roles.  
- **ThemeToggle** persists theme in `localStorage` and applies `dark` class.  
- **Storybook** contains stories for `Button`, `ChatBubble`, `ModelSelector`, `ThemeToggle`.  

### Known Limitations
- Backend responses are mocked (`setTimeout`) and not connected to real AI models.  
- Copy/download features use browser clipboard/JSON download.  
- Minor UI polish may be needed for mobile breakpoints.  

---

## 4. Setup Instructions

1. Clone the repository  

2. Install dependencies:
```bash
npm install

3. Run development server:
npm run dev

4. Run Storybook:
npm run storybook
