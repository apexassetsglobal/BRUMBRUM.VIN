# BRUMBRUM.VIN Smart TV — Android TV package

This Android TV launcher app opens the live BRUMBRUM.VIN reels at `https://brumbrum.vin/tv`. It uses HTTPS WebView; listings, account data, and moderation remain on the existing service.

## Build the APK

Open this `android-tv` folder in Android Studio and let it install Android SDK Platform 37 and Android Gradle Plugin 9.5.0. Then choose **Build > Build App Bundle(s) / APK(s) > Build APK(s)**. The installable debug APK is written to `app/build/outputs/apk/debug/app-debug.apk`.

GitHub Actions also builds the APK when `android-tv/` changes. Download the `BRUMBRUM-VIN-Android-TV-debug-APK` artifact from the successful workflow run in the repository's Actions tab.

## Install on Google TV / Android TV

1. Download the APK to a USB drive or use a file-transfer app supported by the TV.
2. Open it with a file manager. Allow that file manager to install unknown apps when Android asks.
3. Confirm **Install** and launch **BRUMBRUM.VIN TV** from the TV home screen.
4. The app needs internet access and uses the TV remote's D-pad, OK, and Back controls.

The debug APK is intended for direct testing and sideloading. Google Play publication and upgrade-safe production signing require a Play Console developer account and private release key. Never publish a private signing key in this repository.
