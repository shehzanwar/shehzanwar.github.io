// src/lib/transitions.ts
// Shared-element naming for project titles. Only the project being opened or left is
// named, and only while it is on screen, so nothing else flies across the page.

const slugOf = (url: URL) => url.pathname.match(/^\/projects\/([^/]+)/)?.[1];

function nameTitle(slug: string | undefined) {
  for (const el of document.querySelectorAll<HTMLElement>('[data-project-title]')) {
    const { top, bottom } = el.getBoundingClientRect();
    const match = el.dataset['projectTitle'] === slug && bottom > 0 && top < window.innerHeight;
    el.style.viewTransitionName = match ? 'project-title' : '';
  }
}

export function navigateTitles() {
  let slug: string | undefined;
  document.addEventListener('astro:before-preparation', (e) => {
    slug = slugOf(e.to) ?? slugOf(e.from);
  });
  document.addEventListener('astro:after-preparation', () => nameTitle(slug));
  document.addEventListener('astro:after-swap', () => nameTitle(slug));
}
