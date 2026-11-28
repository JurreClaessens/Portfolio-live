// Contactformulier: de site heeft geen eigen server, dus het bericht wordt
// klaargezet in het e-mailprogramma van de bezoeker via een mailto-link.
const CONTACT_EMAIL = "jurre.claessens@student.ap.be";

const form = document.getElementById("contact-form");
const statusText = document.getElementById("contact-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get("name").trim();
  const email = data.get("email").trim();
  const subject = data.get("subject").trim();
  const message = data.get("message").trim();

  if (!name || !email || !subject || !message) {
    statusText.textContent = "Vul alle velden in voor je het bericht verstuurt.";
    return;
  }

  const body = `${message}\n\n${name}\n${email}`;
  const mailto =
    `mailto:${CONTACT_EMAIL}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;
  statusText.textContent =
    "Je e-mailprogramma wordt geopend met je bericht. Verstuur het daar om het af te ronden.";
  form.reset();
});
