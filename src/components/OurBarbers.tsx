import { useState } from "react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { BARBERS } from "../data/booking";

/** Foto si existe y carga bien; si no, la inicial como respaldo
 * honesto (nunca una foto inventada). Mismo lenguaje visual que
 * BarberPicker (retrato grande, blanco y negro -> color), pero
 * resaltando al pasar el cursor en vez de por selección — aquí solo
 * es una vitrina, no un selector. */
function BarberPortrait({ name, photo }: { name: string; photo?: string }) {
  const [broken, setBroken] = useState(false);

  if (!photo || broken) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-charcoal font-display text-6xl text-gold/40 transition-colors duration-300 group-hover:text-gold">
        {name.charAt(0)}
      </div>
    );
  }
  return (
    <img
      src={photo}
      alt={name}
      loading="lazy"
      decoding="async"
      onError={() => setBroken(true)}
      className="h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
    />
  );
}

/** Visible sin cuenta: antes de registrarse, el cliente puede ver
 * quién lo va a atender. */
export default function OurBarbers() {
  const realBarbers = BARBERS.filter((b) => b.id !== "any");

  return (
    <section className="border-t border-gold/10 bg-charcoal py-28">
      <div className="container-lux">
        <SectionHeading
          eyebrow="Tu barbero"
          title="Conoce al equipo"
          subtitle="Dos barberos, un mismo estándar de excelencia en cada corte."
        />
        <div className="mt-16 grid grid-cols-2 gap-6 sm:mx-auto sm:max-w-xl">
          {realBarbers.map((barber, i) => (
            <Reveal key={barber.id} delay={i * 0.1}>
              <div className="group relative aspect-[3/4] overflow-hidden rounded-sm border-2 border-gold/15 bg-obsidian transition-all duration-300 hover:border-gold hover:shadow-[0_0_24px_rgba(201,169,97,0.45)]">
                <BarberPortrait name={barber.name} photo={barber.photo} />
                <div className="absolute inset-x-0 bottom-0 border-t border-gold/10 bg-obsidian/70 px-3 py-3 text-center transition-colors duration-300 group-hover:border-gold/40 group-hover:bg-obsidian/80">
                  <p className="truncate font-display text-lg text-ivory transition-colors duration-300 group-hover:text-gold">
                    {barber.name}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-widest2 text-bone/50">Barbero</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
