# Gelecek Projeler – Notlar

Bu dosya, ileride yapılacak iki proje için konuşulan kararları ve planı tutar.
Yeni bir oturumda "notlar/gelecek-projeler.md dosyasını oku ve devam edelim" demeniz yeterli.

Son güncelleme: 2026-12-01

---

## 1. PDF Okuyucu (Windows)

**Durum:** Aşama 1 tamamlandı (sürüm 0.1). Kod: GitHub `aytekinyildiz/pdf-okuyucu`,
dal `claude/cool-pascal-mikntl`. Ayrıntılar ve yol haritası deponun README.md dosyasında.

Kullanıcının isteği: **Acrobat'taki tüm özellikler** olacak, aşama aşama:
- Aşama 1 (bitti): okuma, akıllı arama + klasörde arama, vurgulama/kalem/yazı/resim, form, imza,
  sayfa işlemleri (döndür/sil/taşı/çıkar/ekle/birleştir/böl), yazdırma, Windows .exe (GitHub Actions)
- Aşama 2: yorum araçlarının kalanı (not, altı/üstü çizili, şekiller, damga), ölçüm aracı, katmanlar,
  ekler, sunum/gece modu, iki sayfa, sesli okuma
- Aşama 3: OCR, revizyon karşılaştırma, filigran/sayfa no/üst-alt bilgi, kırpma, resim↔PDF,
  sıkıştırma, şifreleme, form alanı oluşturma, gerçek karartma
- Aşama 4: PDF metni düzenleme, PDF↔Word/Excel, sertifikalı dijital imza
- Önerilen öncelik (kullanıcıya soruldu, cevap bekleniyor): ölçüm, katmanlar, revizyon karşılaştırma, OCR

### Kararlar
- **İşletim sistemi:** Windows (.exe kurulum dosyası)
- **Özellikler (hepsi seçildi):**
  - Okuma: PDF açma, sayfa çevirme, yakınlaştırma, metin arama, küçük sayfa önizlemeleri, yazdırma
  - İşaretleme: vurgulama, not ekleme, kalemle çizim, PDF'e kaydetme
  - Form ve imza: form doldurma, imza ekleme
  - Sayfa işlemleri: birleştirme, bölme, döndürme, silme
- **Konum:** Ayrı GitHub deposu (`pdf-okuyucu`, private)

### Teknik plan
- Electron + PDF.js (görüntüleme, arama, formlar) + pdf-lib (kaydetme, sayfa işlemleri)
- Windows .exe, GitHub Actions'ta `windows-latest` üzerinde electron-builder ile derlenecek
- Adobe adı, logosu ya da görünümü kopyalanmayacak (marka hakkı); kendi adıyla benzer işlevler

### Başlamadan önce yapılacak
- [ ] Kullanıcı GitHub'da `pdf-okuyucu` adında **private** depo açacak (Claude oturumu depo oluşturamadı, 403)
- [ ] Gerekirse depoyu Claude GitHub uygulamasının erişimine ekleyecek

### Akıllı arama (elektrik projeleri için) – kullanıcının asıl ihtiyacı
Sorun: Acrobat elektrik projelerinde aranan şeyi bulamıyor (boşluklar, büyük/küçük harf, yanlış yazım).

Nedenleri:
- Yazım farkları: `-K1.2` / `- K1 .2`, `24VDC` / `24 V DC`, `=A1+B2-Q3` / `A1 B2 Q3`
- EPLAN/AutoCAD çıktılarında yazı harf harf veya parça parça yerleştirilmiş olabilir
- Dikey (90° dönük) yazılar
- Yazının metin değil çizgi olarak çizilmiş olması (metin yok)
- Büyük/küçük harf, Türkçe karakter (İ/ı, ş/s), yazım hataları

**1. Katman – programın kendi araması (yapay zekasız, internetsiz):**
- Boşluk, tire ve noktaları yok sayan normalize arama (`K1.2` → `- K1 .2` de bulunur)
- Büyük/küçük harf ve Türkçe karakter eşleme (`sigorta` → `SİGORTA`, `SIGORTA`)
- Yazım hatası toleransı / bulanık eşleşme (`kontaktor` → `kontaktör`, `kontakör`)
- Parçalı yazıları konumlarından birleştirme
- Dikey yazıları da tarama
- OCR (internetsiz, örn. Tesseract) – çizgi olarak çizilmiş yazılar için
- Klasör araması: projenin tüm PDF'lerinde tek seferde (indeksleme)
- Sonuç listesi: sayfa önizlemesi + vurgu

**2. Katman – "Claude ile ara" (MCP, masaüstü Claude uygulaması, API yok):**
- Araçlar: `pdf_listele`, `akilli_ara`, `sayfa_metni`, `sayfa_goruntusu` (şemayı görsel okumak için),
  `sayfaya_git` (PDF programında o yeri açıp vurgular)
- Anlamla arama örnekleri: "Ana pano beslemesindeki sigortaları bul", "X3 klemensindeki 5 numaralı
  uç nereye gidiyor?", "Motor koruma şalterlerini akım ayarlarıyla listele"
- Akış: önce akıllı aramayla daralt → ilgili sayfalara bak → cevap + sayfa numarası → sayfaya git
- Sınırlar: Program Claude uygulamasında kendiliğinden konuşma başlatamaz, soruyu kullanıcı yazar
  ("Claude ile ara" düğmesi en fazla soruyu panoya kopyalayıp Claude'u öne getirebilir – test edilecek).
  Çok sayfaya resim olarak bakmak abonelik limitinden yer. Gösterilen sayfalar Anthropic'e gider.

### Not
- Acrobat **Reader** zaten ücretsiz; lisans isteyen sürüm Acrobat **Pro**.

---

## 2. PID Ayar Programı (Siemens TIA Portal / S7)

**Durum:** Başlanmadı. Kullanıcı "sonra yapacağız" dedi.

### Amaç
PLC'den canlı değerleri okuyup PID parametrelerini (Kp, Ti, Td) hesaplayan, değişiklikleri
kullanıcıya gösteren ve **kullanıcı onay verince** PLC'ye hızlıca yazan bir program.
Ekran kontrolü yok; PLC ile doğrudan haberleşir.

### Temel prensipler
- Program **yapay zekasız, internetsiz** tek başına çalışır (klasik kontrol mühendisliği hesabı).
  Fabrika verisi ağdan dışarı çıkmaz.
- PLC'ye **hiçbir şey onaysız yazılmaz**. "Mevcut → Yeni" tablosu + Onayla tuşu.
- Eski değerler saklanır; **tek tıkla geri alma**.
- Güvenlik sınırları: tek seferde maksimum değişim oranı, çıkış limitleri.

### PLC bağlantısı (TIA Portal üzerinden değil, doğrudan Ethernet)
- **OPC UA (önerilen):** S7-1500'de hazır, S7-1200'de FW 4.4+. Sembolik isimle erişim,
  optimize DB'lerle çalışır (PID_Compact instance DB'si optimize).
  Gerekenler: CPU'da OPC UA sunucusunu açmak + Siemens OPC UA runtime lisansı
  (S7-1200: Basic, S7-1500: Small/Medium/Large).
- **S7 protokolü (PUT/GET, snap7):** Lisans gerektirmez ama PUT/GET açılmalı ve sadece optimize
  olmayan DB'lere erişir → PLC'ye ara DB + kopyalama kodu gerekir. Yedek seçenek.
- PID_Compact parametreleri: `"<PID_DB>".Retain.CtrlParams.Gain / .Ti / .Td / ...`

### TIA projesine geri alma (kullanıcı uygun buldu)
Program canlı değerleri değiştirir; TIA proje dosyası bunu bilmez. Ayardan sonra:
1. TIA'da PLC'ye online ol
2. PID_Compact → Commissioning → **"Upload PID parameters"**
   (alternatif: instance DB → Snapshot → "Apply snapshot values as start values")
3. Projeyi kaydet

### Program akışı
1. **Bağlan:** PLC IP adresi
2. **Canlı izle:** SP, PV, Output grafiği + mevcut Kp/Ti/Td
3. **Ölç:**
   - Pasif: mevcut veriden süreç tanıma
   - Aktif (onaylı): manuel modda çıkışa %5–10 basamak, sonra eski haline dönüş
4. **Hesapla:** Model (kazanç, zaman sabiti, ölü zaman) → SIMC / Lambda / IMC
   → üç öneri: yumuşak / normal / hızlı
5. **Simülasyon:** Her öneri için beklenen eğri (aşma, oturma süresi) yazmadan önce gösterilir
6. **Onay → yaz**
7. **Kontrol turu:** Küçük setpoint değişimiyle gerçek eğri ile tahmin karşılaştırılır,
   gerekirse ince ayar önerilir
8. **Değişiklik kaydı:** Hangi PID, eski değer, yeni değer, tarih (TIA'ya upload ederken kontrol için)

### Yavaş ısınan / soğuyan sistemler için özel durumlar
| Zorluk | Programın çözümü |
|---|---|
| Test uzun sürer (30 dk – saatler) | Arka planda izle; yanıtın %60–70'inden model çıkarabil |
| Isınma hızlı, soğuma yavaş (asimetrik) | İki yönü ayrı test et; PID_Temp varsa ayrı ısıtma/soğutma parametreleri, yoksa aşmayan ortak ayar |
| Büyük ölü zaman | Ölç ve ulaşılabilir hız sınırını dürüstçe söyle |
| Isınırken çıkış %100'e dayanır | Setpoint rampası öner, anti-windup ayarını kontrol et |
| Test sırasında dış etki | Model uyum kalitesini ölç, kötüyse testi tekrarlat |
| Sıcaklığa göre değişen davranış | Çalışma noktasında test et, gerekirse birkaç noktada |

### Claude entegrasyonu (isteğe bağlı) – KARAR: API değil, masaüstü Claude uygulaması
- Kullanıcı **API anahtarı istemiyor**; bilgisayarında açık olan **Claude masaüstü uygulaması** kullanılacak.
- Yöntem: **MCP**. PID programının içine bir "Claude köprüsü" konacak; Claude uygulamasına
  tek dosyalık uzantı (Desktop Extension) olarak bir kez eklenecek.
- Claude'a verilecek araçlar:
  - `durum_oku`: canlı SP/PV/Output, mod, mevcut Kp/Ti/Td
  - `trend_oku`: son X dakikanın verisi
  - `model_oku`: süreç modeli ve uyum kalitesi
  - `olay_bekle`: programda yeni olay olana kadar bekler (izleme modu için)
  - `oneri_gonder`: öneriyi programın onay ekranına koyar
- **PLC'ye yazma aracı Claude'a hiç verilmez.** Yazma yalnızca programdaki "Onayla" tuşuyla.
- **İzleme modu:** Kullanıcı "testi izle" der; Claude `olay_bekle`'yi tekrar tekrar çağırıp
  her olayda yorum yazar.
- Sınırlar: Çok uzun testlerde izleme arada durabilir ("devam" demek gerekir); abonelik kullanım
  limitinden yer; Claude açıkken süreç verisinin özeti Anthropic'e gider.
- Claude kapalıyken / internet yokken PID programı tek başına tam çalışır.

### Başlamadan önce öğrenilecekler
- [ ] PLC modeli: S7-1200 / S7-1500 / S7-300/400 / başka
- [ ] PID bloğu: PID_Compact / PID_Temp / PID_3Step
- [ ] Hangi bilgisayardan çalışacak (kendi dizüstü / şirket bilgisayarı → taşınabilir .exe)
- [ ] Kod nerede duracak (ayrı depo önerilir, örn. `pid-ayar`)
- [ ] PLC'de OPC UA açık mı, lisans var mı
