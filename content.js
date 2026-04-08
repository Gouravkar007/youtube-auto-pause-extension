// Variable to track if our extension was the one that paused the video
let autoPaused = false;

document.addEventListener("visibilitychange", () => {
  // Find the video element on the YouTube page
  const video = document.querySelector("video");

  if (video) {
    if (document.hidden) {
      // If you switch away and the video is playing, pause it
      if (!video.paused) {
        video.pause();
        autoPaused = true;
      }
    } else {
      // If you switch back and our extension paused it, resume playing
      if (autoPaused) {
        video.play();
        autoPaused = false;
      }
    }
  }
});
