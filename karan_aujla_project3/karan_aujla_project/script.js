const albums = [
  { id: 'bac', title: 'BacTHAfucUP', year: 2021, type: 'Studio album', tracks: [
    {title:'Chu Gon Do?', time:'3:40'},
    {title:'Click That B Kickin It', time:'3:10'}
  ], credits:{producer:'Tru Skool'} },
  { id: 'mm', title: 'Making Memories', year: 2023, type: 'Album (with Ikky)', tracks:[
    {title:'For a Reason',time:'3:25'},
    {title:'On Top',time:'3:55'}
  ], credits:{producer:'Ikky'} },
  { id: 'sd', title: 'Street Dreams', year: 2024, type: 'Collab album (with Divine)', tracks:[
    {title:'Goin\' Off',time:'3:30'},
    {title:'Wavy',time:'3:05'}
  ], credits:{producer:'Various'} }
];


const hitTracks = [
  {title: 'Hint', year: 2022, duration: '3:12', album: 'Single', views: '150M+'},
  {title: 'Courtside', year: 2023, duration: '2:58', album: 'Single', views: '120M+'},
  {title: '2 AM', year: 2023, duration: '3:05', album: 'Single', views: '200M+'},
  {title: 'Tauba Tauba', year: 2024, duration: '3:15', album: 'Single', views: '80M+'},
  {title: 'MF\'n Gabru', year: 2022, duration: '2:45', album: 'Single', views: '90M+'}
];


const tours = [
  {date: '2026-01-15', venue: 'Royal Albert Hall', city: 'London, UK', country: 'UK', tickets: 'ticket.html'},
  {date: '2026-02-07', venue: 'Madison Square Garden', city: 'New York, USA', country: 'USA', tickets: 'ticket.html'},
  {date: '2026-02-20', venue: 'The Forum', city: 'Los Angeles, USA', country: 'USA', tickets: 'ticket.html'},
  {date: '2026-03-05', venue: 'Nehru Stadium', city: 'New Delhi, IN', country: 'India', tickets: 'ticket.html'},
  {date: '2026-03-18', venue: 'Rogers Arena', city: 'Vancouver, CA', country: 'Canada', tickets: 'ticket.html'}
];

const tourNotesByCountry = {
  'All Shows': 'Upcoming tour dates across all regions. Use the filters above to check for shows near you and see notes.',
  'UK': 'UK shows managed by [UK Promoter]. Age 14+. Doors open 2 hours before showtime.',
  'USA': 'US tour presented by [US Management]. Ticketmaster handles ticketing. All ages.',
  'India': 'India shows are special events. Age 16+. Contact Delhi management for collabs.',
  'Canada': 'Canadian dates by main management team. Check for local Punjabi support acts.'
};


const members = [
  {name:'Karan Aujla', role:'Lead artist, songwriter', initials:'KA', bio:'Primary artist and songwriter.'},
  {name:'Ikky', role:'Producer & collaborator', initials:'IK', bio:'Frequent collaborator and producer.'},
  {name:'Tru Skool', role:'Producer', initials:'TS', bio:'Worked on earlier album productions.'}
];

const gallery = [
  {id:1, src: 'aujla2.jpeg', alt: 'Karan Aujla promotional shot in studio'},
  {id:2, src: 'aujla3.jpeg', alt: 'Karan Aujla press photo'},
  {id:3, src: 'aujla4.jpeg', alt: 'Karan Aujla studio photo'}
];


const samples = [
  {title: 'Hint', artist: 'Karan Aujla', time: '3:12', src: 'hint.mp3'},
  {title: 'Courtside', artist: 'Karan Aujla', time: '2:58', src: 'courtside.mp3'},
  {title: '2 AM', artist: 'Karan Aujla', time: '3:05', src: '2am.mp3'},
  {title: 'Tauba Tauba', artist: 'Karan Aujla', time: '3:15', src: 'tauba-tauba.mp3'},
  {title: 'For a Reason', artist: 'Karan Aujla', time: '3:25', src: 'for-a-reason.mp3'}
];


function initDiscographyTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      tabContents.forEach(c => c.classList.remove('active'));
      document.getElementById(tab + '-tab').classList.add('active');
    });
  });
}

function renderAlbums() {
  const container = document.getElementById('albums-list');
  container.innerHTML = '';
  albums.forEach(a => {
    const el = document.createElement('article');
    el.className = 'album';
    el.innerHTML = `
      <div class="album-head">
        <div class="art">${a.id.toUpperCase()}</div>
        <div>
          <h3>${a.title}</h3>
          <div class="muted">${a.type} • ${a.year}</div>
        </div>
      </div>
    `;
    const ul = document.createElement('ul');
    ul.className = 'tracks';
    a.tracks.forEach(t => {
      const li = document.createElement('li');
      li.className = 'track';
      li.innerHTML = `<span>${t.title}</span><span class="sample-stub">${t.time}</span>`;
      ul.appendChild(li);
    });
    el.appendChild(ul);
    const credits = document.createElement('div');
    credits.className = 'small muted';
    credits.style.marginTop = '8px';
    credits.textContent = `Credits: ${a.credits?.producer || '—'}`;
    el.appendChild(credits);
    container.appendChild(el);
  });
}

function renderTracks() {
  const container = document.getElementById('tracks-list');
  container.innerHTML = '';
  hitTracks.forEach(track => {
    const el = document.createElement('article');
    el.className = 'track-item';
    el.innerHTML = `
      <div class="track-cover">${track.title.charAt(0)}</div>
      <div class="track-info">
        <h4>${track.title}</h4>
        <div class="track-meta">
          ${track.album} • ${track.year} • ${track.duration} • ${track.views}
        </div>
      </div>
    `;
    container.appendChild(el);
  });
}


function renderTourTable(countryFilter = 'All Shows') {
  const tbody = document.querySelector('#tour-table tbody');
  tbody.innerHTML = '';
  const filtered = countryFilter === 'All Shows'
    ? tours
    : tours.filter(t => t.country === countryFilter);

  updateTourNotes(countryFilter);

  if (!filtered.length) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td colspan="4" style="text-align:center;color:var(--muted);padding:40px 0;">No upcoming shows found for ${countryFilter}.</td>`;
    tbody.appendChild(tr);
    return;
  }

  filtered.forEach(t => {
    const tr = document.createElement('tr');
    const date = new Date(t.date);
    tr.innerHTML = `
      <td>${date.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})}</td>
      <td>${t.venue}</td>
      <td>${t.city}</td>
      <td>${t.tickets ? `<a class="ticket" href="${t.tickets}" target="_blank" rel="noopener">Buy tickets</a>` : '<span class="small muted">TBA</span>'}</td>
    `;
    tbody.appendChild(tr);
  });
}

function updateTourNotes(countryFilter) {
  const el = document.getElementById('tour-notes-content');
  if (el) el.textContent = tourNotesByCountry[countryFilter] || tourNotesByCountry['All Shows'];
}

function renderTourFilters() {
  const container = document.getElementById('tour-filters');
  if (!container) return;
  const countries = ['All Shows', ...new Set(tours.map(t => t.country))];
  countries.forEach((country, idx) => {
    const btn = document.createElement('button');
    btn.className = 'tour-filter-btn';
    btn.textContent = country;
    if (!idx) btn.classList.add('active');
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tour-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTourTable(country);
    });
    container.appendChild(btn);
  });
}


function renderMembers() {
  const c = document.getElementById('members-list');
  c.innerHTML = '';
  members.forEach(m => {
    const a = document.createElement('article');
    a.className = 'member';
    a.innerHTML = `
      <div class="avatar">${m.initials}</div>
      <div>
        <div class="name">${m.name}</div>
        <div class="role">${m.role}</div>
        <div class="muted" style="margin-top:8px">${m.bio}</div>
      </div>
    `;
    c.appendChild(a);
  });
}

function renderGallery() {
  const g = document.getElementById('gallery-grid');
  g.innerHTML = '';
  gallery.forEach(item => {
    const d = document.createElement('div');
    d.className = 'photo';
    d.setAttribute('data-src', item.src);
    d.innerHTML = `<img src="${item.src}" alt="${item.alt || 'Gallery image'}">`;
    g.appendChild(d);
  });
  document.querySelectorAll('.photo').forEach(p =>
    p.addEventListener('click', () => openModal(p.getAttribute('data-src')))
  );
}


const audio = document.getElementById('main-audio');
const playPauseBtn = document.getElementById('play-pause');
const prevBtn = document.getElementById('prev-track');
const nextBtn = document.getElementById('next-track');
const volumeBtn = document.getElementById('volume-btn');
const volumeSlider = document.getElementById('volume-slider');
const progressSlider = document.getElementById('progress-slider');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const nowPlayingEl = document.getElementById('now-playing');

let currentTrackIndex = 0;
let isPlaying = false;

function initAudioPlayer() {
  if (!audio) return;

  playPauseBtn.addEventListener('click', togglePlayPause);
  prevBtn.addEventListener('click', () => changeTrack(-1));
  nextBtn.addEventListener('click', () => changeTrack(1));

  volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value / 100;
    volumeBtn.textContent = audio.volume > 0.3 ? '🔊' : '🔇';
  });

  progressSlider.addEventListener('input', (e) => {
    if (!audio.duration) return;
    audio.currentTime = (e.target.value / 100) * audio.duration;
  });

  audio.addEventListener('timeupdate', updateProgress);
  audio.addEventListener('loadedmetadata', updateDuration);
  audio.addEventListener('ended', () => changeTrack(1));

  audio.addEventListener('play', () => {
    isPlaying = true;
    playPauseBtn.classList.remove('play');
    playPauseBtn.classList.add('pause');
  });

  audio.addEventListener('pause', () => {
    isPlaying = false;
    playPauseBtn.classList.remove('pause');
    playPauseBtn.classList.add('play');
  });

  
  audio.volume = volumeSlider.value / 100;

  
  loadTrack(0);
}

function togglePlayPause() {
  if (!audio.src) loadTrack(currentTrackIndex);
  if (isPlaying) audio.pause();
  else audio.play();
}

function changeTrack(direction) {
  currentTrackIndex = (currentTrackIndex + direction + samples.length) % samples.length;
  loadTrack(currentTrackIndex);
  if (isPlaying) audio.play();
}

function loadTrack(index) {
  const track = samples[index];
  audio.src = track.src;
  nowPlayingEl.textContent = `${track.title} - ${track.artist}`;
  currentTrackIndex = index;
  progressSlider.value = 0;
  currentTimeEl.textContent = '0:00';
  durationEl.textContent = '0:00';
}

function updateProgress() {
  if (!audio.duration) return;
  const progress = (audio.currentTime / audio.duration) * 100;
  progressSlider.value = progress;
  currentTimeEl.textContent = formatTime(audio.currentTime);
}

function updateDuration() {
  if (!isFinite(audio.duration)) return;
  durationEl.textContent = formatTime(audio.duration);
}

function formatTime(sec) {
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${secs.toString().padStart(2,'0')}`;
}

function renderSamples() {
  const s = document.getElementById('samples-list');
  s.innerHTML = '';
  samples.forEach((sample, index) => {
    const el = document.createElement('div');
    el.className = 'album sample-track';
    el.innerHTML = `
      <div style="display:flex;align-items:center;gap:16px;" onclick="playSample(${index})">
        <div style="width:56px;height:56px;border-radius:10px;background:linear-gradient(135deg,var(--accent),#ffb36b);display:flex;align-items:center;justify-content:center;font-weight:700;color:#081826;font-size:18px;">▶</div>
        <div style="flex:1;">
          <div style="font-weight:700;margin-bottom:4px;">${sample.title}</div>
          <div class="muted">${sample.artist} • ${sample.time}</div>
        </div>
      </div>
    `;
    s.appendChild(el);
  });
}


window.playSample = function(index) {
  currentTrackIndex = index;
  loadTrack(index);
  audio.play();
};


const modal = document.getElementById('modal');
const modalContent = document.getElementById('modal-content');

function openModal(src) {
  modalContent.innerHTML = `<img src="${src}">`;
  modal.classList.add('open');
}

document.getElementById('close-modal').addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.classList.remove('open'); });

const form = document.getElementById('contact-form');
form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  if (!name.value.trim() || !email.value.trim()) {
    alert('Please provide name and email.');
    return;
  }
  alert('Thanks — your message has been prepared and (in a real site) would be sent to the team.');
  form.reset();
});


renderAlbums();
renderTracks();
renderMembers();
renderGallery();
renderSamples();
renderTourFilters();
renderTourTable('All Shows');
initDiscographyTabs();
initAudioPlayer();
