# TAK Mobil Uygulaması 🏥

TAK (Temiz Aralıklı Kateterizasyon) hasta takip uygulamasının React Native + Expo implementasyonu.

## 📱 Ekranlar

1. **Login / Kayıt** - Hasta kaydı ekranı
2. **Ana Sayfa** - Hızlı erişim ve bilgilendirme
3. **Videolar** - Eğitim videoları grid görünümü
4. **S.S.S** - Sıkça sorulan sorular + soru gönder
5. **İletişim** - Uzman bilgileri ve iletişim seçenekleri

## 🚀 Kurulum

### Gereksinimler
- Node.js >= 18
- npm veya yarn
- Expo Go uygulaması (iOS/Android)

### Adımlar

```bash
# Bağımlılıkları yükle
npm install

# Uygulamayı başlat
npx expo start
```

Expo Go ile QR kodu okutarak uygulamayı test edin.

### Fiziksel cihazda test için:
1. App Store veya Google Play'den **Expo Go** indirin
2. `npx expo start` çalıştırın
3. QR kodu telefonunuzla tarayın

### Emülatör için:
```bash
# iOS (Mac gerektirir)
npx expo start --ios

# Android
npx expo start --android
```

## 📁 Proje Yapısı

```
TAKApp/
├── app/
│   ├── _layout.jsx          # Root navigator
│   ├── index.jsx            # Login / Kayıt ekranı
│   └── (tabs)/
│       ├── _layout.jsx      # Tab navigator
│       ├── index.jsx        # Ana Sayfa
│       ├── videolar.jsx     # Videolar
│       ├── sss.jsx          # Sıkça Sorulan Sorular
│       └── iletisim.jsx     # İletişim
├── constants/
│   └── Colors.js            # Renk paleti
├── app.json
├── babel.config.js
└── package.json
```

## 🎨 Tasarım

- **Ana renk**: `#0a87c8` (TAK mavisi)
- **Tema**: Gradient mavi, glassmorphism kartlar
- **Font**: System (SF Pro / Roboto)
- **Navigasyon**: Expo Router + Tab Navigator

## 📦 Kullanılan Paketler

| Paket | Kullanım |
|-------|---------|
| `expo-router` | File-based navigation |
| `expo-linear-gradient` | Gradient arka planlar |
| `@expo/vector-icons` | Ionicons ikonları |
| `@react-navigation/bottom-tabs` | Alt sekme navigasyonu |

## 🔧 Geliştirme Notları

- Video oynatma için `expo-av` paketi eklenebilir
- Gerçek API entegrasyonu için `axios` veya `fetch` kullanılabilir
- Kullanıcı verilerini kalıcı saklamak için `AsyncStorage` eklenebilir
- Push notification için `expo-notifications` eklenebilir
