import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Dimensions,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

const videos = [
  {
    id: 1,
    title: 'Üriner sistem nedir?',
    subtitle: 'TEMİZ ARALIKLI KATETERİZASYONUN\nFAYDALARI NELERDİR?',
    icon: 'fitness',
    duration: '3:24',
    color: '#0a87c8',
  },
  {
    id: 2,
    title: 'Ne kadar sıvı almalıyım?',
    subtitle: 'Günlük sıvı ihtiyacı',
    icon: 'water',
    duration: '2:15',
    color: '#1aa3e8',
  },
  {
    id: 3,
    title: 'TAK sondasının özellikleri',
    subtitle: 'Ürün tanıtımı',
    icon: 'medical',
    duration: '4:10',
    color: '#0d9ee0',
  },
  {
    id: 4,
    title: 'Kadınlar için TAK işlem basamakları',
    subtitle: 'Adım adım rehber',
    icon: 'list',
    duration: '5:30',
    color: '#0a87c8',
  },
  {
    id: 5,
    title: 'Erkekler için TAK işlem basamakları',
    subtitle: 'Adım adım rehber',
    icon: 'list',
    duration: '5:45',
    color: '#1aa3e8',
  },
  {
    id: 6,
    title: 'Kadınlar için TAK işleminde kullanılabilecek pozisyonlar',
    subtitle: 'Pozisyon rehberi',
    icon: 'body',
    duration: '3:00',
    color: '#0d9ee0',
  },
  {
    id: 7,
    title: 'Erkekler için TAK işlemi sırasında kullanılabilecek pozisyonlar',
    subtitle: 'Pozisyon rehberi',
    icon: 'body',
    duration: '3:15',
    color: '#0a87c8',
  },
  {
    id: 8,
    title: 'Sık sorulan sorular',
    subtitle: 'S.S.S video rehberi',
    icon: 'help-circle',
    duration: '6:20',
    color: '#1aa3e8',
  },
];

export default function VideolarScreen() {
  const [selectedVideo, setSelectedVideo] = useState(null);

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
        <Text style={styles.pageTitle}>VİDEOLAR</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {videos.map((video) => (
            <TouchableOpacity
              key={video.id}
              style={styles.videoCard}
              activeOpacity={0.8}
              onPress={() => setSelectedVideo(video)}
            >
              <LinearGradient
                colors={[video.color, `${video.color}99`]}
                style={styles.videoThumb}
              >
                <Ionicons name={video.icon} size={30} color="rgba(255,255,255,0.8)" />
                <View style={styles.playOverlay}>
                  <Ionicons name="play-circle" size={36} color="#fff" />
                </View>
                <View style={styles.durationBadge}>
                  <Text style={styles.durationText}>{video.duration}</Text>
                </View>
              </LinearGradient>
              <View style={styles.videoInfo}>
                <Text style={styles.videoTitle} numberOfLines={2}>
                  {video.title}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ height: 20 }} />
      </ScrollView>

      {/* Video Modal */}
      <Modal
        visible={!!selectedVideo}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedVideo(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <LinearGradient
              colors={['#0a87c8', '#0870a8']}
              style={styles.modalHeader}
            >
              <Ionicons name={selectedVideo?.icon || 'play'} size={40} color="rgba(255,255,255,0.9)" />
              <View style={styles.playCircle}>
                <Ionicons name="play" size={24} color="#0a87c8" />
              </View>
            </LinearGradient>
            <View style={styles.modalBody}>
              <Text style={styles.modalTitle}>{selectedVideo?.title}</Text>
              <Text style={styles.modalSub}>Süre: {selectedVideo?.duration}</Text>
              <Text style={styles.modalNote}>
                Video oynatmak için gerçek bir video URL'sine ihtiyaç vardır.
              </Text>
              <TouchableOpacity
                style={styles.modalClose}
                onPress={() => setSelectedVideo(null)}
              >
                <Text style={styles.modalCloseText}>KAPAT</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgCircle: {
    position: 'absolute',
    top: -80,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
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
    padding: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    justifyContent: 'space-between',
  },
  videoCard: {
    width: CARD_WIDTH,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  videoThumb: {
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  playOverlay: {
    position: 'absolute',
    bottom: 6,
    right: 8,
  },
  durationBadge: {
    position: 'absolute',
    top: 6,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  durationText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  videoInfo: {
    padding: 10,
  },
  videoTitle: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 16,
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  modalCard: {
    width: '100%',
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  modalHeader: {
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircle: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBody: {
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: {
    color: '#1a3a4a',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 6,
  },
  modalSub: {
    color: '#0a87c8',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  modalNote: {
    color: '#666',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 18,
  },
  modalClose: {
    backgroundColor: '#0a87c8',
    borderRadius: 24,
    paddingHorizontal: 32,
    paddingVertical: 12,
  },
  modalCloseText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 1,
  },
});
