# BRUMBRUM.VIN Smart TV — Android TV package

The Android TV app launches the live BRUMBRUM.VIN TV experience at https://brumbrum.vin/tv. Listings, accounts and moderation use the existing BRUMBRUM.VIN service. Package ID: `vin.brumbrum.tv` (fixed once the Play listing is created).

## Test on Android TV / Google TV

GitHub Actions builds a debug APK on changes to `android-tv/`. Download `BRUMBRUM-VIN-Android-TV-debug-APK` from the successful run in the repository's Actions tab. The debug APK is for sideload testing only; it cannot be submitted to Google Play.

## Prepare a signed Google Play bundle

1. Create an upload keystore on a trusted computer. Keep a secure offline backup. Never commit it or share the passwords in chat.
   ```sh
   keytool -genkeypair -v -keystore brumbrum-upload-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias brumbrum-upload
   base64 -w 0 brumbrum-upload-key.jks
   ```
2. In GitHub, open **Settings > Secrets and variables > Actions** and add these repository secrets:
   - `ANDROID_KEYSTORE_BASE64`: output from the base64 command
   - `ANDROID_KEYSTORE_PASSWORD`: keystore password
   - `ANDROID_KEY_ALIAS`: `brumbrum-upload` (or the alias you chose)
   - `ANDROID_KEY_PASSWORD`: key password
3. Run **Actions > Build BRUMBRUM.VIN Android TV > Run workflow** on `main`. Download the `BRUMBRUM-VIN-Android-TV-Play-AAB` artifact. The workflow skips this artifact until all four signing secrets exist.
4. Sign in to your Google Play Console developer account and create the app with package ID `vin.brumbrum.tv`. Enroll in Play App Signing and use the AAB as the upload-signed bundle.
5. Complete the store listing and policy declarations. Android TV submission needs an unaltered screenshot of the real TV experience, a 320×180 TV banner containing the app name, a description that says “Android TV”, privacy policy and app-access details for reviewer login if sign-in is required.
6. In Play Console, choose **Setup > Advanced settings > Form factors > Add release type > Android TV**, upload the AAB to a testing track, test on a TV device, then submit it for review. Google decides approval and publication.

## Important

- Current Android TV build targets API 35, meeting the current Android TV target API requirement.
- The debug build has a separate `.debug` package ID. Only the release AAB uses `vin.brumbrum.tv`.
- Never put a keystore, passwords, reviewer credentials, or service secrets in the repository.
- This repository workflow creates the signed AAB; it does not create a Play Console listing or submit/release the app on your behalf.
