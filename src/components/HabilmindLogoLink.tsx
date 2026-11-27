import logoHabilmind from "@/assets/logo-habilmind.png";

/**
 * Logo oficial de Habilmind con enlace, igual que en superadmisiones (tarjeta de precios).
 * Enlace, alt y aria-label por idioma (pedido por Rosario vía DC, 27/11/2026).
 */
export type HabilmindLogoLang = "es" | "pt" | "br" | "cat" | "en";

const LOGO_HABILMIND: Record<HabilmindLogoLang, { href: string; alt: string; label: string }> = {
  es: { href: "https://habilmind.com", alt: "Logo de Habilmind", label: "Ir a la web de Habilmind" },
  pt: { href: "https://habilmind.pt", alt: "Logótipo da Habilmind", label: "Ir para o site da Habilmind" },
  cat: { href: "https://habilmind.cat", alt: "Habilmind", label: "Habilmind" },
  en: { href: "https://habilmind.uk", alt: "Habilmind", label: "Habilmind" },
  br: { href: "https://www.habilmind.com", alt: "Habilmind", label: "Habilmind" },
};

/** Idioma a partir de la ruta: /pt, /br, /cat, /en; el resto, español. */
export function habilmindLogoLangFromPath(pathname: string): HabilmindLogoLang {
  const seg = (pathname || "/").split("/")[1]?.toLowerCase() ?? "";
  return seg === "pt" || seg === "br" || seg === "cat" || seg === "en" ? seg : "es";
}

export function HabilmindLogoLink({ lang, pathname }: { lang?: HabilmindLogoLang; pathname?: string }) {
  const l = lang ?? habilmindLogoLangFromPath(pathname ?? "/");
  const d = LOGO_HABILMIND[l] ?? LOGO_HABILMIND.es;
  return (
    <a
      href={d.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={d.label}
      className="inline-block mb-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <img
        src={logoHabilmind}
        alt={d.alt}
        width={111}
        height={48}
        loading="lazy"
        decoding="async"
        className="block h-11 sm:h-12 w-auto"
      />
    </a>
  );
}

export default HabilmindLogoLink;
