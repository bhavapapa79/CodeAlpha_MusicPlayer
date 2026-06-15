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

// Song Data
const songs = [
    { name: 'song1', title: 'Song One Title', artist: 'Artist One', cover: 'cover1.jpg' },
    { name: 'song2', title: 'Song Two Title', artist: 'Artist Two', cover: 'cover2.jpg' }
];

let songIndex = 0;
let isPlaying = false;

loadSong(songs[songIndex]);

function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = `${song.name}.mp3`;
    cover.src = song.cover;
}

function playSong() {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    audio.play();
}

function pauseSong() {
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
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

audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.value = progressPercent;

        let curMins = Math.floor(audio.currentTime / 60);
        let curSecs = Math.floor(audio.currentTime % 60);
        let durMins = Math.floor(audio.duration / 60);
        let durSecs = Math.floor(audio.duration % 60);

        if (curSecs < 10) curSecs = `0${curSecs}`;
        if (durSecs < 10) durSecs = `0${durSecs}`;

        currentTimeEl.innerText = `${curMins}:${curSecs}`;
        durationEl.innerText = `${durMins}:${durSecs}`;
    }
});

progress.addEventListener('input', () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener('input', () => {
    audio.volume = volume.value;
});

audio.addEventListener('ended', nextSong);
      
