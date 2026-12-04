// Spotify player expand / collapse
document.addEventListener("DOMContentLoaded", () => {
  const player = document.getElementById("spotifyPlayer");
  const toggle = document.getElementById("spotifyToggle");

  if (!player || !toggle) return;

  toggle.addEventListener("click", () => {
    const collapsed = player.classList.toggle("is-collapsed");

    toggle.textContent = collapsed ? "⌃" : "⌄";
    toggle.setAttribute("aria-expanded", String(!collapsed));
    toggle.setAttribute(
      "aria-label",
      collapsed ? "Expand player" : "Minimize player"
    );
  });
});

// Hide the floating Spotify player when the footer enters view
document.addEventListener("DOMContentLoaded", () => {
  const player = document.getElementById("spotifyPlayer");
  const footer = document.querySelector("footer");

  if (!player || !footer) return;

  const footerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        player.classList.toggle("is-footer-visible", entry.isIntersecting);
      });
    },
    { threshold: 0.1 }
  );

  footerObserver.observe(footer);
});

// Platform directory search and filters
document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("platformSearch");
  const region = document.getElementById("regionFilter");
  const type = document.getElementById("typeFilter");
  const count = document.getElementById("platformCount");
  const groups = [...document.querySelectorAll(".platform-group")];

  if (!search || !region || !type || !count || !groups.length) return;

  function updateDirectory() {
    const query = search.value.trim().toLowerCase();
    let visibleCount = 0;

    groups.forEach((group) => {
      const regionMatches =
        region.value === "all" || group.dataset.region === region.value;
      let visibleInGroup = 0;

      group.querySelectorAll(".platform-card").forEach((card) => {
        const name = (
          (card.dataset.name || "") + " " +
          (card.querySelector("h4")?.textContent || "")
        ).toLowerCase();

        const matches =
          regionMatches &&
          name.includes(query) &&
          (type.value === "all" || card.dataset.type === type.value);

        card.style.display = matches ? "" : "none";

        if (matches) {
          visibleCount++;
          visibleInGroup++;
        }
      });

      group.style.display = visibleInGroup ? "" : "none";
    });

    count.textContent = `Showing ${visibleCount} platforms`;
  }

  search.addEventListener("input", updateDirectory);
  region.addEventListener("change", updateDirectory);
  type.addEventListener("change", updateDirectory);
  updateDirectory();
});

// Translation Lab modal
document.addEventListener("DOMContentLoaded", () => {
  const trigger = document.getElementById("translationEasterEgg");
  const dialog = document.getElementById("translationLab");
  const closeButton = document.getElementById("translationLabClose");

  if (!trigger || !dialog || !closeButton || typeof dialog.showModal !== "function") return;

  trigger.addEventListener("click", () => {
    dialog.showModal();
    closeButton.focus();
  });

  closeButton.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => trigger.focus());
});
