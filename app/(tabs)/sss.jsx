import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
  KeyboardAvoidingView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const faqs = [
  {
    id: 1,
    question: 'TAK nedir?',
    answer:
      'Temiz Aralıklı Kateterizasyon (TAK), mesaneyi boşaltmak için belirli aralıklarla kateter kullanmaktır. Enfeksiyon riskini azaltır ve yaşam kalitesini artırır.',
  },
  {
    id: 2,
    question: 'Günde kaç kez TAK yapılmalıdır?',
    answer:
      'Günlük TAK sıklığı kişiden kişiye değişir. Genellikle 4-6 kez yapılması önerilir. Doktorunuz size özel bir program belirleyecektir.',
  },
  {
    id: 3,
    question: 'TAK işlemi ağrılı mıdır?',
    answer:
      'Doğru teknikle yapıldığında TAK ağrısız olmalıdır. Başlangıçta hafif rahatsızlık hissedilebilir, ancak zamanla alışkanlık kazanılır.',
  },
  {
    id: 4,
    question: 'Hangi kateter tipini kullanmalıyım?',
    answer:
      'Kateter seçimi cinsiyete, anatomiye ve kişisel tercihlere göre değişir. Uzmanınız size en uygun olanı önerecektir.',
  },
];

export default function SSSScreen() {
  const [soru, setSoru] = useState('');
  const [gonderildi, setGonderildi] = useState(false);
  const [gecmisSorular, setGecmisSorular] = useState([]);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const handleGonder = () => {
    if (!soru.trim()) {
      Alert.alert('Uyarı', 'Lütfen sorunuzu yazınız.');
      return;
    }
    const yeniSoru = {
      id: Date.now(),
      text: soru.trim(),
      tarih: new Date().toLocaleDateString('tr-TR'),
      durum: 'Beklemede',
    };
    setGecmisSorular([yeniSoru, ...gecmisSorular]);
    setSoru('');
    Alert.alert('Başarılı', 'Sorunuz uzmanımıza iletildi. En kısa sürede yanıtlanacaktır.');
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
            <Text style={styles.backText}>GERİ DÖN</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.pageTitle}>S.S.S</Text>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Ask Question Section */}
          <View style={styles.askSection}>
            <View style={styles.inputWrapper}>
              <Ionicons name="create-outline" size={18} color="rgba(255,255,255,0.7)" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Sorunuzu yazın"
                placeholderTextColor="rgba(255,255,255,0.55)"
                value={soru}
                onChangeText={setSoru}
                multiline
                maxLength={500}
              />
            </View>

            <TouchableOpacity style={styles.sendButton} onPress={handleGonder} activeOpacity={0.8}>
              <LinearGradient
                colors={['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.1)']}
                style={styles.sendButtonGradient}
              >
                <Ionicons name="send" size={16} color="#fff" style={{ marginRight: 8 }} />
                <Text style={styles.sendButtonText}>SORUYU GÖNDER</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* FAQ Section */}
          <Text style={styles.sectionTitle}>SIKÇA SORULAN SORULAR</Text>
          {faqs.map((faq) => (
            <TouchableOpacity
              key={faq.id}
              style={styles.faqCard}
              onPress={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
              activeOpacity={0.8}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                <Ionicons
                  name={expandedFaq === faq.id ? 'chevron-up' : 'chevron-down'}
                  size={18}
                  color="rgba(255,255,255,0.7)"
                />
              </View>
              {expandedFaq === faq.id && (
                <View style={styles.faqAnswer}>
                  <View style={styles.faqDivider} />
                  <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}

          {/* Past Questions */}
          <Text style={styles.sectionTitle}>GEÇMİŞ SORULARINIZ</Text>
          {gecmisSorular.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="chatbubble-outline" size={32} color="rgba(255,255,255,0.4)" />
              <Text style={styles.emptyText}>Henüz soru göndermediniz</Text>
            </View>
          ) : (
            gecmisSorular.map((s) => (
              <View key={s.id} style={styles.pastQuestionCard}>
                <View style={styles.pastQuestionHeader}>
                  <Text style={styles.pastQuestionText} numberOfLines={2}>
                    {s.text}
                  </Text>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{s.durum}</Text>
                  </View>
                </View>
                <Text style={styles.pastQuestionDate}>{s.tarih}</Text>
              </View>
            ))
          )}

          <View style={{ height: 24 }} />
        </ScrollView>
      </KeyboardAvoidingView>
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
  askSection: {
    marginBottom: 28,
    gap: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 60,
  },
  inputIcon: {
    marginRight: 10,
    marginTop: 2,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    lineHeight: 20,
  },
  sendButton: {
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  sendButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 2,
  },
  sectionTitle: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 12,
  },
  faqCard: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  faqQuestion: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  faqAnswer: {
    marginTop: 10,
  },
  faqDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginBottom: 10,
  },
  faqAnswerText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    lineHeight: 20,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 30,
    gap: 8,
  },
  emptyText: {
    color: 'rgba(255,255,255,0.45)',
    fontSize: 13,
  },
  pastQuestionCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  pastQuestionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  pastQuestionText: {
    color: '#fff',
    fontSize: 13,
    flex: 1,
    lineHeight: 18,
  },
  statusBadge: {
    backgroundColor: 'rgba(255,200,50,0.25)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: 'rgba(255,200,50,0.4)',
  },
  statusText: {
    color: '#ffc83d',
    fontSize: 10,
    fontWeight: '600',
  },
  pastQuestionDate: {
    color: 'rgba(255,255,255,0.45)',
    fontSize: 11,
    marginTop: 6,
  },
});
