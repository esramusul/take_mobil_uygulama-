import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

const quickActions = [
  {
    icon: 'play-circle',
    title: 'VİDEOLAR',
    subtitle: 'Eğitim videoları',
    route: '/(tabs)/videolar',
    color: 'rgba(255,255,255,0.2)',
  },
  {
    icon: 'help-circle',
    title: 'S.S.S',
    subtitle: 'Sık sorulan sorular',
    route: '/(tabs)/sss',
    color: 'rgba(255,255,255,0.2)',
  },
  {
    icon: 'call',
    title: 'İLETİŞİM',
    subtitle: 'Uzmanınıza ulaşın',
    route: '/(tabs)/iletisim',
    color: 'rgba(255,255,255,0.2)',
  },
];

const infoCards = [
  {
    icon: 'water',
    title: 'Günlük Sıvı Takibi',
    description: 'Önerilen günlük sıvı alımınızı takip edin.',
    color: '#1aa3e8',
  },
  {
    icon: 'medical',
    title: 'TAK Nedir?',
    description: 'Temiz Aralıklı Kateterizasyon hakkında bilgi alın.',
    color: '#0d9ee0',
  },
  {
    icon: 'calendar',
    title: 'Randevu Takibi',
    description: 'Doktor randevularınızı düzenleyin.',
    color: '#0a87c8',
  },
];

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={['#0a87c8', '#0d9ee0', '#0870a8']}
      style={styles.container}
    >
      {/* Decorative background */}
      <View style={styles.bgCircle1} />
      <View style={styles.bgCircle2} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <View style={styles.logoIcon}>
            <Text style={styles.logoPlus}>+</Text>
          </View>
          <Text style={styles.logoText}>TAK</Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>NN</Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Banner */}
        <View style={styles.welcomeBanner}>
          <View style={styles.welcomeIconContainer}>
            <Ionicons name="heart" size={28} color="#fff" />
          </View>
          <View style={styles.welcomeText}>
            <Text style={styles.welcomeTitle}>Hoş Geldiniz!</Text>
            <Text style={styles.welcomeSub}>TAK Hasta Takip Uygulaması</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>HIZLI ERİŞİM</Text>
        <View style={styles.actionsGrid}>
          {quickActions.map((action, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.actionCard}
              onPress={() => router.push(action.route)}
              activeOpacity={0.75}
            >
              <View style={[styles.actionIconBg, { backgroundColor: action.color }]}>
                <Ionicons name={action.icon} size={28} color="#fff" />
              </View>
              <Text style={styles.actionTitle}>{action.title}</Text>
              <Text style={styles.actionSub}>{action.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Info Cards */}
        <Text style={styles.sectionTitle}>BİLGİLENDİRME</Text>
        {infoCards.map((card, idx) => (
          <TouchableOpacity key={idx} style={styles.infoCard} activeOpacity={0.8}>
            <View style={[styles.infoIconBg, { backgroundColor: card.color }]}>
              <Ionicons name={card.icon} size={22} color="#fff" />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>{card.title}</Text>
              <Text style={styles.infoDesc}>{card.description}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="rgba(255,255,255,0.6)" />
          </TouchableOpacity>
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgCircle1: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  bgCircle2: {
    position: 'absolute',
    bottom: 100,
    left: -80,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 58 : 36,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.15)',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  logoPlus: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
  },
  logoText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  avatarText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  welcomeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  welcomeIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  welcomeText: {
    flex: 1,
  },
  welcomeTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  welcomeSub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
    marginTop: 2,
  },
  sectionTitle: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 12,
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  actionCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  actionIconBg: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  actionTitle: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  actionSub: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 2,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  infoIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    opacity: 0.9,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  infoDesc: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 11,
    marginTop: 2,
    lineHeight: 16,
  },
});
