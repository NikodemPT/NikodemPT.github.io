PlantCare to aplikacja stworzona w React, która pomaga użytkownikom zarządzać roślinami oraz poznawać informacje o ich pielęgnacji.
Aplikacja korzysta z zewnętrznego API Perenual, z którego pobiera informacje o gatunkach roślin, a dane dotyczące własnej kolekcji użytkownika przechowuje lokalnie w przeglądarce.

Aplikacja składa się z trzech głównych podstron:

Panel główny (Dashboard)
Moje rośliny
Baza roślin

W projekcie wykorzystano:
React – biblioteka JavaScript służąca do tworzenia interfejsu użytkownika.
JavaScript – język programowania wykorzystany do obsługi logiki aplikacji.
React Router DOM – biblioteka umożliwiająca nawigację między podstronami bez przeładowywania całej aplikacji.
CSS – odpowiada za wygląd i układ elementów aplikacji.
Perenual API – zewnętrzne API dostarczające informacji o gatunkach roślin.
localStorage – mechanizm przeglądarki wykorzystywany do przechowywania kolekcji użytkownika.



Do uruchomienia projektu potrzebne są:

Node.js,
npm,
edytor kodu, np. Visual Studio Code.

Krok 1. Pobranie projektu
Sklonuj repozytorium z GitHuba

Następnie przejdź do folderu projektu:
cd plant-care

W terminalu wpisz:
npm install

W głównym folderze projektu utwórz plik .env.local.

Dodaj w nim:

VITE_PERENUAL_API_KEY=TWÓJ_KLUCZ_API
W miejsce TWÓJ_KLUCZ_API wpisz własny klucz uzyskany z Perenual.

Uruchom serwer developerski:
npm run dev
Następnie otwórz adres wyświetlony w terminalu

Struktura projektu:

plant-care/
│
├── public/
│
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── MyPlants.jsx
│   │   └── PlantDatabase.jsx
│   │
│   ├── services/
│   │   └── plantApi.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
│
├── .env.local
├── .gitignore
├── index.html
├── package.json
└── README.md


W projekcie wykorzystano:

useState – do przechowywania danych i zarządzania stanem komponentów.

useEffect – do wykonywania operacji po renderowaniu komponentów, np. pobierania danych z API.

BrowserRouter, Routes, Route – do obsługi nawigacji między podstronami.

-------------

Nikodem Bąk
