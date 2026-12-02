// PERSONALISE THIS FILE BEFORE PUBLISHING.
// Replace the example values with your real public profile URLs and contact details.
const profile = {
  linkedin: "https://www.linkedin.com/in/rhithick-krishnan-34b681264/",
  github: "https://github.com/cyberdood33",
  tryhackme: "https://tryhackme.com/p/rhithickkrish?utm_campaign=social_share&utm_medium=social&utm_content=profile&cardVersion=226ecbd300e8&utm_source=copy&share_date=2026-12-02&sharerId=640b73ed81a61800614b57af",
  email: "rhithickkrishnan4@gmail.com"
};

document.getElementById("linkedin-link").href = profile.linkedin;
document.getElementById("github-link").href = profile.github;
document.getElementById("thm-link").href = profile.tryhackme;
document.getElementById("email-link").href = `mailto:${profile.email}`;
document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
  link.href = `mailto:${profile.email}`;
});
document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
