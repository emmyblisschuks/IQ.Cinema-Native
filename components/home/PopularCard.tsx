import { Pressable, View } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Text } from "@/components/ui/Text";
import { useI18n } from "@/hooks/useI18n";

export type PopularCardData = {
  id: string;
  slug: string;
  title: string;
  poster_url: string | null;
  // Tapping the card goes straight into episode 1's player, skipping the
  // synopsis/"Watch now" gate — falls back to the title page when a title
  // has no published episodes yet.
  first_episode_id?: string | null;
};

// 2:3 poster card, same as the web. A rank chip shows only where the order
// is a ranking (no "Hot" stamped on every card).
export function PopularCard({ title, rank, width }: { title: PopularCardData; rank?: number; width: number }) {
  const { t } = useI18n();
  const router = useRouter();
  const href = title.first_episode_id ? `/watch/${title.first_episode_id}` : `/title/${title.slug}`;
  return (
    <Pressable onPress={() => router.push(href as never)} style={{ width }} accessibilityLabel={title.title}>
      {({ pressed }) => (
        <View style={{ transform: [{ scale: pressed ? 0.97 : 1 }] }}>
          <View className="relative overflow-hidden rounded-lg bg-surface-raised" style={{ aspectRatio: 2 / 3 }}>
            {title.poster_url ? (
              <Image
                source={{ uri: title.poster_url }}
                style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }}
                contentFit="cover"
              />
            ) : (
              <View className="h-full items-center justify-center">
                <Text className="text-footnote text-muted">{t("common.poster.none")}</Text>
              </View>
            )}
            {rank !== undefined && rank <= 10 ? (
              <View className="absolute left-2 top-2 h-6 min-w-6 items-center justify-center rounded-full bg-black/60 px-1.5">
                <Text className="text-footnote font-semibold text-white">{rank}</Text>
              </View>
            ) : null}
          </View>

          <Text numberOfLines={2} className="mt-2 text-subhead font-medium text-text">
            {title.title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
