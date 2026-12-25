# myDriveBase · Test nativi

La sorgente comune è dev/. Per generare i progetti da mobile/ con Node 24 eseguire `npm ci` e `npm test`. La seconda operazione ricrea www, sincronizza Capacitor, applica le impostazioni native e verifica entrambi i pacchetti. Le cartelle generate sono escluse da Git. Conservare le personalizzazioni in prepare.mjs. L'identificativo provvisorio è it.caiazza.mydrivebase.dev.

- Android SDK 36 e JDK 21. Con `npm run apk` si genera android/app/build/outputs/apk/debug/app-debug.apk. Le chiavi debug dei runner temporanei possono cambiare. Usare un dispositivo di prova ed esportare prima di disinstallare.
- iOS con Xcode 26. Aprire ios/App/App.xcodeproj e selezionare il team per un dispositivo reale. Il controllo automatico compila per simulatore senza firma.
- I dati del browser restano separati. Esportare dal browser, salvare il file e importarlo con lo stesso account. Testare con dati fittizi, allegati e backup cifrati. La condivisione non garantisce il salvataggio del file.
- Per i test utilizzare account già confermati. Accesso online e MFA restano obbligatori quando configurati. I link email tornano alla web app. Prima della distribuzione completare universal link, app link e recupero PKCE nativo.
- Verificare su entrambi i dispositivi tastiera, ripresa, GPS consentito e negato, annullamento della condivisione, ripristino, fotocamera e aree sicure. Controllare il tasto Indietro Android.
- Prima della produzione completare notifiche native, gestione cache e backup di sistema, privacy manifest Apple, informative store, cancellazione account, licenze delle dipendenze native, verifica marchio, firma e test di aggiornamento. Nessun caricamento sugli store in questa pipeline.
