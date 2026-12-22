import "dotenv/config";

export default {
  expo: {
    name: "Timpla",
    slug: "timpla",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/images/icon.png",
    scheme: "myapp",
    userInterfaceStyle: "automatic",
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.boberrrtt.Timpla",
      buildNumber: "3",
      infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
        CFBundleURLTypes: [
          {
            CFBundleURLSchemes: [
              "com.googleusercontent.apps.112685053232-s6gp6q0eagj65r3emikqssbqllup5f41",
            ],
          },
        ],
      },
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/timpla/appicon.png",
        backgroundColor: "#D52A28",
      },
      package: "com.boberrrtt.Timpla",
    },
    web: {
      bundler: "metro",
      output: "static",
      favicon: "./assets/images/favicon.png",
    },
    splash: {
      image: "./assets/timpla/AppLogoNoText.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },
    plugins: [
      "expo-router",
      "expo-splash-screen",
      "sentry-expo",
      [
        "@sentry/react-native/expo",
        {
          url: "https://sentry.io/",
          project: "pourandmix",
          organization: "ordlabs",
        },
      ],
      "expo-web-browser",
      [
        "expo-notifications",
        {
          icon: "./assets/timpla/AppLogoNoText.png",
          color: "#FF6347",
          sounds: [],
        },
      ],
      [
        "@react-native-google-signin/google-signin",
        {
          iosUrlScheme:
            "com.googleusercontent.apps.112685053232-s6gp6q0eagj65r3emikqssbqllup5f41",
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
    },
    extra: {
      router: {},
      eas: {
        projectId: "1bb1adb4-bc6e-42bc-b6ea-9b96fce9e970",
      },
      expoClientId:
        "112685053232-vg2qlkvptnmheg644h4s5dtrurovnkso.apps.googleusercontent.com",
      androidClientId:
        "112685053232-qh7on3u6vdfd2ps26nk38sbp7i00q8vt.apps.googleusercontent.com",
      iosClientId:
        "112685053232-s6gp6q0eagj65r3emikqssbqllup5f41.apps.googleusercontent.com",
      apiUrl: process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000",
    },
  },
};
