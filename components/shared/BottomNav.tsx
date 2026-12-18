// components/shared/BottomNav.tsx
//
// Phone tab bar: a capsule with a sliding "you are here" pill. Active tabs
// switch to their solid glyph; the Profile tab shows the signed-in user's
// avatar. On the video feed (For You) the bar sits on a black band so the
// stage above it stays one clean dark surface. Mirrors the web BottomNav.

import { useEffect, useRef, useState } from "react";
import { Animated, Easing, Pressable, View } from "react-native";
import { usePathname, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
import clsx from "clsx";
import { HomeIcon, ForYouIcon, MyListIcon, RewardsIcon, ProfileIcon } from "./NavIcons";
import { Text } from "@/components/ui/Text";
import { Pop } from "@/components/ui/Pop";
import { useAuth } from "@/hooks/useAuth";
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

// Full-screen players and the auth flow own the whole screen.
const HIDDEN_ON = ["/watch/", "/auth/", "/downloads/play"];
const ON_MEDIA = ["/for-you"];
const PAD = 6;

export function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { navHidden } = useNavChrome();
  const { user, profile } = useAuth();
  const { t } = useI18n();

  const [width, setWidth] = useState(0);
  const slide = useRef(new Animated.Value(0)).current;

  const activeIndex = items.findIndex(({ href }) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)
  );
  const cell = width > 0 ? (width - PAD * 2) / items.length : 0;

  useEffect(() => {
    if (activeIndex < 0 || !cell) return;
    Animated.timing(slide, {
      toValue: PAD + activeIndex * cell,
      duration: 320,
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      useNativeDriver: true,
    }).start();
  }, [activeIndex, cell, slide]);

  // Snap (no animation) the first time we know the width.
  const placed = useRef(false);
  useEffect(() => {
    if (!cell || placed.current || activeIndex < 0) return;
    placed.current = true;
    slide.setValue(PAD + activeIndex * cell);
  }, [cell, activeIndex, slide]);

  if (navHidden || HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  const media = ON_MEDIA.some((p) => pathname.startsWith(p));
  const avatar = user ? profile?.avatar_url : null;
  const on = media ? "#fff" : colors.text;
  const off = media ? "rgba(255,255,255,0.55)" : colors.muted;

  return (
    <View
      className={clsx("w-full px-3 pt-1.5", media ? "bg-black" : "bg-bg")}
      style={{ paddingBottom: Math.max(insets.bottom - 8, 10) }}
    >
      <View
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        className={clsx(
          "h-[60px] w-full max-w-md flex-row self-center rounded-full border",
          media ? "border-white/5 bg-white/10" : "border-text/5 bg-surface"
        )}
        style={{
          padding: PAD,
          shadowColor: "#000",
          shadowOpacity: media ? 0 : 0.18,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 8 },
          elevation: media ? 0 : 8,
        }}
        accessibilityRole="tablist"
      >
        {activeIndex >= 0 && cell > 0 ? (
          <Animated.View
            pointerEvents="none"
            className={clsx("absolute rounded-full", media ? "bg-white/15" : "bg-text/10")}
            style={{ top: PAD, bottom: PAD, left: 0, width: cell, transform: [{ translateX: slide }] }}
          />
        ) : null}

        {items.map(({ href, label, icon: Icon }, i) => {
          const active = i === activeIndex;
          const color = active ? on : off;
          return (
            <Pressable
              key={href}
              onPress={() => router.navigate(href)}
              className="flex-1 items-center justify-center gap-0.5 rounded-full"
              style={({ pressed }) => (pressed ? { transform: [{ scale: 0.94 }] } : null)}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={t(label)}
            >
              <Pop active={active}>
                {href === "/profile" && avatar ? (
                  <View
                    className="h-6 w-6 items-center justify-center rounded-full"
                    style={{ borderWidth: active ? 1.5 : 0, borderColor: on, opacity: active ? 1 : 0.8 }}
                  >
                    <Image source={{ uri: avatar }} style={{ width: 20, height: 20, borderRadius: 10 }} contentFit="cover" />
                  </View>
                ) : (
                  <Icon width={22} height={22} color={color} active={active} />
                )}
              </Pop>
              <Text className={clsx("text-micro", active ? "font-semibold" : "font-medium")} style={{ color }}>
                {t(label)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
