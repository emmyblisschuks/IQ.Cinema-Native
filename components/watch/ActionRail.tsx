import { BRAND } from "@/lib/theme";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ShareIcon } from "@/components/watch/ShareIcon";
import { BookmarkGlyph, CommentGlyph, EpisodesGlyph } from "@/components/watch/PlayerIcons";
import { Pop } from "@/components/ui/Pop";
import { Text } from "@/components/ui/Text";
import { formatCount } from "@/lib/format";
import { useI18n } from "@/hooks/useI18n";

const iconShadow = {
  shadowColor: "#000",
  shadowOpacity: 0.6,
  shadowRadius: 6,
  shadowOffset: { width: 0, height: 2 },
} as const;

function RailButton({
  icon,
  count,
  label,
  showLabel,
  active,
  onPress,
}: {
  icon: ReactNode;
  count?: number;
  label: string;
  // Save/Comments show a running count under the icon; Share/Episodes show
  // the action name instead.
  showLabel?: boolean;
  active?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      accessibilityState={active === undefined ? undefined : { selected: active }}
      className="w-14 items-center gap-1"
      style={({ pressed }) => (pressed ? { transform: [{ scale: 0.9 }] } : null)}
    >
      <Pop active={!!active}>
        <View className="h-10 w-10 items-center justify-center" style={iconShadow}>
          {icon}
        </View>
      </Pop>
      <Text
        className="text-caption font-semibold leading-none text-white"
        style={{ textShadowColor: "rgba(0,0,0,0.6)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 3, fontVariant: ["tabular-nums"] }}
      >
        {showLabel ? label : formatCount(count ?? 0)}
      </Text>
    </Pressable>
  );
}

// Compact stack in the lower third of the screen, right side.
// Order: Save, Comments, Share, Episodes (Episodes always last / lowest).
export function ActionRail({
  saved,
  saveCount,
  onToggleSave,
  commentCount,
  onOpenComments,
  shareCount,
  onShare,
  onOpenEpisodes,
  bottom,
}: {
  saved: boolean;
  saveCount: number;
  onToggleSave: () => void;
  commentCount: number;
  onOpenComments: () => void;
  shareCount: number;
  onShare: () => void;
  onOpenEpisodes: () => void;
  // Distance from the bottom edge; the feed raises it while the seek bar is up.
  bottom?: number;
}) {
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  return (
    <View
      pointerEvents="box-none"
      className="absolute right-1.5 z-20 items-center gap-4"
      style={{ bottom: bottom ?? insets.bottom + 96 }}
    >
      <RailButton
        icon={<BookmarkGlyph size={32} color={saved ? BRAND.gold : "#fff"} />}
        count={saveCount}
        active={saved}
        label={saved ? t("watch.removeFromList") : t("watch.saveToList")}
        onPress={onToggleSave}
      />
      <RailButton icon={<CommentGlyph size={32} />} count={commentCount} label={t("watch.viewComments")} onPress={onOpenComments} />
      <RailButton icon={<ShareIcon size={29} />} count={shareCount} label={t("watch.share")} showLabel onPress={onShare} />
      <RailButton icon={<EpisodesGlyph size={32} />} label={t("title.episodes")} showLabel onPress={onOpenEpisodes} />
    </View>
  );
}
