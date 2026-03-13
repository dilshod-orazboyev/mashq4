// 1. Sichqoncha harakatini butun ekran bo'ylab kuzatish
document.addEventListener('mousemove', (e) => {
  // 2. Sichqonchaning X va Y koordinatalarini foizga o'tkazish
  const x = Math.round((e.clientX / window.innerWidth) * 100);
  const y = Math.round((e.clientY / window.innerHeight) * 100);

  // 3. Fon rangini (Linear Gradient) dinamik yangilash
  document.body.style.background = `linear-gradient(${x}deg, #ff9a9e ${y}%, #fecfef 100%)`;
  
  // 4. Ma'lumotni ekranda ko'rsatish
  document.body.innerHTML = `<h1 style="color:white; text-align:center; margin-top:40vh;">
    Burchak: ${x}° | Pozitsiya: ${y}%
  </h1>`;
});

// 5. Boshlang'ich stilni o'rnatish
document.body.style.height = "100vh";
