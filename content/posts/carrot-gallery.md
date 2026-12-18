+++
date = '2026-08-03T16:00:00+08:00'
draft = false
title = '蘿蔔圖鑑'
tags = ["蘿蔔","散文","相簿"]
+++
IKEA 買的小蘿蔔，這是他的相簿。

<div class="gallery"> 

<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot28.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot27.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot24.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot23.jpg" />
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot22.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot21.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot20.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot19.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot18.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot17.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot16.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot15.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot14.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot13.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot12.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot11.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot10.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot9.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot8.jpg" />
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot2.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot7.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/joke1.jpg" /><img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot29.jpg" />
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot51.jpg" alt="2023-01-08<br>截圖自媽媽的某客戶 LINE 個人檔案，跟我有同款蘿蔔（好想收購……">
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot52.jpg" alt="2023-09-18<br>IKEA 小家具">
</div>

---

{{< note >}}
8/28 更新：以下整理舊檔案中，有關小蘿蔔的照片。這些是我以前從網路上存下來的，以圖搜圖都找不到，看來早已堙滅在歲月當中了！若有版權問題請來信告知！
{{< /note >}}

<div class="gallery"> 

<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot38.jpg" />
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot39.jpg" />
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot40.jpg" />
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot41.jpg" />
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot43.jpg" />
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot44.jpg" />
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot45.jpg" />
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot42.jpg" />
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot46.jpg" />
<img src="https://pub-cbe0ce0485dd4255ac47a58d28e50e0d.r2.dev/carrot47.jpg" alt="補一張紅蘿蔔的好朋友——花椰菜！"/>
</div>

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fancyapps/ui@5.0/dist/fancybox/fancybox.css" />
<script src="https://cdn.jsdelivr.net/npm/@fancyapps/ui@5.0/dist/fancybox/fancybox.umd.js"></script>

<script>
document.addEventListener("DOMContentLoaded", function() {
  // 1. 自動幫 .gallery 裡面的圖片包裹 <a> 標籤，並設定 Fancybox 屬性
  document.querySelectorAll('.gallery img').forEach(img => {
    const a = document.createElement('a');
    a.dataset.fancybox = "gallery";
    a.href = img.src;
    
    // 讓包裹圖片的 <a> 標籤不會影響 CSS Grid 排版
    a.style.display = "block";
    a.style.width = "100%";
    a.style.height = "100%";

    img.parentNode.insertBefore(a, img);
    a.appendChild(img);
  });

  // 2. 綁定 Fancybox
  Fancybox.bind('[data-fancybox="gallery"]', {
    // 這裡可以自訂 Fancybox 的放大效果，例如放大後自動填滿螢幕
    Images: {
      Panzoom: {
        maxScale: 2,
      },
    },
    Toolbar: {
      display: {
        left: ["infobar"],
        middle: [],
        right: ["slideshow", "fullscreen", "thumbs", "close"],
      },
    },
  });
});
</script>