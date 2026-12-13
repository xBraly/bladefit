// =====================================================
// PAKET DETAY SAYFALARI (Başlangıç, Pro, Elite)
// Üç sayfada da aynı dosya kullanılır. Paketin fiyatı
// HTML'deki data-fiyat özelliğinden okunur.
// =====================================================

var kutu = document.getElementById("satinAlKutusu");
var aylikFiyat = Number(kutu.dataset.fiyat);

// Süre seçeneklerine göre indirim oranları
var indirimler = { 1: 0, 3: 0.10, 6: 0.20 };


// Seçili süreyi bulur (1, 3 veya 6)
function seciliSure() {
  return Number(document.querySelector("input[name='sure']:checked").value);
}

// Toplam fiyatı hesaplayıp ekrana yazar
function fiyatGuncelle() {
  var ay = seciliSure();
  var toplam = aylikFiyat * ay * (1 - indirimler[ay]);
  document.getElementById("toplamFiyat").textContent = "₺" + toplam;
  return toplam;
}

// Süre değiştikçe fiyat otomatik güncellensin
var secenekler = document.querySelectorAll("input[name='sure']");
for (var i = 0; i < secenekler.length; i++) {
  secenekler[i].addEventListener("change", fiyatGuncelle);
}


// "Satın Al" butonuna basılınca
function siparisVer(paketAdi) {
  var ad = document.getElementById("musteriAd").value.trim();
  var mail = document.getElementById("musteriMail").value.trim();
  var tel = document.getElementById("musteriTel").value.trim();

  // Basit kontroller
  if (ad == "" || mail == "" || tel == "") {
    document.getElementById("siparisHata").textContent = "Lütfen tüm alanları doldur.";
    return;
  }
  if (mail.indexOf("@") == -1) {
    document.getElementById("siparisHata").textContent = "Geçerli bir e-posta adresi gir.";
    return;
  }

  var toplam = fiyatGuncelle();
  var siparisNo = Math.floor(100000 + Math.random() * 900000); // 6 haneli rastgele numara

  // Formu gizle, başarı mesajını göster
  document.getElementById("siparisFormu").style.display = "none";
  document.getElementById("siparisBasarili").style.display = "block";
  document.getElementById("siparisOzet").innerHTML =
    "Teşekkürler <b>" + ad + "</b>!<br>" +
    "Paket: " + paketAdi + " (" + seciliSure() + " ay)<br>" +
    "Tutar: ₺" + toplam + "<br>" +
    "Sipariş No: #" + siparisNo + "<br><br>" +
    "Koçun 24 saat içinde <b>" + mail + "</b> adresinden seninle iletişime geçecek.";
}
