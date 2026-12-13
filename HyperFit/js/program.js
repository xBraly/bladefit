// =====================================================
// PROGRAMLAR SAYFASI
// Her hareket: [isim, set, tekrar, RIR, dinlenme, teknik ipucu, yoğunluk tekniği]
// RIR'da "F" = Failure (tükeniş), "1 → F" = ilk set RIR 1, son set tükeniş
// =====================================================

var programlar = {

  // ---------------- BAŞLANGIÇ (0-1 YIL) ----------------
  baslangic: {
    ad: "Başlangıç - Temel Full Body",
    aciklama: "Amaç hareketleri doğru öğrenmek ve her hafta güçlenmek. Çoğunlukla makine ve dambıl kullanılır çünkü öğrenmesi kolay ve güvenlidir. Bu seviyede tükenişe gitmeye gerek yok, setleri 2 tekrar kala bitirmek yeterli.",
    bilgiler: [["Haftada", "3 Gün"], ["Seans Süresi", "50-60 dk"], ["Split", "Full Body A/B"], ["Hedef RIR", "1-2"]],
    takvim: ["A", "-", "B", "-", "A", "-", "-"],
    takvimNot: "Bir sonraki hafta B - A - B şeklinde devam et.",
    gunler: [
      { ad: "Full Body A", hareketler: [
        ["Leg Press", 3, "8-10", "2", "2-3 dk", "Ayaklar omuz genişliğinde, dizler içe kapanmasın", ""],
        ["Makine Chest Press", 3, "8-10", "2", "2 dk", "Kürek kemiklerini geride sabit tut", ""],
        ["Lat Pulldown", 3, "8-10", "2", "2 dk", "Barı üst göğse çek, belden sallanma", ""],
        ["Seated Leg Curl", 2, "10-12", "1", "90 sn", "Topukları kalçaya doğru çek, yavaş bırak", ""],
        ["Dambıl Lateral Raise", 2, "12-15", "1", "60 sn", "Dirsekler hafif bükük, omuz hizasına kadar kaldır", ""],
        ["Kablo Biceps Curl", 2, "10-12", "1", "60 sn", "Dirsekler gövdeye yapışık kalsın", ""]
      ]},
      { ad: "Full Body B", hareketler: [
        ["Goblet Squat", 3, "8-10", "2", "2 dk", "Dambılı göğüste tut, kalçayı aşağı indir", ""],
        ["Dambıl Romanian Deadlift", 3, "8-10", "2", "2 dk", "Sırt düz, kalçayı geriye it", ""],
        ["Oturarak Kablo Row", 3, "8-10", "2", "2 dk", "Göğüs dik, dirsekleri geriye çek", ""],
        ["Oturarak Dambıl Shoulder Press", 3, "8-10", "2", "2 dk", "Dambılları kulak hizasına kadar indir", ""],
        ["Leg Extension", 2, "10-12", "1", "90 sn", "Üstte 1 saniye sık", ""],
        ["Kablo Triceps Pushdown", 2, "10-12", "1", "60 sn", "Sadece dirsekten hareket et", ""]
      ]}
    ],
    ipuclari: [
      "İlk 2 hafta setleri RIR 3 ile yap, sadece formu öğren.",
      "Lineer ilerleme: Tüm setlerde 10 tekrara ulaştığında ağırlığı artır (üst vücut +2,5 kg, alt vücut +5 kg).",
      "Bu seviyede tükenişe gitmek gereksiz. Yeni başlayan biri zaten her antrenmanda gelişir.",
      "6 ay düzenli çalıştıktan ve ilerleme yavaşladıktan sonra orta seviye programa geç."
    ]
  },

  // ---------------- ORTA SEVİYE (1-3 YIL) ----------------
  orta: {
    ad: "Orta Seviye - Upper / Lower",
    aciklama: "Her kas haftada 2 kez çalışır. Serbest ağırlık ve makineler birlikte kullanılır. Ana hareketler 6-8 tekrar ve RIR 1, izole hareketler tükenişe kadar yapılır. İlerleme yöntemi çift ilerlemedir.",
    bilgiler: [["Haftada", "4 Gün"], ["Seans Süresi", "60-70 dk"], ["Split", "Upper / Lower"], ["Hedef RIR", "0-1"]],
    takvim: ["Üst A", "Alt A", "-", "Üst B", "Alt B", "-", "-"],
    takvimNot: "",
    gunler: [
      { ad: "Upper A (Üst Vücut)", hareketler: [
        ["Incline Barbell Press (30°)", 3, "6-8", "1", "3 dk", "Barı üst göğse indir, altta zıplatma", ""],
        ["Chest Supported T-Bar Row", 3, "6-8", "1", "3 dk", "Göğsü pede yasla, belden destek alma", ""],
        ["Makine Shoulder Press", 2, "8-10", "1", "2 dk", "Sırt pede yaslı", ""],
        ["Nötr Tutuş Lat Pulldown", 2, "8-10", "1", "2 dk", "Üstte kanatları tam esnet", ""],
        ["Kablo Lateral Raise", 3, "12-15", "0", "90 sn", "Kablo vücudun arkasından geçsin", ""],
        ["EZ Bar Curl", 2, "8-10", "0", "90 sn", "Sallanmadan, kontrollü in", ""],
        ["Baş Üstü Kablo Triceps Extension", 2, "8-10", "0", "90 sn", "Triceps uzun başı gergin pozisyonda", ""]
      ]},
      { ad: "Lower A (Alt Vücut)", hareketler: [
        ["Hack Squat", 3, "6-8", "1", "3 dk", "Derin in, topuklar yerde", ""],
        ["Barbell Romanian Deadlift", 3, "6-8", "2", "3 dk", "Hamstring gerilince yukarı dön", ""],
        ["Seated Leg Curl", 2, "8-10", "0", "2 dk", "Gövdeyi öne eğ, hamstring daha gergin", ""],
        ["Leg Extension", 2, "8-10", "0", "90 sn", "Üstte 1 sn sık", ""],
        ["Standing Calf Raise", 3, "10-15", "0", "90 sn", "Altta 2 sn esneyerek bekle", ""]
      ]},
      { ad: "Upper B (Üst Vücut)", hareketler: [
        ["Makine Chest Press", 3, "6-8", "1", "3 dk", "Gerilmede yavaş in", ""],
        ["Pull Up (gerekirse assisted)", 3, "6-8", "1", "3 dk", "Tam açılıp göğsü bara yaklaştır", ""],
        ["Pec Deck", 2, "8-10", "0", "2 dk", "Kollar en açıkken kontrolü kaybetme", ""],
        ["Geniş Tutuş Kablo Row", 2, "8-10", "1", "2 dk", "Dirsekler yanlara açık, üst sırt", ""],
        ["Reverse Pec Deck", 2, "12-15", "0", "90 sn", "Arka omuz", ""],
        ["Incline Dambıl Curl", 2, "8-10", "0", "90 sn", "Biceps gergin pozisyonda başlar", ""],
        ["Rope Triceps Pushdown", 2, "8-10", "0", "90 sn", "Altta ipi iki yana aç", ""]
      ]},
      { ad: "Lower B (Alt Vücut)", hareketler: [
        ["Leg Press", 3, "8-10", "1", "3 dk", "Derin in, kalça pedden kalkmasın", ""],
        ["Lying Leg Curl", 3, "8-10", "0", "2 dk", "Kalçayı pedden kaldırma", ""],
        ["Bulgarian Split Squat", 2, "8-10", "1", "2 dk", "Öne eğilirsen kalça, dik durursan quad", ""],
        ["Hip Thrust", 2, "8-10", "1", "2 dk", "Üstte kalçayı 1 sn sık", ""],
        ["Seated Calf Raise", 3, "12-15", "0", "60 sn", "Soleus kası, yüksek tekrar", ""],
        ["Kablo Crunch", 2, "10-12", "0", "60 sn", "Omurgadan bük, kalçadan değil", ""]
      ]}
    ],
    ipuclari: [
      "Çift ilerleme: Tüm setlerde tekrar aralığının üstüne ulaşınca (3×8) ağırlığı artır ve 3×6'dan devam et.",
      "Her 6-8 haftada bir hafta deload yap: set sayısını yarıya indir, RIR 3 ile çalış.",
      "Antrenman defteri tut. Her hareketin ağırlığını ve tekrarını yaz.",
      "İzole hareketlerde tükenişe gitmek güvenlidir, ana hareketlerde 1 tekrar payı bırak."
    ]
  },

  // ---------------- İLERİ SEVİYE (3+ YIL) ----------------
  ileri: {
    ad: "İleri Seviye - Düşük Hacim, Yüksek Yoğunluk",
    aciklama: "Az set, maksimum efor. Çoğu harekette sadece 2 çalışma seti var ama son set tükenişe kadar gider ve gerekirse yoğunluk teknikleriyle uzatılır. Tek kol hareketler, plate-loaded makineler ve uzamış pozisyon odaklı hareket seçimi.",
    bilgiler: [["Haftada", "5 Gün"], ["Seans Süresi", "60-75 dk"], ["Split", "Upper/Lower/PPL"], ["Hedef RIR", "Son set F"]],
    takvim: ["Upper", "Lower", "-", "Push", "Pull", "Legs", "-"],
    takvimNot: "",
    gunler: [
      { ad: "Upper (Üst Vücut)", hareketler: [
        ["Smith Machine Low Incline Press", 2, "5-7", "1 → F", "3-4 dk", "Bench 15-30°, altta 1 sn dur", ""],
        ["Plate Loaded Chest Supported Row", 2, "6-8", "1 → F", "3 dk", "Göğüs pedde, kürekleri tam sık", ""],
        ["Pec Deck", 1, "6-8", "F", "2 dk", "Kollar en açıkken kontrollü", "+ Lengthened partials"],
        ["Tek Kol Kablo Lat Pulldown", 2, "8-10", "1 → F", "2 dk", "Dirseği kalçana doğru çek", ""],
        ["Kablo Y-Raise", 2, "10-12", "F", "90 sn", "Yan ve arka omuz birlikte", "+ Myo-reps"],
        ["Bayesian Kablo Curl", 2, "8-10", "F", "90 sn", "Kablo arkada, biceps gergin", ""],
        ["Tek Kol Baş Üstü Kablo Triceps Ext.", 2, "8-10", "F", "90 sn", "Uzun baş için tam esne", ""]
      ]},
      { ad: "Lower (Alt Vücut)", hareketler: [
        ["Hack Squat", 2, "5-7", "1 → F", "3-4 dk", "Top set + back-off set", ""],
        ["Seated Leg Curl", 2, "6-8", "F", "2 dk", "Gövdeyi öne eğ", "+ Lengthened partials"],
        ["Romanian Deadlift", 2, "6-8", "1", "3 dk", "Bel güvenliği için tükenişe gitme", ""],
        ["Leg Extension", 1, "8-10", "F", "2 dk", "Koltuğu geri yatır", "+ Drop set"],
        ["Hip Adductor Makine", 2, "8-10", "F", "90 sn", "Tam açıklıkta çalış", ""],
        ["Standing Calf Raise", 2, "8-12", "F", "90 sn", "Altta 2 sn bekle", "+ Lengthened partials"]
      ]},
      { ad: "Push (Göğüs - Omuz - Triceps)", hareketler: [
        ["Plate Loaded Incline Press", 2, "5-7", "1 → F", "3 dk", "Üst göğüs, tam açıklık", ""],
        ["Makine Shoulder Press", 2, "6-8", "1 → F", "2-3 dk", "Kolları tam kilitleme", ""],
        ["Ağırlıklı Dips", 2, "6-8", "1", "2-3 dk", "Göğüs için öne eğil", ""],
        ["Tek Kol Kablo Lateral Raise", 2, "10-15", "F", "60 sn", "Kablo arkadan geçsin", "+ Myo-reps"],
        ["Kablo Crossover (aşağıdan yukarı)", 1, "8-10", "F", "90 sn", "Üst göğüs, gerilmede yavaş", "+ Lengthened partials"],
        ["Triceps Pushdown", 2, "8-10", "F", "90 sn", "Sadece dirsek hareket eder", "+ Drop set"]
      ]},
      { ad: "Pull (Sırt - Biceps)", hareketler: [
        ["Ağırlıklı Pull Up", 2, "5-7", "1 → F", "3 dk", "Tam açıl, göğsü bara yaklaştır", ""],
        ["Meadows Row", 2, "6-8", "1 → F", "2-3 dk", "Landmine bar ile tek kol row", ""],
        ["Tek Kol Kablo Row", 2, "8-10", "F", "2 dk", "Öne doğru esne, kanat gerilsin", ""],
        ["Reverse Pec Deck", 2, "10-15", "F", "90 sn", "Arka omuz", "+ Lengthened partials"],
        ["Preacher Curl Makine", 2, "6-8", "F", "90 sn", "Altta kolu tam aç", "+ Rest-pause"],
        ["Kablo Hammer Curl", 1, "8-10", "F", "60 sn", "Brachialis ve ön kol", ""]
      ]},
      { ad: "Legs (Bacak)", hareketler: [
        ["Pendulum Squat (yoksa Hack Squat)", 2, "6-8", "1 → F", "3-4 dk", "En derin pozisyonu kullan", ""],
        ["Lying Leg Curl", 2, "6-8", "F", "2 dk", "Kalçayı pedden kaldırma", ""],
        ["Dambıl Walking Lunge", 2, "8-10/bacak", "1", "2-3 dk", "Uzun adım: kalça, kısa adım: quad", ""],
        ["Leg Extension", 2, "8-10", "F", "90 sn", "Üstte 1 sn sık", "+ Rest-pause"],
        ["Seated Calf Raise", 2, "10-15", "F", "60 sn", "Soleus kası", "+ Myo-reps"],
        ["Hanging Leg Raise", 2, "Max", "1", "60 sn", "Sallanmadan, kontrollü", ""]
      ]}
    ],
    ipuclari: [
      "Program 6 haftalık bloklardan oluşur: 1. hafta giriş (son setler RIR 1-2), 2-5. haftalar yükleme (son setler tükeniş), 6. hafta deload (set yarıya, RIR 3).",
      "Her harekete 2-3 ısınma setiyle başla. Isınma setleri yorulmamalı.",
      "Yoğunluk teknikleri (rest-pause, drop set vb.) sadece son sette uygulanır.",
      "Setler az olduğu için dinlenmeyi kısaltma. Bir sonraki sete tam toparlanmış gir.",
      "Ana hareketlerde her hafta ya ağırlık ya da tekrar artmalı. 3 hafta ilerleme yoksa deload zamanı."
    ]
  }
};

var gunIsimleri = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];


// RIR değerine göre renk sınıfı seçer
function rirSinifi(rir) {
  if (rir.indexOf("F") != -1) return "rir0";   // tükeniş içeriyorsa kırmızı
  return "rir" + rir.charAt(0);                // "2" → rir2
}


function programGoster(seviye) {
  var p = programlar[seviye];

  // Sekmelerin rengini güncelle
  var sekmeler = document.querySelectorAll(".sekme");
  for (var i = 0; i < sekmeler.length; i++) {
    sekmeler[i].classList.remove("aktif");
  }
  document.getElementById("sekme-" + seviye).classList.add("aktif");

  // Başlık ve açıklama
  var html = "<h3 style='font-size:30px'>" + p.ad + "</h3>";
  html += "<p style='color:#bbb; margin-bottom:25px'>" + p.aciklama + "</p>";

  // Bilgi kutuları
  html += "<div class='program-bilgi'>";
  for (var i = 0; i < p.bilgiler.length; i++) {
    html += "<div><b>" + p.bilgiler[i][1] + "</b><span>" + p.bilgiler[i][0] + "</span></div>";
  }
  html += "</div>";

  // Haftalık takvim
  html += "<div class='takvim'>";
  for (var i = 0; i < 7; i++) {
    var gun = p.takvim[i];
    var sinif = gun == "-" ? "" : "antrenman";
    var yazi = gun == "-" ? "Dinlen" : gun;
    html += "<div class='" + sinif + "'><b>" + gunIsimleri[i] + "</b>" + yazi + "</div>";
  }
  html += "</div>";
  if (p.takvimNot) html += "<p class='kucuk'>" + p.takvimNot + "</p>";

  // Her gün için tablo
  for (var g = 0; g < p.gunler.length; g++) {
    var gun = p.gunler[g];
    html += "<h3 class='gun-baslik'>" + gun.ad + "</h3>";
    html += "<table><tr><th>Hareket</th><th>Set</th><th>Tekrar</th><th>RIR</th><th>Dinlenme</th></tr>";

    for (var h = 0; h < gun.hareketler.length; h++) {
      var x = gun.hareketler[h];
      var teknik = x[6] ? "<span class='teknik'>" + x[6] + "</span>" : "";

      html += "<tr>" +
        "<td>" + x[0] + " " + teknik + "<small>" + x[5] + "</small></td>" +
        "<td>" + x[1] + "</td>" +
        "<td>" + x[2] + "</td>" +
        "<td><span class='rir " + rirSinifi(x[3]) + "'>" + x[3] + "</span></td>" +
        "<td>" + x[4] + "</td>" +
        "</tr>";
    }
    html += "</table>";
  }

  // İpuçları
  html += "<div class='ipucu'><b>📈 Bu programda nasıl ilerleyeceksin?</b><ul>";
  for (var i = 0; i < p.ipuclari.length; i++) {
    html += "<li>" + p.ipuclari[i] + "</li>";
  }
  html += "</ul></div>";

  document.getElementById("programAlani").innerHTML = html;

  // Adres çubuğuna seviyeyi yaz (örn. programlar.html#ileri)
  location.hash = seviye;
}


// Sayfa açılınca: adreste seviye varsa onu, yoksa başlangıcı göster
var acilis = location.hash.replace("#", "");
if (!programlar[acilis]) acilis = "baslangic";
programGoster(acilis);
