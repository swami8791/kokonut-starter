# kokonut-starter

Next.js 16 + TypeScript + Tailwind v4 + shadcn, with the Kokonut UI registry and the shadcn MCP server preconfigured.

## Run
```bash
npm install
npm run dev
```

## Add components with Claude Code
`.mcp.json` registers the shadcn MCP server. Open the repo in Claude Code, run `/mcp`, confirm **shadcn** is Connected, then ask:

- "Show me all components in the @kokonutui registry"
- "Build a pricing section using @kokonutui components"

Or use the CLI: `npx shadcn@latest add @kokonutui/<name>`

Components land in `src/components/kokonutui/`. You own the code.

## Kokonut UI Pro
1. Copy `.env.example` to `.env.local` and set `KOKONUT_PRO_TOKEN` from your Pro dashboard.
2. Add the Pro registry from your dashboard to `components.json` under `registries`, passing the token via `headers` with `${KOKONUT_PRO_TOKEN}` (shadcn expands env vars from `.env.local`).
