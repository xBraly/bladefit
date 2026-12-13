// HESAPLAYICILAR SAYFASI
// =====================================================
// 1) HESAPLAYICI PENCERESİ (MODAL)
// =====================================================
var modal = document.getElementById("modal");

function hesaplayiciAc(ad) {
  // Tüm hesaplayıcıları gizle
  var hesaplar = document.querySelectorAll(".hesap");
  for (var i = 0; i < hesaplar.length; i++) {
    hesaplar[i].style.display = "none";
  }
  // Sadece tıklananı göster
  document.getElementById("h-" + ad).style.display = "block";
  modal.style.display = "flex";
}

function modalKapat() {
  modal.style.display = "none";
}

// Pencerenin dışına (siyah alana) tıklanınca kapat
modal.addEventListener("click", function (e) {
  if (e.target == modal) modalKapat();
});

// Yardımcı fonksiyonlar
function deger(id) {
  return Number(document.getElementById(id).value);
}

function sonucYaz(id, yazi) {
  document.getElementById(id).innerHTML = "<div class='sonuc-kutu'>" + yazi + "</div>";
}

function hataYaz(id) {
  document.getElementById(id).innerHTML = "<p class='hata'>Lütfen tüm alanları doğru doldur.</p>";
}



// 2) HESAPLAYICILAR

//Yağ oranı (ABD Donanması formülü) 
function yagHesapla() {
  var cinsiyet = document.getElementById("yagCinsiyet").value;
  var boy = deger("yagBoy");
  var boyun = deger("yagBoyun");
  var bel = deger("yagBel");
  var kalca = deger("yagKalca");
  var yag;

  if (!boy || !boyun || !bel || bel <= boyun) return hataYaz("s-yag");

  if (cinsiyet == "erkek") {
    yag = 495 / (1.0324 - 0.19077 * Math.log10(bel - boyun) + 0.15456 * Math.log10(boy)) - 450;
  } else {
    if (!kalca) return hataYaz("s-yag");
    yag = 495 / (1.29579 - 0.35004 * Math.log10(bel + kalca - boyun) + 0.221 * Math.log10(boy)) - 450;
  }

  var yorum;
  if (cinsiyet == "erkek") {
    if (yag < 8) yorum = "Sahne / yarışma formu";
    else if (yag < 14) yorum = "Atletik, kaslar belirgin";
    else if (yag < 20) yorum = "Fit";
    else if (yag < 25) yorum = "Ortalama";
    else yorum = "Yüksek";
  } else {
    if (yag < 16) yorum = "Sahne / yarışma formu";
    else if (yag < 21) yorum = "Atletik";
    else if (yag < 28) yorum = "Fit";
    else if (yag < 33) yorum = "Ortalama";
    else yorum = "Yüksek";
  }

  sonucYaz("s-yag", "Yağ oranın: <b>%" + yag.toFixed(1) + "</b><br>Durum: " + yorum);
}

// --- Günlük kalori (Mifflin-St Jeor) ---
function kaloriHesapla() {
  var cinsiyet = document.getElementById("kalCinsiyet").value;
  var yas = deger("kalYas");
  var boy = deger("kalBoy");
  var kilo = deger("kalKilo");
  var aktivite = deger("kalAktivite");

  if (!yas || !boy || !kilo) return hataYaz("s-kalori");

  var bazal = 10 * kilo + 6.25 * boy - 5 * yas;
  if (cinsiyet == "erkek") bazal += 5;
  else bazal -= 161;

  var bakim = Math.round(bazal * aktivite);

  sonucYaz("s-kalori",
    "Bakım kalorin: <b>" + bakim + " kcal</b><br>" +
    "Bazal metabolizma: " + Math.round(bazal) + " kcal<br><br>" +
    "💪 Kas kazanmak için: " + (bakim + 300) + " kcal<br>" +
    "🔥 Yağ yakmak için: " + (bakim - 500) + " kcal");
}

// --- Vücut tipi (boy / bilek oranı) ---
function tipHesapla() {
  var cinsiyet = document.getElementById("tipCinsiyet").value;
  var boy = deger("tipBoy");
  var bilek = deger("tipBilek");

  if (!boy || !bilek) return hataYaz("s-tip");

  var oran = boy / bilek;
  var tip, aciklama;

  // Kadınlarda sınırlar biraz daha yüksek
  var ince = cinsiyet == "erkek" ? 10.4 : 11;
  var kalin = cinsiyet == "erkek" ? 9.6 : 10.1;

  if (oran > ince) {
    tip = "Ektomorf (ince kemik yapısı)";
    aciklama = "Kilo almakta zorlanırsın. Kalori fazlası ve ağır temel hareketlere odaklan.";
  } else if (oran >= kalin) {
    tip = "Mezomorf (orta kemik yapısı)";
    aciklama = "Kas yapmaya yatkınsın. Dengeli beslenme ve düzenli antrenman yeterli.";
  } else {
    tip = "Endomorf (geniş kemik yapısı)";
    aciklama = "Güç kazanmaya yatkınsın ama yağ da kolay alırsın. Kaloriyi kontrollü tut.";
  }

  sonucYaz("s-tip", "Vücut tipin: <b>" + tip + "</b><br>" + aciklama +
    "<br><br><small>Not: Bu sadece kemik yapısına göre kaba bir tahmindir.</small>");
}

// --- İdeal kilo (Devine formülü + VKİ aralığı) ---
function idealHesapla() {
  var cinsiyet = document.getElementById("idealCinsiyet").value;
  var boy = deger("idealBoy");

  if (!boy) return hataYaz("s-ideal");

  var inc = boy / 2.54 - 60; // 152 cm üstündeki her inç
  var ideal = cinsiyet == "erkek" ? 50 + 2.3 * inc : 45.5 + 2.3 * inc;

  var metre = boy / 100;
  var alt = 18.5 * metre * metre;
  var ust = 24.9 * metre * metre;

  sonucYaz("s-ideal",
    "İdeal kilon: <b>" + ideal.toFixed(1) + " kg</b><br>" +
    "Sağlıklı aralık: " + alt.toFixed(0) + " - " + ust.toFixed(0) + " kg<br><br>" +
    "<small>Kaslı biriysen bu değerlerin üstünde olman normaldir. Yağ oranı ve FFMI daha doğru sonuç verir.</small>");
}

// --- Su ihtiyacı ---
function suHesapla() {
  var kilo = deger("suKilo");
  var dakika = deger("suDakika");

  if (!kilo) return hataYaz("s-su");

  // Kilo başına 35 ml + her 30 dk antrenman için 350 ml
  var litre = kilo * 0.035 + (dakika / 30) * 0.35;
  var bardak = Math.round(litre / 0.2);

  sonucYaz("s-su", "Günlük su ihtiyacın: <b>" + litre.toFixed(1) + " litre</b><br>Yaklaşık " + bardak + " su bardağı");
}

// --- VO2 Max (Cooper testi) ---
function vo2Hesapla() {
  var mesafe = deger("vo2Mesafe");

  if (!mesafe || mesafe < 600) return hataYaz("s-vo2");

  var vo2 = (mesafe - 504.9) / 44.73;
  var yorum;
  if (vo2 < 30) yorum = "Zayıf";
  else if (vo2 < 40) yorum = "Orta";
  else if (vo2 < 50) yorum = "İyi";
  else if (vo2 < 60) yorum = "Çok iyi";
  else yorum = "Elit sporcu seviyesi";

  sonucYaz("s-vo2", "VO2 Max: <b>" + vo2.toFixed(1) + " ml/kg/dk</b><br>Kondisyon: " + yorum);
}

// --- FFMI ---
function ffmiHesapla() {
  var boy = deger("ffmiBoy") / 100;
  var kilo = deger("ffmiKilo");
  var yag = deger("ffmiYag");

  if (!boy || !kilo || !yag) return hataYaz("s-ffmi");

  var yagsizKilo = kilo * (1 - yag / 100);
  var ffmi = yagsizKilo / (boy * boy);
  var duzeltilmis = ffmi + 6.1 * (1.8 - boy); // boya göre düzeltme

  var yorum;
  if (duzeltilmis < 18) yorum = "Ortalamanın altı";
  else if (duzeltilmis < 20) yorum = "Ortalama";
  else if (duzeltilmis < 22) yorum = "İyi, antrenmanlı biri";
  else if (duzeltilmis < 23) yorum = "Çok iyi";
  else if (duzeltilmis < 25) yorum = "Mükemmel, doğal sınıra yakın";
  else yorum = "Doğal sınırın üstü";

  sonucYaz("s-ffmi",
    "FFMI: <b>" + duzeltilmis.toFixed(1) + "</b><br>" +
    "Yağsız kütle: " + yagsizKilo.toFixed(1) + " kg<br>Durum: " + yorum);
}

// --- Günlük protein ---
function proteinHesapla() {
  var kilo = deger("protKilo");
  var katsayi = deger("protHedef");

  if (!kilo) return hataYaz("s-protein");

  var protein = Math.round(kilo * katsayi);
  var ogun = Math.round(protein / 4);
  var tavuk = Math.round((protein / 31) * 100); // tavukta 100 g'da 31 g protein

  sonucYaz("s-protein",
    "Günlük protein: <b>" + protein + " g</b><br>" +
    "4 öğüne bölersen öğün başı ~" + ogun + " g<br>" +
    "<small>Karşılaştırma: Bu kadar protein yaklaşık " + tavuk + " g tavuk göğsüne eşit.</small>");
}

// --- Yürüyüş / koşu (MET yöntemi) ---
function kosuHesapla() {
  var met = deger("kosuTip");
  var kilo = deger("kosuKilo");
  var dakika = deger("kosuDakika");

  if (!kilo || !dakika) return hataYaz("s-kosu");

  // Kalori = MET × kilo × saat
  var kalori = met * kilo * (dakika / 60);

  sonucYaz("s-kosu", "Yakılan kalori: <b>" + Math.round(kalori) + " kcal</b>");
}

// --- 1RM (Epley formülü) ---
function rmHesapla() {
  var agirlik = deger("rmAgirlik");
  var tekrar = deger("rmTekrar");

  if (!agirlik || !tekrar || tekrar > 12) return hataYaz("s-rm");

  var rm = tekrar == 1 ? agirlik : agirlik * (1 + tekrar / 30);

  var tablo = "<table>" +
    "<tr><td>%90 (3-4 tekrar)</td><td>" + Math.round(rm * 0.9) + " kg</td></tr>" +
    "<tr><td>%80 (6-8 tekrar)</td><td>" + Math.round(rm * 0.8) + " kg</td></tr>" +
    "<tr><td>%75 (8-10 tekrar)</td><td>" + Math.round(rm * 0.75) + " kg</td></tr>" +
    "</table>";

  sonucYaz("s-rm", "Tahmini 1RM: <b>" + Math.round(rm) + " kg</b><br><br>" + tablo);
}
