import { createTamagui } from "tamagui";
import { defaultConfig } from "@tamagui/config/v6";

// Cấu hình Tamagui mặc định (tokens, themes light/dark, media queries).
// Token khoảng cách theo thang Tailwind: $2 = 8px, $3 = 12px, $4 = 16px, $6 = 24px...
// allowedStyleValues: false -> cho phép dùng trực tiếp mã màu (#00BCD4) và số (16)
// bên cạnh token, để Tamagui dùng chung bảng màu với các màn StyleSheet cũ.
export const tamaguiConfig = createTamagui({
  ...defaultConfig,
  settings: { ...defaultConfig.settings, allowedStyleValues: false },
});

export default tamaguiConfig;

type AppConfig = typeof tamaguiConfig;

declare module "tamagui" {
  interface TamaguiCustomConfig extends AppConfig {}
}
