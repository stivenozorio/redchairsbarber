export interface GalleryItem {
  label: string;
  category: string;
  photo?: string;
}

// Fotos reales en los 8 cuadros. Si alguna URL llegara a fallar,
// GalleryTile cae al placeholder "RC" en vez de romperse — nunca una
// foto inventada.
export const GALLERY_ITEMS: GalleryItem[] = [
  { label: "Cortes Modernos", category: "Estilo", photo: "/gallery/cortes-modernos.jpg" },
  { label: "Diseño de Barba", category: "Barba", photo: "/gallery/diseno-barba.jpg" },
  { label: "Spa Facial", category: "Bienestar", photo: "/gallery/spa-facial.jpg" },
  { label: "Ambiente Exclusivo", category: "Instalaciones", photo: "/gallery/ambiente-exclusivo.jpg" },
  { label: "Afeitado Clásico", category: "Barba", photo: "/gallery/afeitado-clasico.jpg" },
  { label: "Clientes Red Chairs", category: "Comunidad", photo: "/gallery/clientes-red-chairs.jpg" },
  { label: "Degradados de Alto Nivel", category: "Estilo", photo: "/gallery/degradados-alto-nivel.jpg" },
  { label: "Experiencia VIP", category: "Bienestar", photo: "/gallery/experiencia-vip.jpg" },
];
