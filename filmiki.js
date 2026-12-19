/*
  BIBLIOTEKA FILMÓW STREFY GOLA
  Tutaj dodajesz, edytujesz i usuwasz filmy. Nie musisz zmieniać index.html.

  WAŻNE:
  - playbackUrl ma wskazywać na własny adres odtwarzania/proxy (np. /api/films/film-001/stream),
    a NIE bezpośrednio na Google Drive.
  - Sam plik JS jest publiczny. Nie wpisuj tu prywatnych danych ani sekretów.
  - age określa kategorię wiekową wyświetlaną na plakacie (7+, 12+, 16+ lub 18+).
  - Ukrycie linku Google Drive i prawdziwe blokowanie przed premierą wymaga backendu,
    który przechowuje identyfikator pliku i zwraca strumień dopiero po dacie premiery.
  - Daty wpisuj z polskim offsetem: zimą +01:00, latem +02:00.
*/
window.FILMY = [
  {
    id: "film-001",
    title: "Podsmuowanie Kolejek Lig Podkrarpackich",
    age: "12+", // dozwolone wartości: "7+", "12+", "16+", "18+"
    year: 2026,
    thumbnail: "https://i9.ytimg.com/vi/GSnMPn3GiKM/mqdefault.jpg?v=6a9fd27c&sqp=CLCSmtkG&rs=AOn4CLBvldEZafEHH2kuvOCxrW8UHD6O6g",
    description: "Podsumowanie pierwszych kolejek najwyższych lig na podkapraciu",
    duration: "1 godz. 35 min",
    releaseAt: "null", // null lub pomiń, jeśli dostępny od razu
    status: "normal", // "premiere", "soon" lub "normal"
    removeAt: "null", // null lub pomiń, jeśli nie znika
    playbackUrl: "https://drive.google.com/file/d/10XXXJTqClONqGbMMyFGBjq7QbEllEYSW/view?usp=sharing", // endpoint backendu, nigdy publiczny link Drive
    embed: "video" // "video" dla MP4/WebM z proxy albo "iframe" dla własnego playera
  }
];
