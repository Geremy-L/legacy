import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <>
      <section className="bg-brand text-sand">
        <div className="mx-auto max-w-7xl px-4 py-24 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">
            {siteConfig.name}
          </p>
          <h1 className="mt-4 text-4xl font-bold md:text-6xl">
            Viste con legado
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sand/70">
            {siteConfig.description}. Pide por WhatsApp de forma rápida y fácil.
          </p>
          <Link
            href="/tienda"
            className="mt-8 inline-block rounded-full bg-accent px-8 py-3 font-semibold text-brand transition hover:opacity-90"
          >
            Ver tienda
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl font-bold">Los más vendidos</h2>
        <p className="mt-2 text-brand/60">
        (Fase 2).
        </p>
      </section>
    </>
  );
}