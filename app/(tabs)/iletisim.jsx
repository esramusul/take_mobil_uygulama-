import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Linking,
  Image,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const uzman = {
  unvan: 'Uzm. Hem.',
  ad: 'Nilgün ARAS',
  telefon: '+90 (505) *** ** **',
  email: '***5@gmail.com',
  aciklama:
    'Lütfen acil durumlarda arayın. Sorularınıza "Uzmana Sor" kısmından daha etkin cevaplar alabilirsiniz.',
};

export default function IletisimScreen() {
  const handleAra = () => {
    Alert.alert(
      'Uzman Ara',
      `${uzman.ad} adlı uzmanı aramak istiyor musunuz?`,
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Ara',
          onPress: () => Linking.openURL('tel:+905050000000'),
        },
      ]
    );
  };

  const handleEmail = () => {
    Linking.openURL('mailto:iletisim@takapp.com');
  };

  const handleUzmanaSor = () => {
    router.push('/(tabs)/sss');
  };

  return (
    <LinearGradient
      colors={['#0a87c8', '#0d9ee0', '#0870a8']}
      style={styles.container}
    >
      <View style={styles.bgCircle} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <View style={styles.logoIcon}>
            <Text style={styles.logoPlus}>+</Text>
          </View>
          <Text style={styles.logoText}>TAK</Text>
        </View>
        <View style={styles.headerCenter}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={18} color="#fff" />
            <Text style={styles.backText}>ANA SAYFA</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.pageTitle}>İLETİŞİM</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Expert Card */}
        <View style={styles.expertCard}>
          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={44} color="rgba(255,255,255,0.9)" />
            </View>
            <View style={styles.onlineBadge} />
          </View>

          {/* Name */}
          <View style={styles.nameSection}>
            <Text style={styles.unvan}>{uzman.unvan}</Text>
            <Text style={styles.expertName}>{uzman.ad}</Text>
          </View>

          {/* Contact Buttons */}
          <TouchableOpacity style={styles.contactRow} onPress={handleAra} activeOpacity={0.75}>
            <View style={styles.contactIconBg}>
              <Ionicons name="call" size={18} color="#fff" />
            </View>
            <Text style={styles.contactText}>{uzman.telefon}</Text>
            <Ionicons name="chevron-forward" size={16} color="rgba(255,255,255,0.5)" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactRow} onPress={handleEmail} activeOpacity={0.75}>
            <View style={[styles.contactIconBg, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <Ionicons name="mail" size={18} color="#fff" />
            </View>
            <Text style={styles.contactText}>{uzman.email}</Text>
            <Ionicons name="chevron-forward" size={16} color="rgba(255,255,255,0.5)" />
          </TouchableOpacity>

          {/* Warning Note */}
          <View style={styles.noteContainer}>
            <Ionicons name="information-circle" size={18} color="rgba(255,255,255,0.8)" style={{ marginRight: 8 }} />
            <Text style={styles.noteText}>{uzman.aciklama}</Text>
          </View>

          {/* Ask Expert Button */}
          <TouchableOpacity style={styles.uzmanaSorBtn} onPress={handleUzmanaSor} activeOpacity={0.8}>
            <LinearGradient
              colors={['rgba(255,255,255,0.22)', 'rgba(255,255,255,0.08)']}
              style={styles.uzmanaSorGradient}
            >
              <Ionicons name="chatbubble-ellipses" size={18} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.uzmanaSorText}>UZMANA SOR</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Expert Photo Placeholder */}
        <View style={styles.photoCard}>
          <LinearGradient
            colors={['rgba(255,255,255,0.15)', 'rgba(255,255,255,0.05)']}
            style={styles.photoGradient}
          >
            <Ionicons name="people" size={60} color="rgba(255,255,255,0.3)" />
            <View style={styles.photoOverlay}>
              <View style={styles.personIcon}>
                <Ionicons name="person" size={28} color="rgba(255,255,255,0.7)" />
              </View>
              <View style={[styles.personIcon, { position: 'absolute', right: 30, top: 10 }]}>
                <Ionicons name="person" size={20} color="rgba(255,255,255,0.5)" />
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Additional Contact Options */}
        <Text style={styles.sectionTitle}>DİĞER İLETİŞİM KANALLARI</Text>

        {[
          { icon: 'globe', label: 'Web Sitesi', value: 'www.takapp.com', onPress: () => Linking.openURL('https://www.takapp.com') },
          { icon: 'location', label: 'Adres', value: 'İstanbul, Türkiye', onPress: () => {} },
          { icon: 'time', label: 'Çalışma Saatleri', value: 'Pzt-Cum: 09:00-17:00', onPress: () => {} },
        ].map((item, idx) => (
          <TouchableOpacity key={idx} style={styles.altContactCard} onPress={item.onPress} activeOpacity={0.75}>
            <View style={styles.altContactIcon}>
              <Ionicons name={item.icon} size={20} color="#fff" />
            </View>
            <View style={styles.altContactText}>
              <Text style={styles.altContactLabel}>{item.label}</Text>
              <Text style={styles.altContactValue}>{item.value}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 24 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgCircle: {
    position: 'absolute',
    top: -60,
    right: -50,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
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
    width: 30,
    height: 30,
    borderRadius: 7,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  logoPlus: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
  },
  logoText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2,
  },
  headerCenter: {
    flex: 1,
    paddingHorizontal: 10,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  backText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  pageTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 18,
  },
  expertCard: {
    backgroundColor: 'rgba(255,255,255,0.13)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    gap: 12,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 4,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 2,
    right: '38%',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#4cee80',
    borderWidth: 2,
    borderColor: '#0a87c8',
  },
  nameSection: {
    alignItems: 'center',
  },
  unvan: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 14,
    fontWeight: '500',
  },
  expertName: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 30,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  contactIconBg: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactText: {
    flex: 1,
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  noteContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  noteText: {
    flex: 1,
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    lineHeight: 18,
  },
  uzmanaSorBtn: {
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  uzmanaSorGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  uzmanaSorText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 2,
  },
  photoCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    height: 140,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  photoGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoOverlay: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    flexDirection: 'row',
  },
  personIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 12,
  },
  altContactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  altContactIcon: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  altContactText: {
    flex: 1,
  },
  altContactLabel: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 11,
  },
  altContactValue: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
});
