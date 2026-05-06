import { useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function HomeScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('1');

  const brandOrange = useThemeColor({}, 'brandOrange');
  const cardBg = useThemeColor({}, 'cardBackground');
  const borderColor = useThemeColor({}, 'border');
  const textMuted = useThemeColor({}, 'icon');

  const categories = [
    { id: '1', name: 'Comida', icon: 'fast-food' },
    { id: '2', name: 'Mercado', icon: 'cart' },
    { id: '3', name: 'Farmacia', icon: 'medical' },
    { id: '4', name: 'Ropa', icon: 'shirt' },
  ];

  const businesses = [
    {
      id: '1',
      name: 'Asadero El Paisa',
      sub: '15–25 min • desde $8.000',
      icon: '🍗',
      status: 'Abierto',
    },
    {
      id: '2',
      name: 'Supermercado Árabe',
      sub: '20–35 min • domicilio gratis',
      icon: '🛍️',
      status: 'Abierto',
    },
  ];

  const handleBusinessPress = (name: string) => {
    // Aquí podrías navegar a una pantalla de detalles: router.push(`/business/${id}`)
    Alert.alert('Próximamente', `Estamos preparando el menú de ${name}`);
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <ThemedView style={[styles.header, { backgroundColor: brandOrange }]}>
        <View>
          <ThemedText style={styles.logoText}>DomiMaiko</ThemedText>
          <View style={styles.locationContainer}>
            <Ionicons name="location" size={12} color="rgba(255,255,255,0.8)" />
            <ThemedText style={styles.locationText}>Maicao, La Guajira</ThemedText>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.profileBtn}
          onPress={() => router.push('/modal')} // Abre el modal como ejemplo de perfil
        >
          <Ionicons name="person-circle" size={32} color="white" />
        </TouchableOpacity>
      </ThemedView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Map Preview Placeholder */}
        <TouchableOpacity 
          style={styles.mapArea}
          activeOpacity={0.9}
          onPress={() => Alert.alert('Mapa', 'Cargando seguimiento en tiempo real...')}
        >
          <View style={[styles.road, styles.roadH]} />
          <View style={[styles.road, styles.roadV]} />
          <View style={[styles.dot, { top: '30%', left: '40%' }]} />
          <View style={[styles.dot, { top: '55%', left: '65%' }]} />
          <View style={[styles.dot, { top: '20%', left: '70%' }]} />
          <ThemedText style={styles.mapHint}>Rastrea tu pedido en tiempo real</ThemedText>
        </TouchableOpacity>

        {/* Categories */}
        <ThemedView style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Categorías</ThemedText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catRow}>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <TouchableOpacity 
                  key={cat.id} 
                  style={[
                    styles.catChip, 
                    { backgroundColor: isSelected ? brandOrange : cardBg, borderColor }
                  ]}
                  onPress={() => setSelectedCategory(cat.id)}
                >
                  <Ionicons 
                    name={cat.icon as any} 
                    size={20} 
                    color={isSelected ? 'white' : brandOrange} 
                  />
                  <ThemedText style={[styles.catText, { color: isSelected ? 'white' : undefined }]}>
                    {cat.name}
                  </ThemedText>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </ThemedView>

        {/* Businesses */}
        <ThemedView style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Negocios populares</ThemedText>
          {businesses.map((biz) => (
            <TouchableOpacity 
              key={biz.id} 
              style={[styles.bizCard, { backgroundColor: cardBg, borderColor }]}
              onPress={() => handleBusinessPress(biz.name)}
            >
              <View style={[styles.bizIcon, { backgroundColor: brandOrange }]}>
                <ThemedText style={{ fontSize: 18 }}>{biz.icon}</ThemedText>
              </View>
              <View style={styles.bizInfo}>
                <ThemedText style={styles.bizName}>{biz.name}</ThemedText>
                <ThemedText style={[styles.bizSub, { color: textMuted }]}>{biz.sub}</ThemedText>
              </View>
              <View style={styles.bizBadge}>
                <ThemedText style={styles.bizBadgeText}>{biz.status}</ThemedText>
              </View>
            </TouchableOpacity>
          ))}
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  logoText: {
    fontSize: 26,
    fontWeight: '800',
    color: 'white',
    letterSpacing: -0.5,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  locationText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginLeft: 4,
    fontWeight: '600',
  },
  profileBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  mapArea: {
    height: 180,
    margin: 20,
    borderRadius: 28,
    backgroundColor: '#d4e9c0',
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  road: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  roadH: {
    width: '100%',
    height: 6,
    top: '45%',
  },
  roadV: {
    width: 6,
    height: '100%',
    left: '55%',
  },
  dot: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#E8521A',
    borderWidth: 3,
    borderColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  mapHint: {
    fontSize: 12,
    fontWeight: '800',
    color: '#2D6A4F',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 100,
    overflow: 'hidden',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
    backgroundColor: 'transparent',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  catRow: {
    flexDirection: 'row',
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  catText: {
    marginLeft: 10,
    fontWeight: '700',
    fontSize: 14,
  },
  bizCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 24,
    marginBottom: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  bizIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bizInfo: {
    flex: 1,
    marginLeft: 16,
  },
  bizName: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  bizSub: {
    fontSize: 13,
    marginTop: 4,
    fontWeight: '500',
  },
  bizBadge: {
    backgroundColor: 'rgba(45, 106, 79, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  bizBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#2D6A4F',
  },
});
