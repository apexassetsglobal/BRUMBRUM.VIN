# BRUMBRUM.VIN Smart TV

Serwer Node/Worker renderuje /tv z istniejących danych ogłoszeń. Wszystkie powłoki otwierają https://brumbrum.vin/tv. Konto, logowanie i API należą do serwisu. Paczka instaluje klienta, a wersję ekranu określa wdrożony backend. Lokalny podgląd gałęzi: npm ci, npm run build, npm run dev; otwórz /tv pod adresem wypisanym przez serwer. Pusta lokalna baza pokazuje brak ogłoszeń. Do próby z rzeczywistymi ofertami użyj uprawnionego środowiska testowego.

## Android TV / Google TV

Projekt devices/android używa Android Gradle Plugin 8.7.3, Gradle 8.9, JDK 17 i Android SDK 35. Z tego katalogu wykonaj `gradle assembleDebug bundleRelease`. Do testu włącz debugowanie i sparuj Android TV z ADB. Wykonaj `adb install -r BRUMBRUM-TV-test.apk`, potem `adb shell am start -n vin.brumbrum.tv/.Player`. Testowy APK używa lokalnego klucza. AAB do wysyłki musi zostać podpisany kluczem przesyłania właściciela. Nie umieszczaj kluczy w repozytorium.

## Samsung Tizen TV

Tizen Studio, TV Extension, Samsung Certificate Extension i Certificate Manager. Do testu na urządzeniu włącz Developer Mode, połącz TV w Device Manager i zarejestruj jego DUID w certyfikacie dystrybutora. Z katalogu głównego projektu wykonaj `tizen package -t wgt -s PROFIL_SAMSUNG -o out -- devices/samsung`, następnie `tizen install -n BRUMBRUM.VIN.wgt -t NAZWA_TV -- out`. WGT z domyślnym profilem Tizen Studio jest przeznaczony wyłącznie do emulatora.

## LG webOS TV

Użyj webOS CLI. Z katalogu głównego wykonaj `ares-package devices/lg -o out`. Włącz Developer Mode i Key Server na telewizorze. Dodaj telewizor w `ares-setup-device`, następnie wykonaj:

    ares-novacom --device mojLG --getkey
    ares-install --device mojLG out/vin.brumbrum.tv_1.0.0_all.ipk
    ares-launch --device mojLG vin.brumbrum.tv

## Odbiór

Na każdej platformie sprawdź start, fokus, Back, rzeczywiste ogłoszenie i jego galerię, skan QR drugim urządzeniem, logowanie do konta testowego, wylogowanie po 30 minutach oraz utratę i odzyskanie sieci. Osobno sprawdź zimny start offline. Sukces budowy paczki i testy w przeglądarce nie potwierdzają zgodności ze sklepem ani działania na konkretnym modelu TV.
