import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand/10 bg-sand/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
        <Link href="/" aria-label={siteConfig.name}>
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={532}
            height={627}
            priority
            className="h-16 w-auto mix-blend-multiply"
          />
        </Link>

        <nav className="hidden gap-8 md:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-brand/80 transition hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-sand transition hover:bg-brand/85"
        >
          Mi bolsa (0)
        </button>
      </div>
    </header>
  );
}