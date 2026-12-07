// Behaviour for FAQ.astro. The HTML ships every answer open (readable without JS);
// here they close, then open one at a time. The height change is a CSS grid-rows transition.
document.querySelectorAll<HTMLElement>("[data-faq]").forEach((root) => {
  const items = Array.from(root.querySelectorAll<HTMLElement>(".faq-item"));
  const setOpen = (item: HTMLElement, open: boolean) => {
    item.classList.toggle("is-open", open);
    item.querySelector("button")?.setAttribute("aria-expanded", String(open));
  };
  items.forEach((item) => {
    setOpen(item, false);
    item.querySelector("button")?.addEventListener("click", () => {
      const wasOpen = item.classList.contains("is-open");
      items.forEach((o) => o !== item && setOpen(o, false));
      setOpen(item, !wasOpen);
    });
  });
});

export {};
