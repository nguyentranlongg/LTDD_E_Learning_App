import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { Provider } from "react-redux";
import { TamaguiProvider } from "tamagui";
import tamaguiConfig from "./tamagui.config";
import { store } from "./src/store";
import AppNavigator from "./src/navigation/AppNavigation";

// Thứ tự bọc Provider:
// Redux (state toàn app) -> Tamagui (theme/UI) -> SafeArea -> Navigation
export default function App() {
  return (
    <Provider store={store}>
      <TamaguiProvider config={tamaguiConfig} defaultTheme="light">
        <SafeAreaProvider>
          <NavigationContainer>
            <StatusBar style="auto" />
            <AppNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </TamaguiProvider>
    </Provider>
  );
}
