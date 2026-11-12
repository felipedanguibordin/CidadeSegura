/** Tela de abertura (Splash / Onboarding): cidade à noite + logo + "Começar". */
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Logo, Skyline } from '@/components';
import { images } from '@/constants/images';
import { colors, font } from '@/constants/theme';

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ImageBackground source={images.cityNight} style={styles.bg} imageStyle={styles.bgImage} resizeMode="cover">
      <StatusBar style="light" />
      {/* Escurece a foto para o texto ficar legível */}
      <LinearGradient
        colors={['rgba(11,26,58,0.55)', 'rgba(11,26,58,0.35)', 'rgba(11,26,58,0.9)']}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={[styles.content, { paddingTop: insets.top + 40 }]}>
        <Logo size={104} variant="light" />
        <Text style={styles.slogan}>Reporte problemas urbanos{'\n'}de forma rápida e fácil!</Text>
        <Button title="Começar" arrow size="lg" onPress={() => router.push('/login')} style={styles.button} />
      </View>

      <View style={[styles.skyline, { paddingBottom: insets.bottom }]}>
        <Skyline />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: colors.navyDeep },
  // Tamanho explícito: necessário para o "cover" funcionar também na web.
  bgImage: { width: '100%', height: '100%' },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  slogan: {
    marginTop: 20,
    color: colors.white,
    fontSize: font.size.lg,
    textAlign: 'center',
    lineHeight: 25,
    fontWeight: font.weight.medium,
  },
  button: { marginTop: 40, alignSelf: 'stretch', maxWidth: 300, width: '100%', marginHorizontal: 'auto' },
  skyline: { alignItems: 'center', overflow: 'hidden' },
});
