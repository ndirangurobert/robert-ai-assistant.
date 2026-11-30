# Robert AI Assistant

A personal AI chatbot with a responsive chat interface, conversation history saved in the browser, and optional voice input.

## Features

- Ask general questions and get AI-powered answers.
- Help with learning, programming, IT support and networking.
- Recent conversations stored in your browser.
- Optional speech-to-text input in supported browsers.
- Responsive dark interface for desktop and mobile.
- Cloudflare Workers AI backend; no separate paid AI API key is required for this setup.

## Deploy on Cloudflare Workers

1. Sign in to the Cloudflare dashboard.
2. Open **Workers & Pages** and choose **Create application** → **Create Worker**.
3. Connect this GitHub repository: `ndirangurobert/robert-ai-assistant.`
4. Configure the project to deploy using Wrangler and the included `wrangler.toml`. If prompted for a build command, leave it blank; this project does not need a build step.
5. Ensure the Workers AI binding named **AI** is available to the Worker. The binding is declared in `wrangler.toml`; if the dashboard asks you to add it manually, choose Workers AI and use the variable name `AI`.
6. Deploy. Open the Worker URL and send a test message.

You can also deploy from a terminal with Wrangler:

```bash
npm install -g wrangler
wrangler login
wrangler deploy
```

## Local development

```bash
npm install -g wrangler
wrangler dev
```

## Notes

- AI responses use Cloudflare Workers AI model `@cf/meta/llama-3.1-8b-instruct`.
- Cloudflare account limits and AI usage rules apply; check your Cloudflare dashboard for current allowance and billing.
- Conversation history is stored in the browser's local storage, not in a central database.
- Never put private API keys or passwords in frontend files or commit them to GitHub.
