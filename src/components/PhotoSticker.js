import { Image, StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Line, Rect } from 'react-native-svg';

import { colors } from '../theme';

export default function PhotoSticker({ uri, style }) {
  return (
    <View style={[styles.frame, style]} accessibilityLabel={uri ? 'Sua última foto' : 'Ilustração de um limão'}>
      {uri ? <Image source={{ uri }} style={styles.photo} /> : <LemonIllustration />}
    </View>
  );
}

function LemonIllustration() {
  const segments = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <Svg width={56} height={50} viewBox="0 0 56 50">
      <Rect x={0} y={0} width={56} height={50} rx={4} fill={colors.sticker} />
      {/* folha */}
      <Ellipse cx={42} cy={11} rx={4} ry={9} fill={colors.green} transform="rotate(50 42 11)" />
      <Line x1={36} y1={15} x2={47} y2={7} stroke="#4A6636" strokeWidth={1} />
      {/* meio limão */}
      <Circle cx={26} cy={28} r={17} fill="#F7D94C" stroke="#E2B523" strokeWidth={2.5} />
      <Circle cx={26} cy={28} r={13} fill="#FBE98A" />
      <G stroke="#F0CB3C" strokeWidth={1.6} strokeLinecap="round">
        {segments.map((angle) => {
          const rad = (angle * Math.PI) / 180;
          return <Line key={angle} x1={26} y1={28} x2={26 + 12 * Math.cos(rad)} y2={28 + 12 * Math.sin(rad)} />;
        })}
      </G>
      <Circle cx={26} cy={28} r={2} fill="#F0CB3C" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: 64,
    height: 68,
    padding: 4,
    paddingBottom: 14,
    backgroundColor: colors.white,
    borderRadius: 6,
    transform: [{ rotate: '10deg' }],
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  photo: {
    width: 56,
    height: 50,
    borderRadius: 4,
    backgroundColor: colors.placeholder,
  },
});
