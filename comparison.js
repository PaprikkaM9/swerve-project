for (const example of document.querySelectorAll(".swerve-compare__case")) {
  const video = example.querySelector("video");
  const play = example.querySelector(".swerve-compare__play");
  const press = example.querySelector(".swerve-compare__press");
  const timeline = example.querySelector(".swerve-compare__timeline");
  const ruler = example.querySelector('input[type="range"]');
  const clock = example.querySelector(".swerve-compare__clock");
  const transport = example.querySelector(".swerve-compare__transport");
  const error = example.querySelector(".swerve-compare__error");
  const title = example.querySelector("h3").textContent.trim();
  const fps = Number(example.dataset.fps);
  const pressFrame = Number(example.dataset.pressFrame);
  const lastFrame = Number(example.dataset.frames) - 1;
  ruler.max = lastFrame;
  transport.hidden = false;
  video.controls = false;
  video.preload = "metadata";
  timeline.style.setProperty("--press-position", (100 * pressFrame / lastFrame) + "%");

  const showFrame = (frame) => {
    const fromPress = (frame - pressFrame) / fps;
    const time = Math.abs(fromPress).toFixed(2);
    if (!ruler.matches(":active")) ruler.value = frame;
    timeline.style.setProperty("--progress", (100 * frame / lastFrame) + "%");
    ruler.setAttribute("aria-valuetext", frame === pressFrame ? "Key press" : `${time} seconds ${fromPress < 0 ? "before" : "after"} key press`);
    clock.textContent = (fromPress < 0 ? "−" : fromPress > 0 ? "+" : "") + time + " s";
    example.dataset.phase = fromPress < 0 ? "before" : "after";
  };

  const updateTime = (seconds = video.currentTime) => {
    showFrame(Math.max(0, Math.min(lastFrame, Math.floor(seconds * fps + 0.001))));
  };

  const seek = (frame) => {
    video.currentTime = (frame + 0.05) / fps;
    showFrame(frame);
  };

  const updatePlay = () => {
    const playing = !video.paused && !video.ended;
    const label = playing ? "Pause" : "Play";
    play.dataset.playing = playing;
    play.setAttribute("aria-label", `${label} ${title}`);
  };

  const showError = () => {
    error.hidden = false;
    video.controls = true;
    transport.hidden = true;
  };

  play.addEventListener("click", async () => {
    if (!video.paused && !video.ended) {
      video.pause();
      return;
    }
    try {
      if (video.ended) seek(0);
      await video.play();
    } catch (reason) {
      if (reason.name !== "AbortError") showError();
    }
  });

  press.addEventListener("click", () => seek(pressFrame));
  ruler.addEventListener("input", () => seek(Number(ruler.value)));
  video.addEventListener("seeked", () => updateTime());
  if ("requestVideoFrameCallback" in video) {
    const updateVideoFrame = (_, { mediaTime }) => {
      updateTime(mediaTime);
      video.requestVideoFrameCallback(updateVideoFrame);
    };
    video.requestVideoFrameCallback(updateVideoFrame);
  } else {
    video.addEventListener("timeupdate", () => updateTime());
  }
  video.addEventListener("play", updatePlay);
  video.addEventListener("pause", updatePlay);
  video.addEventListener("ended", updatePlay);
  video.addEventListener("error", showError);
  showFrame(0);
}
