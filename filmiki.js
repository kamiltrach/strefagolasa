/*
  BIBLIOTEKA FILMÓW STREFY GOLA
  Tutaj dodajesz, edytujesz i usuwasz filmy. Nie musisz zmieniać index.html.

  WAŻNE:
  - playbackUrl ma wskazywać na własny adres odtwarzania/proxy (np. /api/films/film-001/stream),
    a NIE bezpośrednio na Google Drive.
  - Sam plik JS jest publiczny. Nie wpisuj tu prywatnych danych ani sekretów.
  - Ukrycie linku Google Drive i prawdziwe blokowanie przed premierą wymaga backendu,
    który przechowuje identyfikator pliku i zwraca strumień dopiero po dacie premiery.
  - Daty wpisuj z polskim offsetem: zimą +01:00, latem +02:00.
*/
window.FILMY = [
  {
    id: "film-001",
    title: "Przykładowy tytuł filmu",
    age: "bez-18", // "18+" albo "bez-18"
    year: 2026,
    thumbnail: "https://twoja-domena.pl/miniaturki/film-001.jpg",
    description: "Krótki opis filmu widoczny pod tytułem.",
    duration: "1 godz. 35 min",
    releaseAt: "2026-12-24T18:00:00+01:00", // null lub pomiń, jeśli dostępny od razu
    status: "premiere", // "premiere", "soon" lub "normal"
    removeAt: "2027-01-15T23:59:00+01:00", // null lub pomiń, jeśli nie znika
    playbackUrl: "/api/films/film-001/stream", // endpoint backendu, nigdy publiczny link Drive
    embed: "video" // "video" dla MP4/WebM z proxy albo "iframe" dla własnego playera
  }
];
