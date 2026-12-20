/*
  FILMY STREFY GOLA – WŁASNY ODTWARZACZ
  Wpisz bezpośredni adres pliku MP4 z hostingu w playbackUrl.
  NIE wklejaj linku Google Drive /preview – nasz odtwarzacz wymaga bezpośredniego pliku wideo.
*/
window.FILMY = [
  {
    id: "film-002",
    title: "Podsumowanie połowy sezonu 2026/2027 na podkarpaciu",
    age: "12+", // 7+, 12+, 16+ lub 18+
    year: 2026,
    thumbnail: "https://i.postimg.cc/Kvs4kCrJ/obraz-2026-12-20-113931924.png", // link do miniatury
    description: "",
    duration: "",
    releaseAt: "2027-01-04T16:00:00", // null = dostępny od razu
    status: "premiere", // "premiere", "soon" albo "normal"
    removeAt: null, // null = nie znika automatycznie
    playbackUrl: "https://files.catbox.moe/pii9vx.mp4",
    embed: "video"
  },
  {
    id: "film-001",
    title: "Podsumowanie Kolejek Podkarpackich Lig",
    age: "12+", // 7+, 12+, 16+ lub 18+
    year: 2026,
    thumbnail: "https://i.postimg.cc/CMrwmkBN/obraz-2026-12-20-114110838.png", // bezpośredni link do plakatu/miniatury
    description: "Podsumowanie pierwszych kolejek najwyższych lig na podkarpaciu.",
    duration: "",
    releaseAt: null, // null = dostępny od razu
    status: "normal", // "premiere", "soon" albo "normal"
    removeAt: null, // null = nie znika automatycznie
    playbackUrl: "https://files.catbox.moe/pii9vx.mp4",
    embed: "video"
  }
];
