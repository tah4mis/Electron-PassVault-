# Electron PassVault

🔐 Güvenli şifre yönetimi için Electron tabanlı masaüstü uygulaması

## 📋 Proje Hakkında

Electron PassVault, kullanıcıların web siteleri için kullanıcı adı ve şifrelerini güvenli bir şekilde saklayabilecekleri masaüstü uygulamasıdır. AES-256-CBC şifreleme algoritması kullanarak verileri yerel olarak şifreli bir şekilde saklar.

## ✨ Özellikler

- 🔒 **Master Şifre Koruması**: Tüm verilere erişim için tek bir master şifre
- 🛡️ **AES-256-CBC Şifreleme**: Veriler güçlü şifreleme ile korunur
- 💾 **Yerel Depolama**: Veriler kullanıcının bilgisayarında güvenli şekilde saklanır
- 🖥️ **Cross-Platform**: Windows, macOS ve Linux'ta çalışır
- ⚡ **Hızlı Erişim**: Masaüstü uygulaması olarak hızlı erişim
- 🔐 **Şifre Yönetimi**: Site, kullanıcı adı ve şifre ekleme/düzenleme

## 🚀 Kurulum

### Gereksinimler

- Node.js (v14 veya üzeri)
- npm veya yarn

### Adımlar

1. Projeyi klonlayın:
```bash
git clone <repository-url>
cd electron_passvault
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Uygulamayı başlatın:
```bash
npm start
```

## 📱 Kullanım

### İlk Kurulum
1. Uygulamayı ilk kez açtığınızda, bir master şifre belirlemeniz gerekir
2. "Yeni Şifre Ayarla" butonuna tıklayarak master şifrenizi belirleyin
3. Bu şifre tüm verilerinizi koruyacak, unutmayın!

### Giriş Yapma
1. Uygulamayı her açtığınızda master şifrenizi girmeniz gerekir
2. Doğru şifreyi girdikten sonra şifre kasasına erişebilirsiniz

### Şifre Ekleme
1. Site adını girin (örn: google.com)
2. Kullanıcı adınızı girin
3. Şifrenizi girin
4. "Ekle" butonuna tıklayın

### Veri Güvenliği
- Tüm veriler AES-256-CBC algoritması ile şifrelenir
- Master şifre SHA-256 hash ile güvenli hale getirilir
- Veriler sadece yerel olarak saklanır, hiçbir sunucuya gönderilmez

## 🛠️ Teknik Detaylar

### Teknolojiler
- **Electron**: Masaüstü uygulama framework'ü
- **React**: Kullanıcı arayüzü
- **Node.js**: Backend işlemler
- **Crypto**: Şifreleme işlemleri

### Dosya Yapısı
```
electron_passvault/
├── main.js          # Electron ana süreci
├── preload.js       # Güvenlik katmanı
├── package.json     # Proje konfigürasyonu
├── src/
│   ├── App.js       # React ana bileşeni
│   └── index.js     # React giriş noktası
└── public/          # Statik dosyalar
```

### Güvenlik Özellikleri
- Context isolation aktif
- Node integration kapalı
- Preload script ile güvenli IPC
- Master şifre hash'lenerek saklanır

## 📦 Build

Uygulamayı dağıtım için build etmek için:

```bash
npm run build
```

## 🔧 Geliştirme

### Geliştirme Modu
```bash
npm run react-start    # React development server
npm run electron-start # Electron uygulaması
```

### Eşzamanlı Çalıştırma
```bash
npm start  # Hem React hem Electron'u başlatır
```

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Commit yapın (`git commit -m 'Add some AmazingFeature'`)
4. Push yapın (`git push origin feature/AmazingFeature`)
5. Pull Request oluşturun

## ⚠️ Önemli Notlar

- Master şifrenizi unutmayın! Kaybederseniz verilerinize erişemezsiniz
- Uygulama verileri yerel olarak saklanır, yedek almayı unutmayın
- Güvenlik için güçlü bir master şifre seçin

## 📞 Destek

Herhangi bir sorun yaşarsanız veya öneriniz varsa, lütfen issue açın.

---

**Not**: Bu uygulama eğitim amaçlı geliştirilmiştir. Kritik veriler için ek güvenlik önlemleri almanız önerilir.
