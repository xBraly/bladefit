// =====================================================
// İLETİŞİM SAYFASI - FORM KONTROLÜ
// =====================================================

var form = document.getElementById("iletisimFormu");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // sayfa yenilenmesin

  var ad = document.getElementById("formAd").value.trim();
  var mail = document.getElementById("formMail").value.trim();
  var mesaj = document.getElementById("formMesaj").value.trim();
  var hata = document.getElementById("formHata");
  var basari = document.getElementById("formBasari");

  basari.textContent = "";

  if (ad == "" || mail == "" || mesaj == "") {
    hata.textContent = "Lütfen tüm alanları doldur.";
    return;
  }
  if (mail.indexOf("@") == -1) {
    hata.textContent = "Geçerli bir e-posta adresi gir.";
    return;
  }
  if (mesaj.length < 10) {
    hata.textContent = "Mesajın en az 10 karakter olmalı.";
    return;
  }

  hata.textContent = "";
  basari.textContent = "✅ Teşekkürler " + ad + ", mesajın bize ulaştı. En kısa sürede dönüş yapacağız.";
  form.reset(); // formu temizle
});
