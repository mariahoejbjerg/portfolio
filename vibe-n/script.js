const screens = [...document.querySelectorAll("[data-screen]")];
const navigationLinks = [...document.querySelectorAll("[data-view-link]")];
const validViews = new Set(screens.map((screen) => screen.dataset.screen));

function getViewFromHash() {
  const requestedView = window.location.hash.slice(1);
  return validViews.has(requestedView) ? requestedView : "home";
}

function showView(view) {
  screens.forEach((screen) => {
    const isCurrent = screen.dataset.screen === view;
    screen.hidden = !isCurrent;
    screen.classList.toggle("is-active", isCurrent);
  });

  navigationLinks.forEach((link) => {
    const isCurrent = link.dataset.viewLink === view;
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  window.scrollTo({ top: 0, behavior: "auto" });
}

function navigateTo(view) {
  if (window.location.hash === `#${view}`) {
    showView(view);
    return;
  }

  window.location.hash = view;
}

navigationLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    navigateTo(link.dataset.viewLink);
  });
});

document.querySelectorAll("[data-back]").forEach((button) => {
  button.addEventListener("click", () => navigateTo("home"));
});

document.querySelectorAll("[data-scroll-target]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

window.addEventListener("hashchange", () => showView(getViewFromHash()));

showView(getViewFromHash());
