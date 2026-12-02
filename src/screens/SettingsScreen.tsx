
import { useState } from 'react';

import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { usePreferences } from '../hooks/usePreferences';

import {
  saveKitchenCode,
  getKitchenCode,
  deleteKitchenCode,
} from '../services/securityService';

import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

export default function SettingsScreen() {
  const {
    sortOrder,
    setSortOrder,
    compactMode,
    setCompactMode,
  } = usePreferences();

  const [kitchenCode, setKitchenCode] = useState('');
  const [hasKitchenCode, setHasKitchenCode] = useState(false);

  async function handleSaveCode() {
    const code = kitchenCode.trim();

    if (code.length < 4) {
      Alert.alert(
        'Código inválido',
        'El código debe tener al menos 4 caracteres.',
      );
      return;
    }

    try {
      await saveKitchenCode(code);
      setKitchenCode('');
      setHasKitchenCode(true);

      Alert.alert(
        'Seguridad',
        'El código se guardó de forma segura.',
      );
    } catch {
      Alert.alert(
        'Error',
        'No fue posible guardar el código.',
      );
    }
  }

  async function handleCheckCode() {
    try {
      const code = await getKitchenCode();
      const exists = code !== null;

      setHasKitchenCode(exists);

      Alert.alert(
        'Seguridad',
        exists
          ? 'Existe un código guardado. No se muestra por seguridad.'
          : 'No hay ningún código guardado.',
      );
    } catch {
      Alert.alert(
        'Error',
        'No fue posible consultar el almacenamiento seguro.',
      );
    }
  }

  async function handleDeleteCode() {
    try {
      await deleteKitchenCode();
      setKitchenCode('');
      setHasKitchenCode(false);

      Alert.alert(
        'Seguridad',
        'El código se eliminó correctamente.',
      );
    } catch {
      Alert.alert(
        'Error',
        'No fue posible eliminar el código.',
      );
    }
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.title}>Ajustes</Text>

      <Text style={styles.subtitle}>
        Personaliza tu experiencia en Bruma Café.
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Preferencias del menú
        </Text>

        <Text style={styles.label}>
          Orden de los productos
        </Text>

        <View style={styles.options}>
          <TouchableOpacity
            style={[
              styles.option,
              sortOrder === 'asc' && styles.selectedOption,
            ]}
            onPress={() => setSortOrder('asc')}
          >
            <Text style={styles.optionText}>A - Z</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.option,
              sortOrder === 'desc' && styles.selectedOption,
            ]}
            onPress={() => setSortOrder('desc')}
          >
            <Text style={styles.optionText}>Z - A</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.switchRow}>
          <View style={styles.switchContent}>
            <Text style={styles.label}>Modo compacto</Text>

            <Text style={styles.description}>
              Oculta la descripción de los productos.
            </Text>
          </View>

          <Switch
            value={compactMode}
            onValueChange={setCompactMode}
            trackColor={{
              false: COLORS.placeholder,
              true: COLORS.primary,
            }}
            thumbColor={COLORS.surface}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Seguridad
        </Text>

        <Text style={styles.label}>
          Código de acceso de cocina
        </Text>

        <TextInput
          style={styles.input}
          value={kitchenCode}
          onChangeText={setKitchenCode}
          placeholder="Introduce un código"
          placeholderTextColor={COLORS.placeholder}
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSaveCode}
        >
          <Text style={styles.buttonText}>
            Guardar código seguro
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={handleCheckCode}
        >
          <Text style={styles.buttonText}>
            Comprobar código guardado
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDeleteCode}
        >
          <Text style={styles.buttonText}>
            Eliminar código
          </Text>
        </TouchableOpacity>

        <Text style={styles.description}>
          {hasKitchenCode
            ? 'Hay un código protegido guardado.'
            : 'No se ha confirmado un código guardado.'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  title: {
    color: COLORS.textOnDark,
    fontSize: TYPOGRAPHY.fontSizeXXL,
    fontWeight: TYPOGRAPHY.fontWeightBold,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    color: COLORS.border,
    fontSize: TYPOGRAPHY.fontSizeMD,
    marginBottom: SPACING.lg,
  },
  section: {
    backgroundColor: COLORS.surfaceAlt,
    padding: SPACING.md,
    borderRadius: 16,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.textOnDark,
    fontSize: TYPOGRAPHY.fontSizeLG,
    fontWeight: TYPOGRAPHY.fontWeightBold,
    marginBottom: SPACING.md,
  },
  label: {
    color: COLORS.textOnDark,
    fontSize: TYPOGRAPHY.fontSizeMD,
    fontWeight: TYPOGRAPHY.fontWeightSemiBold,
    marginBottom: SPACING.sm,
  },
  description: {
    color: COLORS.border,
    fontSize: TYPOGRAPHY.fontSizeSM,
    marginTop: SPACING.xs,
  },
  options: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  option: {
    flex: 1,
    padding: SPACING.md,
    borderRadius: 10,
    backgroundColor: COLORS.background,
    alignItems: 'center',
  },
  selectedOption: {
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  optionText: {
    color: COLORS.textOnDark,
    fontWeight: TYPOGRAPHY.fontWeightBold,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchContent: {
    flex: 1,
    paddingRight: SPACING.sm,
  },
  input: {
    backgroundColor: COLORS.background,
    color: COLORS.textOnDark,
    padding: SPACING.md,
    borderRadius: 10,
    marginBottom: SPACING.sm,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  secondaryButton: {
    backgroundColor: COLORS.primaryDark,
    padding: SPACING.md,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  deleteButton: {
    backgroundColor: COLORS.error,
    padding: SPACING.md,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.textOnDark,
    fontWeight: TYPOGRAPHY.fontWeightBold,
  },
});
