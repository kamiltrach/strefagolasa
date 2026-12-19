/*
  FILMY STREFY GOLA – WŁASNY ODTWARZACZ
  Wpisz bezpośredni adres pliku MP4 z hostingu w playbackUrl.
  NIE wklejaj linku Google Drive /preview – nasz odtwarzacz wymaga bezpośredniego pliku wideo.
*/
window.FILMY = [
  {
    id: "film-001",
    title: "Podsumowanie Kolejek Podkarpackich Lig",
    age: "12+", // 7+, 12+, 16+ lub 18+
    year: 2026,
    thumbnail: "https://i9.ytimg.com/vi/GSnMPn3GiKM/mqdefault.jpg?v=6a9fd27c&sqp=CLCSmtkG&rs=AOn4CLBvldEZafEHH2kuvOCxrW8UHD6O6g", // bezpośredni link do plakatu/miniatury
    description: "Podsumowanie pierwszych kolejek najwyższych lig na podkarpaciu.",
    duration: "",
    releaseAt: null, // null = dostępny od razu
    status: "normal", // "premiere", "soon" albo "normal"
    removeAt: null, // null = nie znika automatycznie
    playbackUrl: "https://files.catbox.moe/pii9vx.mp4",
    embed: "video"
  },
  {
    id: "film-002",
    title: "Podsumowanie połowy sezonu 2026/2027 na podkarpaciu",
    age: "12+", // 7+, 12+, 16+ lub 18+
    year: 2026,
    thumbnail: "https://i9.ytimg.com/vi/BvCSKgt8HEA/mqdefault.jpg?v=6b26b5f9&sqp=CLjrmtkG&rs=AOn4CLAS3WKT_TRR4aQKaMYWMC3EPsh9qA", // link do miniatury
    description: "",
    duration: "",
    releaseAt: "2026-01-04T16:00:00", // null = dostępny od razu
    status: "premiere", // "premiere", "soon" albo "normal"
    removeAt: null, // null = nie znika automatycznie
    playbackUrl: "https://files.catbox.moe/pii9vx.mp4",
    embed: "video"
  }
];
