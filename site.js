/* ================= BRAND SWAP — change these two lines only =================
   Every page loads this file; every [data-brand-name]/[data-brand-city]
   wordmark across the whole site updates from here. */
const BRAND_NAME = "ATELIER";        // ← client wordmark goes here
const BRAND_CITY = "Ottawa";
document.querySelectorAll("[data-brand-name]").forEach(el => el.textContent = BRAND_NAME);
document.querySelectorAll("[data-brand-city]").forEach(el => el.textContent = BRAND_CITY);
/* =========================================================================== */

/* sticky nav background on scroll */
const header = document.querySelector("header");
addEventListener("scroll", () => {
  header.classList.toggle("scrolled", scrollY > 40);
}, {passive:true});
if (scrollY > 40) header.classList.add("scrolled");

/* pages without a tall hero want the solid nav immediately */
if (document.body.dataset.solidNav === "true") header.classList.add("scrolled");

/* close mobile menu when a link is tapped */
const menuBox = document.getElementById("menu");
if (menuBox) document.querySelectorAll(".nav-links a").forEach(a =>
  a.addEventListener("click", () => menuBox.checked = false));

/* scroll reveals */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
}, {threshold:.12});
document.querySelectorAll(".fade").forEach(el => io.observe(el));

/* booking form — front-end only; wire to backend/CRM later */
const bookingForm = document.querySelector("#bookingForm form");
if (bookingForm) bookingForm.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  if (!f.name.value.trim() || !f.phone.value.trim() || !f.room.value || !f.date.value){
    f.querySelectorAll("input,select").forEach(el=>{
      el.style.borderBottomColor = el.value ? "" : "var(--cherry)";
    });
    return;
  }
  document.getElementById("bookingForm").classList.add("sent");
});
