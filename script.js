const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const cover = document.getElementById('cover');
const progress = document.getElementById('progress');
const volume = document.getElementById('volume');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const playlistEl = document.getElementById('playlist-items');

// ✅ Online hosted songs (no download needed!)
const songs = [
  {
    title: 'Chill Lofi Beat',
    artist: 'SoundHelix',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/music1/300/300'
  },
  {
    title: 'Mellow Groove',
    artist: 'SoundHelix',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/music2/300/300'
  },
  {
    title: 'Night Drive',
    artist: 'SoundHelix',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/music3/300/300'
  }
];

let songIndex = 0;
let isPlaying = false;

// Build playlist UI
function buildPlaylist() {
  playlistEl.innerHTML = '';
  songs.forEach((song, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="num">${i + 1}</span> ${song.title} — ${song.artist}`;
    li.addEventListener('click', () => {
      songIndex = i;
      loadSong(songs[songIndex]);
      playSong();
    });
    playlistEl.appendChild(li);
  });
}

function updatePlaylistActive() {
  document.querySelectorAll('#playlist-items li').forEach((li, i) => {
    li.classList.toggle('active', i === songIndex);
  });
}

function loadSong(song) {
  title.innerText = song.title;
  artist.innerText = song.artist;
  audio.src = song.src;
  cover.src = song.cover;
  cover.classList.remove('playing');
  updatePlaylistActive();
}

function playSong() {
  isPlaying = true;
  playBtn.innerHTML = '<i class="fas fa-pause"></i>';
  cover.classList.add('playing');
  audio.play();
}

function pauseSong() {
  isPlaying = false;
  playBtn.innerHTML = '<i class="fas fa-play"></i>';
  cover.classList.remove('playing');
  audio.pause();
}

playBtn.addEventListener('click', () => (isPlaying ? pauseSong() : playSong()));

function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

// Progress bar update
audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    const pct = (audio.currentTime / audio.duration) * 100;
    progress.value = pct;

    const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    currentTimeEl.innerText = fmt(audio.currentTime);
    durationEl.innerText = fmt(audio.duration);
  }
});

// Seek
progress.addEventListener('input', () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume
audio.volume = 0.8;
volume.addEventListener('input', () => {
  audio.volume = volume.value;
});

// Auto next
audio.addEventListener('ended', nextSong);

// Init
buildPlaylist();
loadSong(songs[songIndex]);
