import Image from "next/image"

export default function HomeHero() {
  return (
    <section className="card-elevated p-4 md:p-6">
      <div className="flex items-center justify-between">
        <span className="hero-chip">Sarthi • Trust, Simplified</span>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        <h1 className="text-balance text-2xl font-semibold text-[hsl(var(--foreground))] md:text-3xl">
          Build your digital trust, one simple step at a time
        </h1>
        <p className="text-pretty text-sm text-[hsl(var(--muted-foreground))] md:text-base">
          Verify once, unlock benefits across services. Your data stays yours—secure, private, and portable.
        </p>

        <div className="flex flex-wrap gap-2">
          <button className="rounded-[calc(var(--radius)-2px)] bg-[hsl(var(--primary))] px-4 py-2 text-sm font-medium text-[hsl(var(--primary-foreground))]">
            Get Started
          </button>
          <button className="rounded-[calc(var(--radius)-2px)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-2 text-sm font-medium text-[hsl(var(--foreground))]">
            Learn More
          </button>
        </div>

        <div className="relative mt-2 overflow-hidden rounded-[var(--radius)] border border-[hsl(var(--border))]">
          <Image
            src={"/placeholder.svg?height=180&width=640&query=white+geometric+composition+with+subtle+lines+and+shapes"}
            alt="Subtle geometric composition for Sarthi"
            width={640}
            height={180}
            className="h-40 w-full object-cover"
            priority
          />
        </div>
      </div>
    </section>
  )
}
