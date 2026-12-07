plugins {
    id("com.android.application")
}

// Upload-key settings come from the environment so no secret lives in the repo.
val keystorePath: String? = System.getenv("SCRIPTURES_KEYSTORE")

android {
    namespace = "us.ninosh.scriptures"
    compileSdk = 36
    buildToolsVersion = "36.0.0" // must match sdk.nix: AGP cannot install into the read-only Nix SDK

    defaultConfig {
        applicationId = "us.ninosh.scriptures"
        minSdk = 26
        targetSdk = 36 // Play requires API 36 for new apps since 2026-08-31
        versionCode = 1
        versionName = "1.0"
    }

    signingConfigs {
        if (keystorePath != null) {
            create("upload") {
                storeFile = file(keystorePath)
                storePassword = System.getenv("SCRIPTURES_STORE_PASS")
                keyAlias = System.getenv("SCRIPTURES_KEY_ALIAS")
                keyPassword = System.getenv("SCRIPTURES_KEY_PASS")
            }
        }
    }

    buildTypes {
        release {
            if (keystorePath != null) signingConfig = signingConfigs.getByName("upload")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
