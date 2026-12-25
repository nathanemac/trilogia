function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function renderConcerts() {
  const list = document.getElementById("concert-list");
  // en-CA formate en AAAA-MM-JJ, selon le fuseau du visiteur
  const today = new Date().toLocaleDateString("en-CA");
  const upcoming = CONCERTS.filter((c) => c.date >= today).sort((a, b) => a.date.localeCompare(b.date));

  for (const concert of upcoming) {
    const [year, month, day] = concert.date.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    const badge = element("time", "date");
    badge.dateTime = concert.date;
    badge.append(
      element("strong", "", String(day)),
      element("span", "", date.toLocaleDateString("fr-FR", { month: "short", year: "numeric" })),
    );

    const info = element("div");
    info.append(element("p", "", concert.lieu), element("p", "details", concert.ville));

    const item = element("li");
    item.append(badge, info, element("span", "details", concert.heure));
    list.append(item);
  }

  document.getElementById("no-concert").hidden = upcoming.length > 0;
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const button = form.querySelector("button");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    button.disabled = true;
    status.textContent = "Envoi en cours…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        const details = await response.json().catch(() => null);
        const reason = details?.errors?.map(error => error.message).filter(Boolean).join(" ") || details?.error;
        status.textContent = `Formspree a refusé l’envoi (${response.status}). ${reason || "Merci de réessayer plus tard."}`;
        return;
      }
      form.reset();
      status.textContent = "Merci, votre message a été transmis au service de contact.";
    } catch {
      status.textContent = "Impossible de confirmer l’envoi auprès de Formspree. Votre texte est conservé pour réessayer.";
    } finally {
      button.disabled = false;
    }
  });
}

// Un seul morceau à la fois ("play" ne remonte pas, d'où la phase de capture)
document.addEventListener("play", (event) => {
  for (const audio of document.querySelectorAll("audio")) {
    if (audio !== event.target) audio.pause();
  }
}, true);

document.getElementById("year").textContent = new Date().getFullYear();
renderConcerts();
setupContactForm();
