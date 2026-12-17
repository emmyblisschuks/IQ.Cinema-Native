import { Pressable, View } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { ChevronRight, Info, Play } from "lucide-react-native";
import { Text } from "@/components/ui/Text";
import { Scrim } from "@/components/ui/Scrim";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useI18n } from "@/hooks/useI18n";

type HeroTitle = {
  slug: string;
  title: string;
  poster_url: string | null;
  banner_url: string | null;
  genre_label?: string | null;
  // Play goes straight into episode 1's player — falls back to the title
  // page for a title with no published episodes yet (e.g. coming soon).
  first_episode_id?: string | null;
};

function playHref(t: HeroTitle) {
  return t.first_episode_id ? `/watch/${t.first_episode_id}` : `/title/${t.slug}`;
}

const FILL = { position: "absolute", left: 0, right: 0, top: 0, bottom: 0 } as const;

// Same layout as the web hero (components/home/HeroBanner.tsx): one large
// featured artwork with Play + Details, and the exclusive pick as a compact
// row underneath.
export function HeroBanner({
  featured,
  exclusive,
}: {
  featured: HeroTitle | null;
  exclusive: HeroTitle | null;
}) {
  const { t, genre } = useI18n();
  const router = useRouter();
  if (!featured) return null;

  const featuredImg = featured.banner_url ?? featured.poster_url;
  const exclusiveImg = exclusive ? exclusive.banner_url ?? exclusive.poster_url : null;

  return (
    <View className="mt-4 gap-3 px-4">
      <View
        className="overflow-hidden rounded-xl bg-surface-raised"
        style={{
          aspectRatio: 4 / 5,
          shadowColor: "#000",
          shadowOpacity: 0.5,
          shadowRadius: 24,
          shadowOffset: { width: 0, height: 16 },
          elevation: 8,
        }}
      >
        <Pressable
          onPress={() => router.push(`/title/${featured.slug}` as never)}
          accessibilityRole="link"
          accessibilityLabel={featured.title}
          style={FILL}
        >
          {featuredImg ? (
            <Image source={{ uri: featuredImg }} style={FILL} contentFit="cover" contentPosition="top" />
          ) : null}
          <Scrim from={1} via={0.3} />
        </Pressable>

        <View pointerEvents="box-none" className="absolute inset-x-0 bottom-0 p-5">
          <Text className="text-caption font-semibold uppercase tracking-widest text-white/70">
            {t("home.featured")}
            {featured.genre_label ? <Text className="text-gold"> · {genre(featured.genre_label)}</Text> : null}
          </Text>
          <Text numberOfLines={2} className="font-display mt-1.5 text-title-1 font-semibold text-white">
            {featured.title}
          </Text>
          <View className="mt-4 flex-row gap-2.5">
            <Button
              className="flex-1 bg-white"
              textClassName="text-black"
              onPress={() => router.push(playHref(featured) as never)}
            >
              <Icon as={Play} size={17} tone="black" fillTone="black" />
              {t("home.play")}
            </Button>
            <Button
              variant="ghost"
              className="flex-1 bg-white/15"
              textClassName="text-white"
              onPress={() => router.push(`/title/${featured.slug}` as never)}
            >
              <Icon as={Info} size={17} tone="white" />
              {t("home.details")}
            </Button>
          </View>
        </View>
      </View>

      {exclusive ? (
        <Pressable
          onPress={() => router.push(playHref(exclusive) as never)}
          className="flex-row items-center gap-3.5 rounded-xl border border-border bg-surface p-2.5 active:bg-surface-raised"
        >
          <View className="w-16 overflow-hidden rounded-md bg-surface-raised" style={{ aspectRatio: 2 / 3 }}>
            {exclusiveImg ? <Image source={{ uri: exclusiveImg }} style={FILL} contentFit="cover" /> : null}
          </View>
          <View className="min-w-0 flex-1">
            <Text className="text-caption font-semibold uppercase tracking-widest text-pink">{t("home.exclusive")}</Text>
            <Text numberOfLines={2} className="mt-1 text-headline font-semibold text-text">
              {exclusive.title}
            </Text>
          </View>
          <Icon as={ChevronRight} size={20} tone="muted" />
        </Pressable>
      ) : null}
    </View>
  );
}
