import Link from "next/link";
import type { Option } from "@/types";

type Selected = { fabric?: string; type?: string };

function buildHref({ fabric, type }: Selected) {
  const params = new URLSearchParams();
  if (fabric) params.set("fabric", fabric);
  if (type) params.set("type", type);
  const qs = params.toString();
  return qs ? `/tienda?${qs}` : "/tienda";
}

function Chip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-4 py-1.5 text-sm transition ${
        active
          ? "border-brand bg-brand text-sand"
          : "border-brand/20 hover:border-accent hover:text-accent"
      }`}
    >
      {children}
    </Link>
  );
}

export default function ProductFilters({
  fabrics,
  types,
  selected,
}: {
  fabrics: Option[];
  types: Option[];
  selected: Selected;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide">
          Tipo de prenda
        </h3>
        <div className="flex flex-wrap gap-2">
          <Chip
            href={buildHref({ fabric: selected.fabric })}
            active={!selected.type}
          >
            Todos
          </Chip>
          {types.map((t) => (
            <Chip
              key={t.id}
              href={buildHref({ fabric: selected.fabric, type: t.slug })}
              active={selected.type === t.slug}
            >
              {t.name}
            </Chip>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide">
          Tipo de tela
        </h3>
        <div className="flex flex-wrap gap-2">
          <Chip
            href={buildHref({ type: selected.type })}
            active={!selected.fabric}
          >
            Todas
          </Chip>
          {fabrics.map((f) => (
            <Chip
              key={f.id}
              href={buildHref({ fabric: f.slug, type: selected.type })}
              active={selected.fabric === f.slug}
            >
              {f.name}
            </Chip>
          ))}
        </div>
      </div>
    </div>
  );
}