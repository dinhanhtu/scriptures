This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Android app

`android/` is a WebView shell around https://scriptures.ninosh.us. Besides the site it adds the device's Vietnamese voice for "Nghe kinh" (Android WebView has no `speechSynthesis`) and full-screen projection. Web changes reach the app on the next Vercel deploy; only shell changes need a new APK.

Build on NixOS (no Android Studio needed):

```bash
cd android
nix-build sdk.nix -o .sdk
SDK=$PWD/.sdk/libexec/android-sdk
echo "sdk.dir=$SDK" > local.properties
ANDROID_HOME=$SDK ./gradlew --no-daemon -Pandroid.aapt2FromMavenOverride=$SDK/build-tools/36.0.0/aapt2 assembleDebug lintRelease
```

The APK is `app/build/outputs/apk/debug/app-debug.apk`. For a signed release set `SCRIPTURES_KEYSTORE`, `SCRIPTURES_STORE_PASS`, `SCRIPTURES_KEY_ALIAS` and `SCRIPTURES_KEY_PASS`, then run `assembleRelease bundleRelease`.
