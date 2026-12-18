// components/watch/PlayerIcons.tsx
//
// Playback glyphs — the same drawings as the web app's PlayerIcons (keep the
// path data in sync). Solid over video; transport arrows use a 2-unit stroke.

import { View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { Text } from "@/components/ui/Text";

type GlyphProps = { size?: number; color?: string };

export const PLAYER_PATHS = {
  play: "M8 5.14 V18.86 C8 19.64 8.85 20.12 9.52 19.72 L20.54 12.86 C21.17 12.47 21.17 11.53 20.54 11.14 L9.52 4.28 C8.85 3.88 8 4.36 8 5.14 Z",
  pauseL: "M7.25 4.5 H9.25 A1.25 1.25 0 0 1 10.5 5.75 V18.25 A1.25 1.25 0 0 1 9.25 19.5 H7.25 A1.25 1.25 0 0 1 6 18.25 V5.75 A1.25 1.25 0 0 1 7.25 4.5 Z",
  pauseR: "M14.75 4.5 H16.75 A1.25 1.25 0 0 1 18 5.75 V18.25 A1.25 1.25 0 0 1 16.75 19.5 H14.75 A1.25 1.25 0 0 1 13.5 18.25 V5.75 A1.25 1.25 0 0 1 14.75 4.5 Z",
  // Open ring with an arrowhead at 12 o'clock; the seconds count sits inside.
  rewindRing: "M4.5 13 A7.5 7.5 0 1 0 12 5.5 H9",
  rewindHead: "M11 3 L8.5 5.5 L11 8",
  forwardRing: "M19.5 13 A7.5 7.5 0 1 1 12 5.5 H15",
  forwardHead: "M13 3 L15.5 5.5 L13 8",
  bookmark:
    "M7 3.75 H17 A1.5 1.5 0 0 1 18.5 5.25 V19.35 A0.75 0.75 0 0 1 17.37 20 L12 16.9 L6.63 20 A0.75 0.75 0 0 1 5.5 19.35 V5.25 A1.5 1.5 0 0 1 7 3.75 Z",
  // Speech bubble with three dots cut out (even-odd).
  comment:
    "M12 3.5 C16.97 3.5 21 7.08 21 11.5 C21 15.92 16.97 19.5 12 19.5 C10.9 19.5 9.85 19.33 8.88 19.01 L4.9 20.6 C4.4 20.8 3.9 20.33 4.07 19.82 L5.2 16.5 C3.84 15.1 3 13.38 3 11.5 C3 7.08 7.03 3.5 12 3.5 Z " +
    "M8 10.25 A1.25 1.25 0 1 0 8 12.75 A1.25 1.25 0 1 0 8 10.25 Z " +
    "M12 10.25 A1.25 1.25 0 1 0 12 12.75 A1.25 1.25 0 1 0 12 10.25 Z " +
    "M16 10.25 A1.25 1.25 0 1 0 16 12.75 A1.25 1.25 0 1 0 16 10.25 Z",
  // Front card with a play mark cut out, and the edges of the cards behind it.
  episodes:
    "M6.5 7.5 H15 A2.5 2.5 0 0 1 17.5 10 V18.5 A2.5 2.5 0 0 1 15 21 H6.5 A2.5 2.5 0 0 1 4 18.5 V10 A2.5 2.5 0 0 1 6.5 7.5 Z " +
    "M9.25 11.6 V16.9 C9.25 17.45 9.85 17.78 10.31 17.49 L14.35 14.84 C14.77 14.57 14.77 13.93 14.35 13.66 L10.31 11.01 C9.85 10.72 9.25 11.05 9.25 11.6 Z",
  episodesBack: "M7.5 4.75 H17.25 A2.5 2.5 0 0 1 19.75 7.25 V17",
} as const;

export function PlayGlyph({ size = 24, color = "#fff" }: GlyphProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d={PLAYER_PATHS.play} fill={color} />
    </Svg>
  );
}

export function PauseGlyph({ size = 24, color = "#fff" }: GlyphProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d={PLAYER_PATHS.pauseL} fill={color} />
      <Path d={PLAYER_PATHS.pauseR} fill={color} />
    </Svg>
  );
}

function SkipGlyph({ dir, seconds, size = 28, color = "#fff" }: GlyphProps & { dir: "back" | "forward"; seconds: number }) {
  const ring = dir === "back" ? PLAYER_PATHS.rewindRing : PLAYER_PATHS.forwardRing;
  const head = dir === "back" ? PLAYER_PATHS.rewindHead : PLAYER_PATHS.forwardHead;
  const fontSize = Math.round(size * 0.3);
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d={ring} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <Path d={head} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
      <View pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, top: size * 0.54 - fontSize * 0.6, alignItems: "center" }}>
        <Text className="font-semibold" style={{ color, fontSize, lineHeight: fontSize * 1.2, fontVariant: ["tabular-nums"] }}>
          {seconds}
        </Text>
      </View>
    </View>
  );
}

export const RewindGlyph = (p: GlyphProps & { seconds: number }) => <SkipGlyph dir="back" {...p} />;
export const ForwardGlyph = (p: GlyphProps & { seconds: number }) => <SkipGlyph dir="forward" {...p} />;

export function BookmarkGlyph({ size = 24, color = "#fff" }: GlyphProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d={PLAYER_PATHS.bookmark} fill={color} stroke={color} strokeWidth={1} strokeLinejoin="round" />
    </Svg>
  );
}

export function CommentGlyph({ size = 24, color = "#fff" }: GlyphProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d={PLAYER_PATHS.comment} fill={color} fillRule="evenodd" />
    </Svg>
  );
}

export function EpisodesGlyph({ size = 24, color = "#fff" }: GlyphProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d={PLAYER_PATHS.episodes} fill={color} fillRule="evenodd" />
      <Path d={PLAYER_PATHS.episodesBack} fill="none" stroke={color} strokeWidth={1.75} strokeLinecap="round" />
    </Svg>
  );
}
