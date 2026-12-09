SMART HOME CONTROL CENTER – INSTRUKCJA (WINDOWS 11)
====================================================

CO TO JEST?
To lokalna aplikacja demonstracyjna. Nie wymaga konta, bazy danych ani instalowania bibliotek.
Działa w przeglądarce na laptopie i telefonie. Przyciski sterują symulacją – nie urządzeniami fizycznymi.

1. ZAINSTALUJ NODE.JS
- Wejdź na https://nodejs.org/
- Pobierz wersję LTS dla Windows.
- Uruchom instalator i pozostaw domyślne opcje.
- Po instalacji zamknij i ponownie otwórz terminal.

2. ROZPAKUJ PROJEKT
- Rozpakuj ZIP, np. do folderu Pulpit\SmartHome.
- Otwórz ten folder. Powinny być w nim: index.html, style.css, app.js, server.js.

3. URUCHOM APLIKACJĘ
- W folderze kliknij pasek adresu Eksploratora plików, wpisz cmd i naciśnij Enter.
- W czarnym oknie wpisz:
    node server.js
- Powinien pojawić się komunikat, że Smart Home działa na porcie 3000.
- Na laptopie otwórz:
    http://localhost:3000

4. OTWÓRZ APLIKACJĘ NA TELEFONIE
- Upewnij się, że telefon i laptop są w tej samej sieci Wi-Fi.
- Na laptopie otwórz drugie okno CMD i wpisz:
    ipconfig
- Znajdź aktywną kartę Wi-Fi i pozycję „Adres IPv4”, np. 192.168.1.25.
- Na telefonie wpisz w przeglądarce:
    http://192.168.1.25:3000
  Zastąp przykładowy adres swoim adresem IPv4.
- W Chrome na Androidzie możesz wybrać menu ⋮ → „Dodaj do ekranu głównego”.

5. JEŚLI WINDOWS ZAPYTA O ZAPORĘ
- Przy pierwszym uruchomieniu może pojawić się pytanie o dostęp sieciowy dla Node.js.
- Zezwól na dostęp w sieci prywatnej (domowej), jeśli chcesz korzystać z telefonu.
- Nie włączaj dostępu w sieciach publicznych.
- Jeśli nie pojawi się pytanie, a telefon nie może się połączyć, sprawdź reguły Zapory Windows dla Node.js / portu TCP 3000.
- Nie przekierowuj portu 3000 na routerze do internetu. To ma być dostęp lokalny.

6. JAK ZATRZYMAĆ APLIKACJĘ
- W oknie CMD, w którym działa serwer, naciśnij Ctrl+C.

CO DZIAŁA W DEMO?
- Nawigacja między ekranami.
- Włączanie/wyłączanie czterech świateł i regulacja jasności.
- Symulacja otwierania/zamykania bramy.
- Pilot ekranowy z przyciskami Android TV / Google TV (symulacja).
- Lista przykładowych urządzeń i automatyzacji.
- Scena „Wieczorny relaks”.
- Zapamiętywanie stanu świateł w pamięci przeglądarki.

WAŻNE – PRAWDZIWE URZĄDZENIA
Obecna wersja nie steruje fizyczną bramą, dekoderem, telewizorem ani żarówkami.
Do integracji dekodera T-Mobile potrzebny będzie dokładny model urządzenia.
Niektóre urządzenia Android TV/Google TV mogą obsługiwać zdalne sterowanie w sieci lokalnej,
ale dostępność protokołu, parowania i poszczególnych komend zależy od modelu i oprogramowania.
Integrację bramy należy projektować z uwzględnieniem autoryzacji, potwierdzania poleceń,
czujników położenia i zabezpieczeń producenta.

ROZWIĄZYWANIE PROBLEMÓW
- „node nie jest rozpoznawany”: zainstaluj ponownie Node.js LTS i otwórz nowe okno CMD.
- Strona nie działa na laptopie: sprawdź, czy serwer nadal działa i czy adres to http://localhost:3000.
- Telefon nie łączy się: sprawdź tę samą sieć Wi-Fi, adres IPv4 i zaporę Windows.
- Po zmianie plików odśwież stronę Ctrl+F5.
