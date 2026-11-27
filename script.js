// GANTI nomor WhatsApp dan username Instagram di bagian pengaturan ini.
const WHATSAPP_NUMBER = "6281234567890"; // Format: kode negara + nomor, tanpa tanda + atau spasi.
const INSTAGRAM_USERNAME = "username_instagram";

const message =
  "Halo Nail Studio! Saya ingin bertanya dan membuat appointment nail art. Apakah ada jadwal yang tersedia?";
const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

document.getElementById("bookingButton").href = "https://wa.me/6281547609330";
document.getElementById("locationButton").href =
  "https://maps.app.goo.gl/7JHvJkXwbBhzhJdp7";
document.getElementById("whatsappLink").href = "https://wa.me/6281547609330";
document.getElementById("instagramLink").href =
  `https://www.instagram.com/nailbydevie_/`;
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
