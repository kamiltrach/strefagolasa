/*
  BIBLIOTEKA FILMÓW STREFY GOLA
  Dodawanie filmu z Google Drive:
  1. Wgraj film na Dysk Google.
  2. Udostępnij -> Dostęp ogólny -> Każda osoba mająca link -> Wyświetlający.
  3. Skopiuj cały link i wklej go do pola driveLink poniżej.
  4. Uzupełnij tytuł, opis, kategorię i miniaturkę.
  5. Zapisz plik i wgraj filmiki.js obok index.html.

  UWAGA: Każda osoba mająca link będzie mogła otworzyć plik także poza stroną.
  To prosty sposób osadzenia filmu, a nie zabezpieczony system VOD.
*/
(function () {
  function googleDrivePreview(link) {
    const value = String(link || "").trim();
    if (!value || value === "WKLEJ_TUTAJ_LINK_Z_DYSKU_GOOGLE") return "";
    let id = "";
    try {
      const url = new URL(value);
      id = url.searchParams.get("id") || "";
      const match = url.pathname.match(/\/file\/d\/([^/]+)/);
      if (!id && match) id = match[1];
    } catch (e) {
      const match = value.match(/(?:\/d\/|id=)([a-zA-Z0-9_-]+)/);
      if (match) id = match[1];
    }
    return id ? "https://drive.google.com/file/d/" + encodeURIComponent(id) + "/preview" : "";
  }

  const films = [
    {
      id: "film-001",
      title: "Podsumowanie Kolejek Podkarpackich Lig",
      age: "12+", // wpisz: "7+", "12+", "16+" albo "18+"
      year: 2026,
      thumbnail: "https://i9.ytimg.com/vi/GSnMPn3GiKM/mqdefault.jpg?v=6a9fd27c&sqp=CLCSmtkG&rs=AOn4CLBvldEZafEHH2kuvOCxrW8UHD6O6g", // opcjonalny bezpośredni link do obrazka plakatu
      description: "Tutaj wpisz krótki opis filmu.",
      duration: "",
      releaseAt: null, // null = film dostępny od razu
      status: "normal", // "premiere", "soon" albo "normal"
      removeAt: null, // null = film nie znika automatycznie
      driveLink: "https://drive.google.com/file/d/10XXXJTqClONqGbMMyFGBjq7QbEllEYSW/view?usp=sharing"
    }
  ];

  window.FILMY = films.map(function (film) {
    return Object.assign({}, film, {
      playbackUrl: googleDrivePreview(film.driveLink),
      embed: "iframe"
    });
  });
})();
