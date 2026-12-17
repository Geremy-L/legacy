import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="bg-brand text-neutral-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold text-white">{siteConfig.name}</h3>
          <p className="mt-2 text-sm">{siteConfig.description}</p>
        </div>

        <div>
          <h4 className="font-semibold text-white">Navegación</h4>
          <ul className="mt-2 space-y-1 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Contáctanos</h4>
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm hover:text-accent"
          >
            Escríbenos por WhatsApp
          </a>
          <div className="mt-3 flex gap-4 text-sm">
            <a href={siteConfig.social.instagram} className="hover:text-accent">
              Instagram
            </a>
            <a href={siteConfig.social.facebook} className="hover:text-accent">
              Facebook
            </a>
            <a href={siteConfig.social.tiktok} className="hover:text-accent">
              TikTok
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800 py-4 text-center text-xs">
        © {new Date().getFullYear()} {siteConfig.name}. Todos los derechos
        reservados.
      </div>
    </footer>
  );
}