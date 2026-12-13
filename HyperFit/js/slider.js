// ANA SAYFA SLIDER'I
// =====================================================
// 1) SLIDER
// =====================================================
var slaytlar = document.querySelectorAll(".slide");
var noktalar = document.querySelectorAll(".nokta");
var aktifSlayt = 0;

// İstenen numaradaki slaytı gösterir
function slideGoster(numara) {
  // Önce hepsinden "aktif" sınıfını kaldır
  for (var i = 0; i < slaytlar.length; i++) {
    slaytlar[i].classList.remove("aktif");
    noktalar[i].classList.remove("aktif");
  }
  // Sonra sadece seçilene ekle
  slaytlar[numara].classList.add("aktif");
  noktalar[numara].classList.add("aktif");
  aktifSlayt = numara;
}

// Oklar: yon = 1 ise ileri, -1 ise geri
function slideDegistir(yon) {
  var yeni = aktifSlayt + yon;
  if (yeni >= slaytlar.length) yeni = 0;               // sondan başa dön
  if (yeni < 0) yeni = slaytlar.length - 1;            // baştan sona dön
  slideGoster(yeni);
}

// Her 5 saniyede bir otomatik geçiş
setInterval(function () {
  slideDegistir(1);
}, 5000);
