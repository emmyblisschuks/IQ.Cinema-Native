import { View } from "react-native";
import { PopularCard, type PopularCardData } from "./PopularCard";
import { Text } from "@/components/ui/Text";
import { useGridCell } from "@/lib/layout";
import { useI18n } from "@/hooks/useI18n";
import type { MessageKey } from "@/lib/i18n/messages";

export function PopularGrid({
  headingKey,
  headingGenre,
  titles,
}: {
  headingKey: MessageKey;
  headingGenre?: string;
  titles: PopularCardData[];
}) {
  const { t, genre } = useI18n();
  // Three columns of 2:3 posters, like the web's phone layout.
  const cell = useGridCell(3, 10);
  // Only a ranking gets numbers; new releases and genre picks are not ranked.
  const ranked = headingKey === "home.topRanking" || headingKey === "home.popularChoices";

  if (!titles.length) {
    return (
      <View className="mt-8 px-6">
        <Text className="text-center text-callout text-muted">{t("home.nothingHere")}</Text>
      </View>
    );
  }

  return (
    <View className="mt-8 px-4">
      <Text className="font-display mb-3 text-title-3 font-semibold text-text">
        {t(headingKey, { genre: headingGenre ? genre(headingGenre) : "" })}
      </Text>
      <View className="flex-row flex-wrap gap-x-2.5 gap-y-5">
        {titles.map((title, i) => (
          <PopularCard key={title.id} title={title} rank={ranked ? i + 1 : undefined} width={cell} />
        ))}
      </View>
    </View>
  );
}
