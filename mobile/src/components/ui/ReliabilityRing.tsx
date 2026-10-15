import Svg, { Circle, Text as SvgText } from "react-native-svg";
import { useTheme, type TokenName } from "../../theme/colors";
import { fonts } from "../../theme/fonts";

const R = 26;
const CIRC = 2 * Math.PI * R;

export function ReliabilityRing({ score, size = 68, track = "sunk" }: { score: number; size?: number; track?: TokenName }) {
  const { c } = useTheme();
  const s = Math.max(0, Math.min(100, Math.round(score)));
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" accessibilityRole="image" accessibilityLabel={`Reliability score ${s} out of 100`}>
      <Circle cx={32} cy={32} r={R} fill="none" stroke={c[track]} strokeWidth={7} />
      <Circle
        cx={32}
        cy={32}
        r={R}
        fill="none"
        stroke={c.ok}
        strokeWidth={7}
        strokeLinecap="round"
        strokeDasharray={`${(s / 100) * CIRC} ${CIRC}`}
        transform="rotate(-90 32 32)"
      />
      <SvgText x={32} y={38} textAnchor="middle" fill={c.ink} fontFamily={fonts.display700} fontSize={18}>
        {String(s)}
      </SvgText>
    </Svg>
  );
}
