/**
 * Novo Reporte em 3 etapas: Tipo → Detalhes → Confirmação.
 * O rascunho fica em estado local; só vai para o "backend" no envio.
 */
import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Card, Input, ProblemTypeTile, ScreenHeader, StepIndicator } from '@/components';
import { DEFAULT_REGION } from '@/constants/config';
import { PROBLEM_TYPES, getProblemType, problemTypeLabel } from '@/constants/problemTypes';
import { colors, font, radius } from '@/constants/theme';
import { addressFromCoords, useUserLocation } from '@/hooks/useUserLocation';
import { useAuthStore } from '@/store/authStore';
import { useReportStore } from '@/store/reportStore';
import type { Coordinates, ProblemType, Report } from '@/types';
import { confirmDialog, showMessage } from '@/utils/dialog';

const STEPS = ['Tipo', 'Detalhes', 'Confirmação'];

/** Título sugerido ao escolher o tipo (o usuário pode editar). */
const SUGGESTED_TITLE: Record<ProblemType, string> = {
  buraco: 'Buraco na rua',
  iluminacao: 'Iluminação queimada',
  lixo: 'Lixo acumulado',
  vazamento: 'Vazamento de água',
  praca: 'Problema na praça',
  outros: '',
};

interface Draft {
  type: ProblemType | null;
  title: string;
  description: string;
  address: string;
  coordinates: Coordinates | null;
  photoUri: string | null;
}

const EMPTY_DRAFT: Draft = { type: null, title: '', description: '', address: '', coordinates: null, photoUri: null };

/** Sem GPS, posiciona o pin perto do centro padrão (só para o mock). */
function approximateCoords(): Coordinates {
  const jitter = () => (Math.random() - 0.5) * 0.02;
  return { latitude: DEFAULT_REGION.latitude + jitter(), longitude: DEFAULT_REGION.longitude + jitter() };
}

export default function NewReportScreen() {
  const insets = useSafeAreaInsets();
  const userId = useAuthStore((s) => s.user?.id);
  const createReport = useReportStore((s) => s.create);
  const { loading: locating, locate } = useUserLocation();

  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<Partial<Record<'title' | 'description' | 'address', string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState<Report | null>(null);

  const update = (patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch }));

  // ---------- Navegação entre etapas ----------

  function selectType(type: ProblemType) {
    // Só sugere o título se o usuário ainda não digitou um próprio.
    const keepTitle = draft.title && !Object.values(SUGGESTED_TITLE).includes(draft.title);
    update({ type, title: keepTitle ? draft.title : SUGGESTED_TITLE[type] });
  }

  function validateDetails() {
    const next: typeof errors = {};
    if (draft.title.trim().length < 3) next.title = 'Dê um título curto ao problema.';
    if (draft.description.trim().length < 10) next.description = 'Descreva o problema (mín. 10 caracteres).';
    if (draft.address.trim().length < 5) next.address = 'Informe o endereço ou um ponto de referência.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function next() {
    if (step === 1 && !validateDetails()) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  async function back() {
    if (step > 0) return setStep((s) => s - 1);
    const dirty = draft.type !== null || draft.description.length > 0;
    if (dirty && !(await confirmDialog('Descartar reporte?', 'As informações preenchidas serão perdidas.', { confirmText: 'Descartar', destructive: true }))) {
      return;
    }
    router.back();
  }

  // ---------- Localização e foto ----------

  async function fillWithMyLocation() {
    const coords = await locate();
    if (!coords) return;
    const address = await addressFromCoords(coords);
    update({ coordinates: coords, address: address ?? draft.address });
    if (!address) showMessage('Localização registrada', 'Não conseguimos descobrir o endereço. Digite uma referência.');
  }

  async function pickPhoto(source: 'camera' | 'library') {
    const options: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.6, allowsEditing: true, aspect: [4, 3] };
    if (source === 'camera') {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (!perm.granted) return showMessage('Câmera bloqueada', 'Permita o acesso à câmera para tirar a foto.');
    }
    const result =
      source === 'camera' ? await ImagePicker.launchCameraAsync(options) : await ImagePicker.launchImageLibraryAsync(options);
    if (!result.canceled && result.assets[0]) update({ photoUri: result.assets[0].uri });
  }

  // ---------- Envio ----------

  async function submit() {
    if (!userId || !draft.type) return;
    setSubmitting(true);
    try {
      const report = await createReport(userId, {
        type: draft.type,
        title: draft.title.trim(),
        description: draft.description.trim(),
        address: draft.address.trim(),
        coordinates: draft.coordinates ?? approximateCoords(),
        photo: draft.photoUri ? { kind: 'uri', uri: draft.photoUri } : undefined,
      });
      setCreated(report);
    } catch {
      showMessage('Erro ao enviar', 'Não foi possível enviar o reporte. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  }

  // ---------- Tela de sucesso ----------

  if (created) {
    return (
      <View style={[styles.flex, styles.success, { paddingBottom: insets.bottom + 24, paddingTop: insets.top + 24 }]}>
        <View style={styles.successIcon}>
          <Ionicons name="checkmark" size={56} color={colors.white} />
        </View>
        <Text style={styles.successTitle}>Reporte enviado!</Text>
        <Text style={styles.successText}>
          Obrigado por colaborar. Você receberá uma notificação a cada atualização do seu reporte.
        </Text>
        <View style={styles.successActions}>
          <Button title="Acompanhar reporte" arrow onPress={() => router.replace(`/reporte/${created.id}`)} />
          <Button title="Voltar ao início" variant="outline" onPress={() => router.dismissTo('/inicio')} />
        </View>
      </View>
    );
  }

  // ---------- Etapas ----------

  return (
    <View style={styles.flex}>
      <ScreenHeader title="Novo Reporte" onBack={back} />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <StepIndicator steps={STEPS} current={step} />

          {step === 0 && (
            <>
              <Text style={styles.heading}>Selecione o tipo de problema</Text>
              <View style={styles.grid}>
                {[0, 3].map((start) => (
                  <View key={start} style={styles.gridRow}>
                    {PROBLEM_TYPES.slice(start, start + 3).map((t) => (
                      <ProblemTypeTile key={t.id} type={t} selected={draft.type === t.id} onPress={() => selectType(t.id)} />
                    ))}
                  </View>
                ))}
              </View>
            </>
          )}

          {step === 1 && (
            <>
              <Text style={styles.heading}>Conte o que está acontecendo</Text>
              <View style={styles.form}>
                <Input label="Título" placeholder="Ex.: Buraco na rua" value={draft.title} onChangeText={(title) => update({ title })} error={errors.title} maxLength={60} />
                <Input
                  label="Descrição"
                  placeholder="Descreva o problema e há quanto tempo ele existe"
                  value={draft.description}
                  onChangeText={(description) => update({ description })}
                  error={errors.description}
                  multiline
                  maxLength={400}
                />
                <Input
                  label="Endereço / referência"
                  icon="location-outline"
                  placeholder="Ex.: Rua das Flores, 123"
                  value={draft.address}
                  onChangeText={(address) => update({ address })}
                  error={errors.address}
                />
                <Pressable onPress={fillWithMyLocation} style={styles.inlineAction} disabled={locating} accessibilityRole="button">
                  {locating ? <ActivityIndicator size="small" color={colors.primary} /> : <Ionicons name="navigate" size={16} color={colors.primary} />}
                  <Text style={styles.inlineActionText}>
                    {draft.coordinates ? 'Localização registrada ✓' : 'Usar minha localização atual'}
                  </Text>
                </Pressable>

                <Text style={styles.label}>Foto (opcional)</Text>
                {draft.photoUri ? (
                  <View>
                    <Image source={{ uri: draft.photoUri }} style={styles.photo} />
                    <Pressable style={styles.removePhoto} onPress={() => update({ photoUri: null })} accessibilityLabel="Remover foto">
                      <Ionicons name="close" size={18} color={colors.white} />
                    </Pressable>
                  </View>
                ) : (
                  <View style={styles.photoRow}>
                    {Platform.OS !== 'web' && (
                      <Pressable style={styles.photoButton} onPress={() => pickPhoto('camera')} accessibilityRole="button">
                        <Ionicons name="camera-outline" size={26} color={colors.primary} />
                        <Text style={styles.photoButtonText}>Tirar foto</Text>
                      </Pressable>
                    )}
                    <Pressable style={styles.photoButton} onPress={() => pickPhoto('library')} accessibilityRole="button">
                      <Ionicons name="images-outline" size={26} color={colors.primary} />
                      <Text style={styles.photoButtonText}>Galeria</Text>
                    </Pressable>
                  </View>
                )}
              </View>
            </>
          )}

          {step === 2 && draft.type && (
            <>
              <Text style={styles.heading}>Confira antes de enviar</Text>
              <Card style={styles.summary}>
                {draft.photoUri && <Image source={{ uri: draft.photoUri }} style={styles.summaryPhoto} />}
                <View style={styles.summaryBody}>
                  <View style={styles.typeChip}>
                    <MaterialCommunityIcons name={getProblemType(draft.type).icon} size={16} color={colors.primary} />
                    <Text style={styles.typeChipText}>{problemTypeLabel(draft.type)}</Text>
                  </View>
                  <Text style={styles.summaryTitle}>{draft.title}</Text>
                  <Text style={styles.summaryText}>{draft.description}</Text>
                  <View style={styles.summaryAddress}>
                    <Ionicons name="location" size={16} color={colors.textSecondary} />
                    <Text style={styles.summaryText}>{draft.address}</Text>
                  </View>
                </View>
              </Card>
              <View style={styles.notice}>
                <Ionicons name="shield-checkmark" size={20} color={colors.primary} />
                <Text style={styles.noticeText}>
                  Seu reporte será encaminhado ao órgão responsável. Em caso de emergência, ligue 190 (Polícia) ou 193 (Bombeiros).
                </Text>
              </View>
            </>
          )}
        </ScrollView>

        <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          {step < 2 ? (
            <Button title="Próximo" arrow size="lg" onPress={next} disabled={step === 0 && !draft.type} />
          ) : (
            <Button title="Enviar reporte" size="lg" onPress={submit} loading={submitting} />
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.white },
  scroll: { padding: 16, paddingTop: 20, gap: 4 },
  heading: { fontSize: font.size.xl - 1, fontWeight: font.weight.bold, color: colors.text, marginTop: 28, marginBottom: 16 },
  grid: { gap: 12 },
  gridRow: { flexDirection: 'row', gap: 12 },
  form: { gap: 14 },
  label: { fontSize: font.size.sm, fontWeight: font.weight.semibold, color: colors.text, marginTop: 4 },
  inlineAction: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: -4 },
  inlineActionText: { color: colors.primary, fontWeight: font.weight.semibold, fontSize: font.size.sm },
  photoRow: { flexDirection: 'row', gap: 12 },
  photoButton: {
    flex: 1,
    height: 90,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  photoButtonText: { color: colors.primary, fontWeight: font.weight.semibold, fontSize: font.size.sm },
  photo: { width: '100%', height: 190, borderRadius: radius.md },
  removePhoto: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summary: { overflow: 'hidden' },
  summaryPhoto: { width: '100%', height: 170 },
  summaryBody: { padding: 16, gap: 8 },
  typeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  typeChipText: { color: colors.primary, fontSize: font.size.xs, fontWeight: font.weight.bold },
  summaryTitle: { fontSize: font.size.lg, fontWeight: font.weight.bold, color: colors.text },
  summaryText: { flex: 1, fontSize: font.size.sm, color: colors.textSecondary, lineHeight: 20 },
  summaryAddress: { flexDirection: 'row', gap: 6, alignItems: 'flex-start' },
  notice: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
    padding: 12,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  noticeText: { flex: 1, fontSize: font.size.xs + 1, color: colors.textSecondary, lineHeight: 18 },
  footer: { paddingHorizontal: 16, paddingTop: 12, backgroundColor: colors.white },
  success: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 },
  successIcon: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: { marginTop: 24, fontSize: font.size.xxl, fontWeight: font.weight.bold, color: colors.text },
  successText: { marginTop: 10, fontSize: font.size.md, color: colors.textSecondary, textAlign: 'center', lineHeight: 22 },
  successActions: { alignSelf: 'stretch', gap: 12, marginTop: 36 },
});
