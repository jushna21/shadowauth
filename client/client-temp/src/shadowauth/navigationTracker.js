let pages = [];

export function trackNavigation(page) {
  pages.push({
    page,
    time: Date.now()
  });
}

export function getNavigationData() {
  return pages.splice(0);
}
