import ParticleButton from "@/components/kokonutui/particle-button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">Kokonut UI starter</h1>
      <p className="text-muted-foreground max-w-md text-center">
        Next.js, Tailwind v4, shadcn and the Kokonut registry, wired for Claude Code over MCP.
      </p>
      <ParticleButton>Click me</ParticleButton>
    </main>
  );
}
