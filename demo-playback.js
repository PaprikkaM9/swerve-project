const demoReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const demoPlayback = new Map();
const demoVisibility = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    demoPlayback.get(entry.target).setVisible(entry.intersectionRatio >= 0.25);
  }
}, { threshold: 0.25 });

for (const video of document.querySelectorAll("#visualizations video")) {
  let visible = false;
  let pausedByUser = false;
  let pausedByPage = false;

  function pauseForPage() {
    if (!video.paused) {
      pausedByPage = true;
      video.pause();
    }
  }

  function updatePlayback() {
    if (!visible || document.hidden) {
      pauseForPage();
    } else if (!demoReduceMotion.matches && !pausedByUser && video.paused) {
      // Playback policies can still block autoplay. Controls remain available.
      video.play().catch(() => {});
    }
  }

  video.addEventListener("play", () => { pausedByUser = false; });
  video.addEventListener("pause", () => {
    if (!pausedByPage && visible && !document.hidden) pausedByUser = true;
    pausedByPage = false;
  });

  demoPlayback.set(video, {
    setVisible(inView) {
      visible = inView;
      updatePlayback();
    },
    updatePlayback,
    pauseForPage,
  });
  demoVisibility.observe(video);
}

document.addEventListener("visibilitychange", () => {
  for (const playback of demoPlayback.values()) playback.updatePlayback();
});

demoReduceMotion.addEventListener("change", () => {
  for (const playback of demoPlayback.values()) {
    if (demoReduceMotion.matches) {
      playback.pauseForPage();
    } else {
      playback.updatePlayback();
    }
  }
});
