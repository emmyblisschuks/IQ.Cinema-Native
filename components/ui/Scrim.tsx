import { LinearGradient } from "expo-linear-gradient";
import type { StyleProp, ViewStyle } from "react-native";

// Bottom-up dark gradient used over posters (`bg-gradient-to-t from-black/85
// via-black/5 to-transparent` on web). `direction="down"` flips it to fade
// from the top edge, for overlays like the player's top bar.
export function Scrim({
  from = 0.85,
  via = 0.05,
  direction = "up",
  style,
}: {
  from?: number;
  via?: number;
  direction?: "up" | "down";
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <LinearGradient
      pointerEvents="none"
      colors={[`rgba(0,0,0,${from})`, `rgba(0,0,0,${via})`, "rgba(0,0,0,0)"]}
      locations={[0, 0.5, 1]}
      start={{ x: 0, y: direction === "up" ? 1 : 0 }}
      end={{ x: 0, y: direction === "up" ? 0 : 1 }}
      style={[{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }, style]}
    />
  );
}
