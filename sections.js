document.querySelectorAll(".swerve-intro__player").forEach((player) => {
  const video = player.querySelector("video");
  const play = player.querySelector(".swerve-intro__play");
  const failure = player.querySelector(".swerve-intro__media-error");

  video.controls = false;
  play.hidden = false;

  play.addEventListener("click", async () => {
    play.disabled = true;
    try {
      await video.play();
      video.controls = true;
      play.hidden = true;
      video.focus();
    } catch {
      video.controls = true;
      play.hidden = true;
      failure.hidden = false;
      video.focus();
    } finally {
      play.disabled = false;
    }
  });

  video.addEventListener("error", () => {
    failure.hidden = false;
  });
});
