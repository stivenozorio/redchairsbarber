import Reveal from "./Reveal";

const ACCENT_GLOW: Record<string, string> = {
  gold: "radial-gradient(circle at center, rgba(201,169,97,0.22) 0%, rgba(7,7,10,0) 70%)",
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  accent = "crimson",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** "crimson" (por defecto, el de siempre) o "gold" — para que una
   * página puntual (ej. Experiencia VIP) se sienta un poco distinta
   * sin romper la identidad general del sitio. */
  accent?: "crimson" | "gold";
}) {
  return (
    <section className="relative flex min-h-[52vh] items-center justify-center overflow-hidden bg-obsidian pt-20">
      {accent === "gold" ? (
        <div className="absolute inset-0 opacity-80" style={{ backgroundImage: ACCENT_GLOW.gold }} />
      ) : (
        <div className="absolute inset-0 bg-radial-fade opacity-80" />
      )}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #c9a961 0, #c9a961 1px, transparent 1px, transparent 60px)",
        }}
      />
      <div className="container-lux relative z-10 py-24 text-center">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="heading-xl mt-6">{title}</h1>
          {subtitle && (
            <p className="body-muted mx-auto mt-6 max-w-2xl text-lg">{subtitle}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
