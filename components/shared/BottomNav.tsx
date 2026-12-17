// components/shared/BottomNav.tsx

import { Pressable, View } from "react-native";
import { usePathname, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import clsx from "clsx";
import { HomeIcon, ForYouIcon, MyListIcon, RewardsIcon, ProfileIcon } from "./NavIcons";
import { Text } from "@/components/ui/Text";
import { Pop } from "@/components/ui/Pop";
import { useTheme } from "@/hooks/useTheme";
import { useNavChrome } from "@/hooks/useNavChrome";
import { useI18n } from "@/hooks/useI18n";

const items = [
  { href: "/", label: "nav.home", icon: HomeIcon },
  { href: "/for-you", label: "nav.forYou", icon: ForYouIcon },
  { href: "/library", label: "nav.myList", icon: MyListIcon },
  { href: "/rewards", label: "nav.rewards", icon: RewardsIcon },
  { href: "/profile", label: "nav.profile", icon: ProfileIcon },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { navHidden } = useNavChrome();
  const { t } = useI18n();

  const hideOn = ["/watch/", "/auth/", "/downloads/play"];
  if (navHidden || hideOn.some((p) => pathname.startsWith(p))) return null;

  const activeIndex = items.findIndex(({ href }) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)
  );

  return (
    <View
      className="w-full border-t border-text/5 bg-bg"
      style={{ paddingBottom: insets.bottom }}
    >
      <View className="w-full max-w-md flex-row items-stretch justify-between self-center px-1">
        {items.map(({ href, label, icon: Icon }, i) => {
          const active = i === activeIndex;
          const color = active ? colors.text : colors.muted;
          return (
            <Pressable
              key={href}
              onPress={() => router.navigate(href)}
              className="flex-1 items-center gap-1 pb-1.5 pt-2"
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={t(label)}
            >
              <Pop active={active}>
                <Icon width={24} height={24} color={color} />
              </Pop>
              <Text
                className={clsx("text-micro font-medium", active ? "text-text" : "text-muted")}
              >
                {t(label)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
