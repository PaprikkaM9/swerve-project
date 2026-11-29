const pageNavigation = document.querySelector(".swerve-nav");
const pageCover = document.querySelector(".swerve-hero");
let coverObserver;

function observeNavigationSurface() {
  coverObserver?.disconnect();
  const nav = pageNavigation.getBoundingClientRect();
  const midpoint = Math.round(nav.top + nav.height / 2);

  const updateNavigationSurface = () => {
    const onPaper = pageCover.getBoundingClientRect().bottom <= midpoint;
    pageNavigation.classList.toggle("swerve-nav--on-paper", onPaper);
  };

  updateNavigationSurface();
  coverObserver = new IntersectionObserver(updateNavigationSurface, {
    rootMargin: `-${midpoint}px 0px 0px 0px`,
  });
  coverObserver.observe(pageCover);
}

observeNavigationSurface();
window.addEventListener("resize", observeNavigationSurface);
