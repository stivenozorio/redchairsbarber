export interface GalleryItem {
  label: string;
  category: string;
  photo?: string;
}

// Fotos reales donde ya las hay; los demás cuadros se quedan con el
// placeholder "RC" (ver GalleryTile) hasta que lleguen las suyas —
// nunca una foto inventada.
export const GALLERY_ITEMS: GalleryItem[] = [
  { label: "Cortes Modernos", category: "Estilo" },
  { label: "Diseño de Barba", category: "Barba", photo: "/gallery/diseno-barba.jpg" },
  { label: "Spa Facial", category: "Bienestar", photo: "/gallery/spa-facial.jpg" },
  { label: "Ambiente Exclusivo", category: "Instalaciones", photo: "/gallery/ambiente-exclusivo.jpg" },
  { label: "Afeitado Clásico", category: "Barba", photo: "/gallery/afeitado-clasico.jpg" },
  { label: "Clientes Red Chairs", category: "Comunidad" },
  { label: "Degradados de Alto Nivel", category: "Estilo" },
  { label: "Experiencia VIP", category: "Bienestar", photo: "/gallery/experiencia-vip.jpg" },
];
