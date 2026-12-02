import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../stores/authStore';
import { theme } from '../theme';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  emoji: string;
}

const BRUMA_MENU: MenuItem[] = [
  { id: 'espresso', name: 'Espresso Bruma', description: 'Café intenso, corto y aromático.', price: '$5.500', category: 'Café caliente', emoji: '☕' },
  { id: 'americano', name: 'Americano', description: 'Espresso doble con agua caliente.', price: '$6.000', category: 'Café caliente', emoji: '🫖' },
  { id: 'latte', name: 'Latte de la casa', description: 'Espresso suave con leche cremosa.', price: '$8.500', category: 'Especialidad', emoji: '🥛' },
  { id: 'capuccino', name: 'Capuccino', description: 'Espresso, leche vaporizada y espuma.', price: '$8.000', category: 'Especialidad', emoji: '☕' },
  { id: 'cold-brew', name: 'Cold Brew', description: 'Extracción en frío, fresca y dulce.', price: '$9.000', category: 'Bebida fría', emoji: '🧊' },
  { id: 'chocolate', name: 'Chocolate artesanal', description: 'Chocolate caliente con notas de cacao.', price: '$7.500', category: 'Sin café', emoji: '🍫' },
  { id: 'croissant', name: 'Croissant de mantequilla', description: 'Hojaldre dorado, horneado del día.', price: '$6.500', category: 'Panadería', emoji: '🥐' },
  { id: 'brownie', name: 'Brownie de chocolate', description: 'Textura húmeda con trozos de chocolate.', price: '$7.000', category: 'Repostería', emoji: '🍰' },
];

export function HomeScreen(): React.JSX.Element {
  const user = useAuthStore((state) => state.user);
  const { data: menu = [] } = useQuery({
    queryKey: ['bruma-menu'],
    queryFn: async () => BRUMA_MENU,
    staleTime: Infinity,
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>BRUMA CAFÉ · MENÚ</Text>
        <Text style={styles.greeting}>Hola, {user?.firstName ?? user?.username ?? 'amigo'} ☕</Text>
        <Text style={styles.subtitle}>Un buen café siempre encuentra su momento.</Text>
      </View>
      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.emojiBox}><Text style={styles.emoji}>{item.emoji}</Text></View>
            <View style={styles.itemContent}>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.itemTitle}>{item.name}</Text>
              <Text style={styles.itemDescription}>{item.description}</Text>
            </View>
            <Text style={styles.price}>{item.price}</Text>
          </View>
        )}
        ListHeaderComponent={<Text style={styles.sectionTitle}>Favoritos de la casa</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingHorizontal: theme.spacing.md, paddingTop: theme.spacing.lg, paddingBottom: theme.spacing.md, gap: theme.spacing.xs },
  eyebrow: { color: theme.colors.brand, fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  greeting: { color: theme.colors.text, fontSize: theme.fontSize.xl, fontWeight: '800' },
  subtitle: { color: theme.colors.textSecondary, fontSize: theme.fontSize.sm },
  list: { paddingHorizontal: theme.spacing.md, paddingBottom: theme.spacing.xl, gap: theme.spacing.sm },
  sectionTitle: { color: theme.colors.text, fontSize: theme.fontSize.lg, fontWeight: '800', marginBottom: theme.spacing.xs },
  card: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, padding: theme.spacing.md, backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg, borderWidth: 1, borderColor: theme.colors.border },
  emojiBox: { width: 48, height: 48, borderRadius: theme.radius.md, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.surfaceHover },
  emoji: { fontSize: 25 },
  itemContent: { flex: 1, gap: 2 },
  category: { color: theme.colors.brand, fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1 },
  itemTitle: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: '700' },
  itemDescription: { color: theme.colors.textSecondary, fontSize: theme.fontSize.xs },
  price: { color: theme.colors.price, fontWeight: '800', fontSize: theme.fontSize.sm },
});
