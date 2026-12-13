(() => {
  const audio = document.getElementById('background-music');
  const playButton = document.getElementById('play-button');
  const currentTime = document.getElementById('music-time');
  const duration = document.getElementById('music-duration');
  const progress = document.getElementById('progress-fill');
  const progressTrack = document.getElementById('progress-track');

  if (!audio || !playButton) return;

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const setPlayingState = (isPlaying) => {
    playButton.classList.toggle('is-playing', isPlaying);
    playButton.setAttribute('aria-pressed', String(isPlaying));
    playButton.setAttribute('aria-label', isPlaying ? 'Pause background music' : 'Play background music');
  };

  playButton.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        await audio.play();
        setPlayingState(true);
      } catch (error) {
        setPlayingState(false);
        playButton.setAttribute('aria-label', 'Music could not start. Press to try again');
      }
    } else {
      audio.pause();
      setPlayingState(false);
    }
  });

  audio.addEventListener('loadedmetadata', () => {
    duration.textContent = formatTime(audio.duration);
  });

  audio.addEventListener('timeupdate', () => {
    currentTime.textContent = formatTime(audio.currentTime);
    const percent = Number.isFinite(audio.duration) && audio.duration > 0
      ? (audio.currentTime / audio.duration) * 100
      : 0;
    progress.style.width = `${percent}%`;
    progressTrack.setAttribute('aria-valuenow', String(Math.round(percent)));
  });

  audio.addEventListener('pause', () => setPlayingState(false));
  audio.addEventListener('play', () => setPlayingState(true));
  audio.addEventListener('error', () => {
    playButton.setAttribute('aria-label', 'Audio unavailable');
    playButton.disabled = true;
  });
})();
