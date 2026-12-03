import AppLoaderGate from "@/components/common/AppLoaderGate";
import { BookingProvider } from "@/context/BookingContext";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { ProfileProvider } from "@/context/ProfileContext";
import {
  Lora_400Regular,
  Lora_400Regular_Italic,
  Lora_500Medium,
  Lora_600SemiBold,
  Lora_600SemiBold_Italic,
} from "@expo-google-fonts/lora";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    LoraRegular: Lora_400Regular,
    LoraItalic: Lora_400Regular_Italic,
    LoraMedium: Lora_500Medium,
    LoraSemiBold: Lora_600SemiBold,
    LoraSemiBoldItalic: Lora_600SemiBold_Italic,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ProfileProvider>
          <FavoritesProvider>
            <BookingProvider>
              <AppLoaderGate>
                <Stack
                  screenOptions={{
                    headerShown: false,
                    animation: "fade_from_bottom",
                  }}
                />
              </AppLoaderGate>
            </BookingProvider>
          </FavoritesProvider>
        </ProfileProvider>
      </SafeAreaProvider>
      <Toast
        config={{
          error: ({ text1, text2 }) => (
            <View style={styles.toastContainer}>
              {text1 && <Text style={styles.toastTitle}>{text1}</Text>}
              {text2 && <Text style={styles.toastMessage}>{text2}</Text>}
            </View>
          ),
        }}
      />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  toastContainer: {
    width: "80%",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    borderColor: "#102A43",
    borderWidth: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },

  toastTitle: {
    fontFamily: "LoraRegular",
    fontSize: 16,
    color: "#102A43",
    alignItems: "center",
  },

  toastMessage: {
    fontFamily: "LoraRegular",
    fontSize: 14,
    color: "#486581",
    alignItems: "center",
  },
});
