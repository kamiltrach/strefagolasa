/*
  FILMY STREFY GOLA – WŁASNY ODTWARZACZ
  Wpisz bezpośredni adres pliku MP4 z hostingu w playbackUrl.
  NIE wklejaj linku Google Drive /preview – nasz odtwarzacz wymaga bezpośredniego pliku wideo.
*/
window.FILMY = [
  {
    id: "film-001",
    title: "Mój pierwszy film",
    age: "12+", // 7+, 12+, 16+ lub 18+
    year: 2026,
    thumbnail: "", // bezpośredni link do plakatu/miniatury
    description: "Tutaj wpisz opis filmu.",
    duration: "",
    releaseAt: null, // null = dostępny od razu
    status: "normal", // "premiere", "soon" albo "normal"
    removeAt: null, // null = nie znika automatycznie
    playbackUrl: "WKLEJ_TUTAJ_BEZPOSREDNI_LINK_DO_PLIKU_MP4",
    embed: "video"
  }
];
