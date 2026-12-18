const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get("name").trim();
  const business = data.get("business").trim();
  const service = data.get("service");
  const details = data.get("details").trim();
  const message = [
    "Hello Softsubdigital, I would like to make a project enquiry.",
    `Name: ${name}`,
    business ? `Business: ${business}` : "",
    `Service: ${service}`,
    details ? `Project details: ${details}` : ""
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/2349126459668?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
