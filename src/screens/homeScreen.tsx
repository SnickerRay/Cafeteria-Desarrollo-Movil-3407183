
import { useCallback, useMemo, useState } from 'react';

import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import ItemCard from '../components/itemCard';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';
import type { Producto } from '../types';

import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../navigation/types';

import { useSavedStore } from '../Store/savedStore';
import { usePreferences } from '../hooks/usePreferences';
import { useItems } from '../hooks/useItems';

export default function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList, 'HomeList'>>();

  const [busqueda, setBusqueda] = useState('');

  const savedIds = useSavedStore((state) => state.savedIds);
  const addItem = useSavedStore((state) => state.addItem);
  const removeItem = useSavedStore((state) => state.removeItem);

  const { sortOrder, compactMode } = usePreferences();

  const {
    data: productos = [],
    isLoading,
    isError,
    isRefetching,
    refetch,
  } = useItems();

  const productosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLocaleLowerCase();

    const filtered = productos.filter((producto) => {
      return (
        producto.nombre.toLocaleLowerCase().includes(termino) ||
        producto.descripcion.toLocaleLowerCase().includes(termino) ||
        producto.categoria.toLocaleLowerCase().includes(termino)
      );
    });

    return filtered.sort((a, b) => {
      const comparison = a.nombre.localeCompare(b.nombre);

      return sortOrder === 'asc'
        ? comparison
        : -comparison;
    });
  }, [productos, busqueda, sortOrder]);

  const renderItem = useCallback(
    ({ item }: { item: Producto }) => {
      const isSaved = savedIds.includes(item.id);

      return (
        <View style={styles.productContainer}>
          <ItemCard
            producto={item}
            compactMode={compactMode}
            onPress={(producto) =>
              navigation.navigate('HomeDetail', {
                id: producto.id.toString(),
                name: producto.nombre,
              })
            }
          />

          <Pressable
            style={({ pressed }) => [
              styles.saveButton,
              isSaved && styles.savedButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() =>
              isSaved
                ? removeItem(item.id)
                : addItem(item.id)
            }
          >
            <Text style={styles.saveButtonText}>
              {isSaved ? 'Quitar de guardados' : 'Guardar'}
            </Text>
          </Pressable>
        </View>
      );
    },
    [
      navigation,
      savedIds,
      addItem,
      removeItem,
      compactMode,
    ],
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>☕</Text>

      <Text style={styles.emptyTitle}>
        No encontramos esa bebida
      </Text>

      <Text style={styles.emptyText}>
        Prueba con otro nombre o categoría y descubre algo nuevo.
      </Text>
    </View>
  );

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
        />

        <Text style={styles.loadingText}>
          Cargando nuestro menú...
        </Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyTitle}>
          No pudimos cargar el menú.
        </Text>

        <Pressable
          style={styles.saveButton}
          onPress={() => refetch()}
        >
          <Text style={styles.saveButtonText}>
            Intentar nuevamente
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <FlatList
        data={productosFiltrados}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
        refreshControl={
            <RefreshControl
              refreshing={Boolean(isRefetching)}
              onRefresh={() => {
                void refetch();
              }}
              colors={[COLORS.primary]}
              tintColor={COLORS.primary}
            />
}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.brand}>BRUMA CAFÉ</Text>

            <Text style={styles.welcome}>
              Encuentra tu próximo café favorito.
            </Text>

            <Text style={styles.subtitle}>
              Una pausa, un aroma, un momento para ti.
            </Text>

            <Text style={styles.sectionTitle}>
              Nuestro menú
            </Text>

            <TextInput
              style={styles.searchInput}
              placeholder="Buscar por nombre o categoría..."
              placeholderTextColor={COLORS.placeholder}
              value={busqueda}
              onChangeText={setBusqueda}
              autoCapitalize="none"
              returnKeyType="search"
              accessibilityLabel="Buscar productos del menú"
            />

            <Text style={styles.resultCount}>
              {productosFiltrados.length === 1
                ? '1 bebida encontrada'
                : `${productosFiltrados.length} bebidas encontradas`}
            </Text>
          </View>
        }
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xxl,
    flexGrow: 1,
  },
  header: {
    marginBottom: SPACING.lg,
  },
  brand: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.fontSizeSM,
    fontWeight: TYPOGRAPHY.fontWeightBold,
    letterSpacing: 3,
    marginBottom: SPACING.md,
  },
  welcome: {
    color: COLORS.textOnDark,
    fontSize: TYPOGRAPHY.fontSizeXXL,
    fontWeight: TYPOGRAPHY.fontWeightBold,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    color: COLORS.border,
    fontSize: TYPOGRAPHY.fontSizeMD,
    lineHeight: 22,
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    color: COLORS.textOnDark,
    fontSize: TYPOGRAPHY.fontSizeXL,
    fontWeight: TYPOGRAPHY.fontWeightSemiBold,
    marginBottom: SPACING.md,
  },
  searchInput: {
    backgroundColor: COLORS.surface,
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    fontSize: TYPOGRAPHY.fontSizeMD,
  },
  resultCount: {
    color: COLORS.border,
    fontSize: TYPOGRAPHY.fontSizeSM,
    marginTop: SPACING.sm,
  },
  separator: {
    height: SPACING.md,
  },
  productContainer: {
    flex: 1,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  savedButton: {
    backgroundColor: COLORS.surfaceAlt,
  },
  saveButtonText: {
    color: COLORS.textOnDark,
    fontSize: TYPOGRAPHY.fontSizeSM,
    fontWeight: TYPOGRAPHY.fontWeightBold,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xxl,
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    color: COLORS.textOnDark,
    fontSize: TYPOGRAPHY.fontSizeLG,
    fontWeight: TYPOGRAPHY.fontWeightBold,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  emptyText: {
    color: COLORS.border,
    fontSize: TYPOGRAPHY.fontSizeMD,
    textAlign: 'center',
    lineHeight: 22,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  loadingText: {
    color: COLORS.textOnDark,
    marginTop: SPACING.md,
  },
});
