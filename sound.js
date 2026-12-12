// Reuse the media element the visitor enabled, including for hover-triggered clips.
window.sceneSound = (() => {
  const button = document.getElementById('soundBtn');
  const label = document.getElementById('soundState');
  const player = new Audio('audio/carol.mp3');
  player.preload = 'none';
  let track = 'carol', enabled = false, generation = 0, position = 0;

  function show(text, playing) {
    label.textContent = text;
    button.setAttribute('aria-pressed', String(playing));
    button.setAttribute('aria-label', text + (playing ? ' — mute' : ' — enable music and voices'));
  }
  function stop(text) {
    ++generation;
    enabled = false;
    player.pause();
    show(text, false);
  }
  let waitingForGesture = false;
  function play(name, offset = 0, autoplay = false) {
    const id = ++generation;
    if (track !== name) player.src = `audio/${name}.mp3`;
    track = name;
    player.loop = name === 'carol';
    player.currentTime = offset;
    player.play().then(() => {
      if (id === generation) show('Sound on', true);
    }).catch(error => {
      if (id !== generation) return;
      if (autoplay && error.name === 'NotAllowedError') {
        stop('Tap for sound');
        waitingForGesture = true;
        return;
      }
      console.warn('Audio playback failed:', name, error);
      stop('Audio failed · retry');
    });
  }
  function start(autoplay = false) {
    waitingForGesture = false;
    enabled = true;
    position = 0;
    show('Starting…', false);
    play('carol', 0, autoplay);
  }
  function toggle() {
    if (enabled) stop('Sound off');
    else start();
  }
  window.addEventListener('click', e => {
    if (waitingForGesture && !button.contains(e.target)) start();
  });
  button.addEventListener('click', toggle);
  window.addEventListener('keydown', e => {
    if (!e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'm') {
      e.preventDefault(); toggle();
    }
  });
  player.addEventListener('ended', () => {
    if (enabled && track !== 'carol' && player.ended) play('carol', position);
  });
  player.addEventListener('error', () => {
    if (enabled && player.error) stop('Audio failed · retry');
    if (player.error) track = ''; // Reload the source on the next click.
  });
  start(true);
  return {
    greet(name) {
      if (!enabled || player.paused || track !== 'carol') return false;
      position = player.currentTime;
      play(name);
      return true;
    },
    get santaTalking() { return enabled && track === 'santa' && !player.paused; }
  };
})();
