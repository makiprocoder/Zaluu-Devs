import { HubApp } from '@/components/hub-app'

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Ambient glowing gradients */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="animate-float-glow absolute -left-32 -top-32 h-96 w-96 rounded-full bg-neon/20 blur-[120px]" />
        <div className="animate-float-glow absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-neon-green/15 blur-[120px] [animation-delay:-7s]" />
        <div className="animate-float-glow absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-neon/10 blur-[120px] [animation-delay:-4s]" />
      </div>

      <HubApp />
    </main>
  )
}
