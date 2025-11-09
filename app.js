const player = document.getElementById('player');
const playBtn = document.querySelector('.play-btn');
const pauseBtn = document.querySelector('.pause-btn');
const progress = document.querySelector('.progress');

playBtn.addEventListener('click', () => {
  player.play();
});

pauseBtn.addEventListener('click', () => {
  player.pause();
});

player.addEventListener('timeupdate', () => {
  const percent = (player.currentTime / player.duration) * 100;
  progress.style.width = percent + '%';
});