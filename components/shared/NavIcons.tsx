// components/shared/NavIcons.tsx
//
// Primary navigation icons — the same drawings as the web app's NavIcons
// (keep the path data in sync). One 24-unit grid, one 1.75 stroke. Each icon
// is an outline at rest and a solid glyph when its tab is active. Native has
// no `currentColor`, so colour comes in through the `color` prop.

import Svg, { Path, Rect } from "react-native-svg";

export type NavIconProps = { width?: number; height?: number; color: string; active?: boolean };

const STROKE = 1.75;
const line = { strokeWidth: STROKE, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const HOME =
  "M4.6 9.7 L11.05 4.5 A1.5 1.5 0 0 1 12.95 4.5 L19.4 9.7 C19.78 10 20 10.46 20 10.94 V18.5 A1.5 1.5 0 0 1 18.5 20 H14.75 V15.75 A2.75 2.75 0 0 0 9.25 15.75 V20 H5.5 A1.5 1.5 0 0 1 4 18.5 V10.94 C4 10.46 4.22 10.01 4.6 9.7 Z";
const FRAME =
  "M9 3 H15 A3.5 3.5 0 0 1 18.5 6.5 V17.5 A3.5 3.5 0 0 1 15 21 H9 A3.5 3.5 0 0 1 5.5 17.5 V6.5 A3.5 3.5 0 0 1 9 3 Z";
const PLAY =
  "M10.4 9.55 V14.45 C10.4 15.05 11.05 15.42 11.57 15.11 L15.61 12.66 A0.77 0.77 0 0 0 15.61 11.34 L11.57 8.89 A0.77 0.77 0 0 0 10.4 9.55 Z";
const BOOKMARK =
  "M7 3.75 H17 A1.5 1.5 0 0 1 18.5 5.25 V19.35 A0.75 0.75 0 0 1 17.37 20 L12 16.9 L6.63 20 A0.75 0.75 0 0 1 5.5 19.35 V5.25 A1.5 1.5 0 0 1 7 3.75 Z";
const BOW_L =
  "M12 7.75 C11 5.4 8.9 4.2 7.95 5.2 C7 6.2 8.15 7.75 12 7.75 Z";
const BOW_R =
  "M12 7.75 C13 5.4 15.1 4.2 16.05 5.2 C17 6.2 15.85 7.75 12 7.75 Z";
const GIFT_SOLID =
  "M4.75 7.75 H11.25 V12 H4.75 A1.25 1.25 0 0 1 3.5 10.75 V9 A1.25 1.25 0 0 1 4.75 7.75 Z " +
  "M12.75 7.75 H19.25 A1.25 1.25 0 0 1 20.5 9 V10.75 A1.25 1.25 0 0 1 19.25 12 H12.75 Z " +
  "M5 13.5 H11.25 V20 H6.5 A1.5 1.5 0 0 1 5 18.5 Z " +
  "M12.75 13.5 H19 V18.5 A1.5 1.5 0 0 1 17.5 20 H12.75 Z";
const HEAD =
  "M12 4.25 A3.75 3.75 0 1 1 12 11.75 A3.75 3.75 0 0 1 12 4.25 Z";
const SHOULDERS =
  "M4.9 19.35 C5.6 16.2 8.3 14.25 12 14.25 C15.7 14.25 18.4 16.2 19.1 19.35 A0.75 0.75 0 0 1 18.37 20.25 H5.63 A0.75 0.75 0 0 1 4.9 19.35 Z";

export function HomeIcon({ width = 24, height = 24, color, active }: NavIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path d={HOME} stroke={color} fill={active ? color : "none"} {...line} />
    </Svg>
  );
}

export function ForYouIcon({ width = 24, height = 24, color, active }: NavIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      {active ? (
        <Path d={`${FRAME} ${PLAY}`} fill={color} fillRule="evenodd" />
      ) : (
        <>
          <Path d={FRAME} stroke={color} {...line} />
          <Path d={PLAY} fill={color} />
        </>
      )}
    </Svg>
  );
}

export function MyListIcon({ width = 24, height = 24, color, active }: NavIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path d={BOOKMARK} stroke={color} fill={active ? color : "none"} {...line} />
    </Svg>
  );
}

export function RewardsIcon({ width = 24, height = 24, color, active }: NavIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path d={BOW_L} stroke={color} {...line} strokeWidth={1.5} />
      <Path d={BOW_R} stroke={color} {...line} strokeWidth={1.5} />
      {active ? (
        <Path d={GIFT_SOLID} fill={color} />
      ) : (
        <>
          <Rect x="3.75" y="7.75" width="16.5" height="4.25" rx="1.25" stroke={color} {...line} />
          <Path d="M5.25 12 V18.5 A1.5 1.5 0 0 0 6.75 20 H17.25 A1.5 1.5 0 0 0 18.75 18.5 V12" stroke={color} {...line} />
          <Path d="M12 7.75 V20" stroke={color} {...line} />
        </>
      )}
    </Svg>
  );
}

export function ProfileIcon({ width = 24, height = 24, color, active }: NavIconProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Path d={HEAD} stroke={color} fill={active ? color : "none"} {...line} />
      <Path d={SHOULDERS} stroke={color} fill={active ? color : "none"} {...line} />
    </Svg>
  );
}
