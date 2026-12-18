import { Pressable, View } from "react-native";
import { ChevronDown, ChevronLeft, MoreHorizontal } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import clsx from "clsx";
import { Text } from "@/components/ui/Text";
import { Scrim } from "@/components/ui/Scrim";
import { useI18n } from "@/hooks/useI18n";

// Tinted controls that read on any frame. Mirrors the web PLAYER_GLASS.
export const PLAYER_GLASS = "border border-white/10 bg-black/40";

const pressed = ({ pressed }: { pressed: boolean }) => (pressed ? { transform: [{ scale: 0.95 }] } : null);

export function PlayerTopBar({
  episodeNumber,
  onBack,
  onOpenTitle,
  speed,
  onOpenSpeed,
  onOpenMore,
  visible = true,
}: {
  episodeNumber: number;
  onBack: () => void;
  // The episode chip opens the title's details sheet.
  onOpenTitle?: () => void;
  speed: number;
  onOpenSpeed: () => void;
  onOpenMore: () => void;
  visible?: boolean;
}) {
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  return (
    <View
      pointerEvents={visible ? "box-none" : "none"}
      className="absolute inset-x-0 top-0 z-20 flex-row items-center justify-between gap-2 px-3 pb-6"
      style={{ paddingTop: insets.top + 10, opacity: visible ? 1 : 0 }}
    >
      <Scrim from={0.5} via={0} direction="down" />
      <View className="min-w-0 flex-row items-center gap-2">
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel={t("common.back")}
          className={clsx("h-10 w-10 items-center justify-center rounded-full", PLAYER_GLASS)}
          style={pressed}
        >
          <ChevronLeft size={22} strokeWidth={2.25} color="#fff" style={{ marginLeft: -2 }} />
        </Pressable>
        <Pressable
          onPress={onOpenTitle}
          accessibilityRole="button"
          className={clsx("h-10 flex-row items-center gap-1 rounded-full pl-3.5 pr-2.5", PLAYER_GLASS)}
          style={pressed}
        >
          <Text className="text-subhead font-semibold text-white">{t("common.episodeN", { n: episodeNumber })}</Text>
          <ChevronDown size={16} strokeWidth={2.25} color="rgba(255,255,255,0.7)" />
        </Pressable>
      </View>

      <View className="flex-row items-center gap-2">
        <Pressable
          onPress={onOpenSpeed}
          accessibilityRole="button"
          accessibilityLabel={t("player.speedTitle")}
          className={clsx(
            "h-10 min-w-[52px] items-center justify-center rounded-full px-3",
            speed === 1 ? PLAYER_GLASS : "bg-white"
          )}
          style={pressed}
        >
          <Text
            className={clsx("text-subhead font-semibold", speed === 1 ? "text-white" : "text-black")}
            style={{ fontVariant: ["tabular-nums"] }}
          >
            {`${speed}×`}
          </Text>
        </Pressable>
        <Pressable
          onPress={onOpenMore}
          accessibilityRole="button"
          accessibilityLabel={t("watch.moreOptions")}
          className={clsx("h-10 w-10 items-center justify-center rounded-full", PLAYER_GLASS)}
          style={pressed}
        >
          <MoreHorizontal size={20} strokeWidth={2.25} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}
