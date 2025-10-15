import type { ReactNode } from "react"

export function SectionCard({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="card-elevated p-4 md:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="section-title">{title}</h2>
        {action}
      </div>
      <div>{children}</div>
    </section>
  )
}
