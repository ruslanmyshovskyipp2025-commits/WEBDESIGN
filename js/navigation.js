document.querySelectorAll(".site-header").forEach((header) => {
  const toggle = header.querySelector(".menu-toggle");
  const navigation = header.querySelector(".header-navigation");
  const headerContent = header.querySelector(".header-content");

  if (!toggle || !navigation || !headerContent) {
    return;
  }

  const setMenuOpen = (isOpen) => {
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Закрити меню" : "Меню");
    navigation.classList.toggle("is-open", isOpen);
    headerContent.classList.toggle("menu-open", isOpen);
  };

  toggle.addEventListener("click", () => {
    setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      toggle.focus();
    }
  });
});

(() => {
  let button = document.getElementById("scroll-to-top");
  if (!button) {
    button = document.createElement("button");
    button.type = "button";
    button.id = "scroll-to-top";
    button.setAttribute("aria-label", "Повернутися нагору");

    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("fill", "none");
    icon.setAttribute("stroke", "currentColor");
    icon.setAttribute("stroke-width", "2");
    icon.setAttribute("stroke-linecap", "round");
    icon.setAttribute("stroke-linejoin", "round");
    icon.setAttribute("aria-hidden", "true");
    icon.setAttribute("focusable", "false");

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "m18 15-6-6-6 6M12 9v12");
    icon.append(path);
    button.append(icon);
    document.body.append(button);
  }

  button.classList.add(
    "fixed", "bottom-5", "right-5", "sm:bottom-6", "sm:right-6", "z-40",
    "w-11", "h-11", "rounded-full", "border", "border-[#DED3C7]",
    "bg-[#FFFDF9]", "text-[#2B211C]", "shadow-md", "hover:bg-[#C86445]",
    "hover:border-[#C86445]", "hover:text-[#FFFDF9]", "focus-visible:outline-none",
    "focus-visible:ring-2", "focus-visible:ring-[#C86445]",
    "opacity-0", "pointer-events-none", "translate-y-2"
  );
  button.setAttribute("tabindex", "-1");
  button.setAttribute("aria-hidden", "true");

  const updateVisibility = () => {
    const isVisible = window.scrollY > 300;
    button.classList.toggle("opacity-0", !isVisible);
    button.classList.toggle("pointer-events-none", !isVisible);
    button.classList.toggle("translate-y-2", !isVisible);
    button.classList.toggle("opacity-100", isVisible);
    button.classList.toggle("pointer-events-auto", isVisible);
    button.classList.toggle("translate-y-0", isVisible);
    button.setAttribute("tabindex", isVisible ? "0" : "-1");
    button.setAttribute("aria-hidden", String(!isVisible));
  };

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();

  button.addEventListener("click", () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    window.scrollTo({ top: 0, behavior });
  });
})();
