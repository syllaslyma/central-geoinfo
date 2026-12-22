(() => {
  const menuButton = document.querySelector(".menu-button");
  const menu = document.querySelector(".site-nav");

  if (menuButton && menu) {
    const menuLabel = menuButton.querySelector("[data-menu-label]");
    const mobile = window.matchMedia("(max-width: 64rem)");
    const setMenu = (open) => {
      menuButton.setAttribute("aria-expanded", String(open));
      menuLabel.textContent = open ? "Fechar" : "Menu";
      menu.classList.toggle("is-open", open);
    };

    document.documentElement.classList.add("js");
    menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") === "false"));
    menu.addEventListener("click", (event) => {
      if (mobile.matches && event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
      }
    });
    mobile.addEventListener("change", () => setMenu(false));
  }

  const contact = window.centralGeoinfo ?? {};
  const email = typeof contact.email === "string" ? contact.email.trim() : "";
  const emailHref = /^[^\s@<>"?&]+@[^\s@<>"?&]+\.[^\s@<>"?&]+$/.test(email) ? `mailto:${email}` : "";
  const channelHref = (value, domain) => {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const address = new URL(value);
      const matchesDomain = address.hostname === domain || address.hostname === `www.${domain}`;
      return address.protocol === "https:" && matchesDomain && !address.username && !address.password ? address.href : "";
    } catch {
      return "";
    }
  };

  const channels = {
    email: emailHref,
    instagram: channelHref(contact.instagram, "instagram.com"),
    github: channelHref(contact.github, "github.com"),
  };

  let available = false;
  for (const link of document.querySelectorAll("[data-channel]")) {
    const href = channels[link.dataset.channel];
    if (!href) continue;
    link.href = href;
    link.hidden = false;
    available = true;
  }
  const pending = document.querySelector("[data-contact-pending]");
  if (pending) pending.hidden = available;
})();
