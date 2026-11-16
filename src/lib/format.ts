const TIME_ZONE = "America/Bogota";

/** Fecha larga en español y en hora de Bogotá — ej. "sábado, 25 de julio de 2026". */
export function formatLongDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-CO", {
    timeZone: TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Hora en formato local — ej. "3:00 p. m." */
export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("es-CO", {
    timeZone: TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatShortDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-CO", {
    timeZone: TIME_ZONE,
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatCop(value: number): string {
  return `$${value.toLocaleString("es-CO")}`;
}

/** Mes y año en español, con la primera letra en mayúscula — ej.
 * "Noviembre 2026". `month` es 0-indexado (0 = enero), como en Date. */
export function formatMonthLabel(year: number, month: number): string {
  const label = new Date(year, month, 1).toLocaleDateString("es-CO", {
    month: "long",
    year: "numeric",
  });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

/** Mes abreviado, sin punto — ej. "Nov" — para ejes de gráficos donde
 * no cabe el nombre completo. `month` es 0-indexado, como en Date. */
export function formatMonthShortLabel(year: number, month: number): string {
  const label = new Date(year, month, 1)
    .toLocaleDateString("es-CO", { month: "short" })
    .replace(/\.$/, "");
  return label.charAt(0).toUpperCase() + label.slice(1);
}

const MONTHS_ES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

/** Fecha de nacimiento ("YYYY-MM-DD", columna `date` sin hora) — ej.
 * "3 de agosto de 2000". Se arma a partir de las partes del string en
 * vez de `new Date(iso)` + timeZone: una fecha sin hora se interpreta
 * como medianoche UTC, y convertirla a America/Bogota (UTC-5) la
 * corre un día hacia atrás. */
export function formatBirthday(dateOnly: string): string {
  const [year, month, day] = dateOnly.split("-").map(Number);
  if (!year || !month || !day) return dateOnly;
  return `${day} de ${MONTHS_ES[month - 1]} de ${year}`;
}

/** Suma (o resta, con un número negativo) días de calendario a una
 * fecha "YYYY-MM-DD", en hora de Bogotá — para los botones de "día
 * anterior/siguiente" del panel del barbero. Ancla al mediodía UTC
 * (no medianoche) antes de sumar: a diferencia de todayBogotaRange,
 * que solo necesita UN día exacto hacia adelante, este helper debe
 * seguir dando la fecha correcta sumando o restando muchos días
 * seguidos sin ir acumulando un corrimiento de zona horaria. */
export function shiftDateStr(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T12:00:00-05:00`);
  d.setUTCDate(d.getUTCDate() + days);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

/** Rango de "hoy" en hora de Bogotá (offset fijo -05:00, sin horario de
 * verano — igual que api/_lib/schedule.ts en el servidor). Lo usan el
 * dashboard administrativo y el panel del barbero para acotar la
 * consulta de reservas al día en curso. */
export function todayBogotaRange() {
  const dateStr = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const nextDay = new Date(`${dateStr}T00:00:00-05:00`);
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);
  return {
    dateStr,
    startISO: `${dateStr}T00:00:00-05:00`,
    endISO: nextDay.toISOString(),
  };
}
