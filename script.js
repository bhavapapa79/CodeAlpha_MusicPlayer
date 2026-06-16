@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0d0d1a;
  font-family: 'Outfit', sans-serif;
  overflow: hidden;
}

.bg-blur {
  position: fixed;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, #7c3aed88 0%, #db277744 60%, transparent 100%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  filter: blur(80px);
  z-index: 0;
  animation: pulse 4s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.7; }
  50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
}

.player-card {
  position: relative;
  z-index: 1;
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 28px;
  padding: 32px 28px;
  width: 340px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  box-shadow: 0 0 60px rgba(123,58,237,0.2);
}

/* Album Art */
.album-art-wrap {
  position: relative;
  width: 180px;
  height: 180px;
}

.album-art {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid rgba(255,255,255,0.15);
  animation: spin 12s linear infinite;
  animation-play-state: paused;
  box-shadow: 0 0 30px rgba(123,58,237,0.5);
}

.album-art.playing {
  animation-play-state: running;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.vinyl-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #0d0d1a;
  border: 3px solid rgba(255,255,255,0.2);
  pointer-events: none;
}

/* Song Info */
.song-info {
  text-align: center;
}

.song-title {
  color: #fff;
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.3px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 280px;
}

.song-artist {
  color: #a78bfa;
  font-size: 0.88rem;
  font-weight: 400;
  margin-top: 4px;
}

/* Progress */
.progress-section {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}

.progress-section span {
  color: #a78bfa;
  font-size: 0.75rem;
  min-width: 32px;
}

#progress {
  flex: 1;
  -webkit-appearance: none;
  appearance: none;
  height: 4px;
  border-radius: 4px;
  background: rgba(255,255,255,0.15);
  outline: none;
  cursor: pointer;
}

#progress::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #7c3aed;
  box-shadow: 0 0 6px #7c3aed;
  cursor: pointer;
}

/* Controls */
.controls {
  display: flex;
  align-items: center;
  gap: 24px;
}

.controls button {
  background: none;
  border: none;
  color: #fff;
  font-size: 1.2rem;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.2s, transform 0.2s;
}

.controls button:hover {
  opacity: 1;
  transform: scale(1.1);
}

.play-btn {
  background: linear-gradient(135deg, #7c3aed, #db2777) !important;
  border: none !important;
  width: 60px !important;
  height: 60px !important;
  border-radius: 50% !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  font-size: 1.3rem !important;
  color: #fff !important;
  opacity: 1 !important;
  box-shadow: 0 0 20px rgba(123,58,237,0.5) !important;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s !important;
}

.play-btn:hover {
  transform: scale(1.08) !important;
  box-shadow: 0 0 30px rgba(123,58,237,0.8) !important;
}

/* Volume */
.volume-section {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
}

.volume-section i {
  color: #a78bfa;
  font-size: 0.85rem;
}

#volume {
  flex: 1;
  -webkit-appearance: none;
  appearance: none;
  height: 4px;
  border-radius: 4px;
  background: rgba(255,255,255,0.15);
  outline: none;
  cursor: pointer;
}

#volume::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #db2777;
  cursor: pointer;
}

/* Playlist */
.playlist {
  width: 100%;
}

.playlist-label {
  color: rgba(255,255,255,0.4);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-bottom: 10px;
}

#playlist-items {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 120px;
  overflow-y: auto;
}

#playlist-items li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.2s;
  color: rgba(255,255,255,0.6);
  font-size: 0.85rem;
}

#playlist-items li:hover {
  background: rgba(255,255,255,0.08);
  color: #fff;
}

#playlist-items li.active {
  background: rgba(123,58,237,0.25);
  color: #a78bfa;
  font-weight: 600;
}

#playlist-items li .num {
  color: rgba(255,255,255,0.3);
  font-size: 0.75rem;
  min-width: 18px;
}

#playlist-items li.active .num {
  color: #7c3aed;
}
