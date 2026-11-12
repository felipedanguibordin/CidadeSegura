/** Pin colorido do mapa (gota com "!"), na cor do status do reporte. */
import { StyleSheet, Text, View } from 'react-native';

import { STATUS_INFO } from '@/constants/problemTypes';
import type { ReportStatus } from '@/types';

interface StatusPinProps {
  status: ReportStatus;
  size?: number;
  selected?: boolean;
}

export function StatusPin({ status, size = 30, selected = false }: StatusPinProps) {
  const s = selected ? size * 1.25 : size;
  const color = STATUS_INFO[status].color;
  return (
    <View style={{ width: s, height: s * 1.3, alignItems: 'center' }}>
      <View
        style={[
          styles.drop,
          {
            width: s,
            height: s,
            backgroundColor: color,
            borderTopLeftRadius: s / 2,
            borderTopRightRadius: s / 2,
            borderBottomLeftRadius: s / 2,
          },
        ]}
      >
        <Text style={[styles.mark, { fontSize: s * 0.55, lineHeight: s * 0.7 }]}>!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  drop: {
    transform: [{ rotate: '45deg' }],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  mark: { color: '#FFFFFF', fontWeight: '900', transform: [{ rotate: '-45deg' }] },
});
