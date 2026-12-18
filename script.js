const lessonOrdinals = [
  'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن',
  'التاسع', 'العاشر', 'الحادي عشر', 'الثاني عشر', 'الثالث عشر', 'الرابع عشر',
  'الخامس عشر', 'السادس عشر', 'السابع عشر', 'الثامن عشر', 'التاسع عشر', 'العشرون',
  'الحادي والعشرون', 'الثاني والعشرون', 'الثالث والعشرون', 'الرابع والعشرون',
  'الخامس والعشرون', 'السادس والعشرون', 'السابع والعشرون', 'الثامن والعشرون',
  'التاسع والعشرون', 'الثلاثون', 'الحادي والثلاثون', 'الثاني والثلاثون'
];

const lessonTitles = Array.from({ length: 64 }, (_, index) => {
  const lessonOrdinal = lessonOrdinals[Math.floor(index / 2)];
  const titleType = index % 2 === 0 ? 'فيديو' : 'فيديو';
  return `${titleType} الدرس ${lessonOrdinal}`;
});

const lessonVideos = [
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story1.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/nasheed1.mp4',
 
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story2.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/nasheed2.mp4',
 
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story3.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/nasheed3.mp4',

  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story4.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/nasheed4.mp4',


 'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story5.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/nasheed5.mp4',

 'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story6.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/nasheed6.mp4',

 'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story7.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/nasheed7.mp4',

  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story8.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/nasheed8.mp4',

 'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story9.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/nasheed9.mp4',


 'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story10.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/nasheed10.mp4',

 'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story11.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/nasheed11.mp4',

 'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story12.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/nasheed12.mp4',

'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story13.mp4',
'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story13.mp4',

'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story14.mp4',
'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story14.mp4',

'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story15.mp4',
  'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story15.mp4',
  

'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story16.mp4',
'https://github.com/mscreativetech2-sudo/site_30lessons_videos/releases/download/v1.0.0/Story16.mp4',








...Array(62).fill('')
];

function getLessonNumber() {
  const number = Number(new URLSearchParams(window.location.search).get('lesson'));
  return Number.isInteger(number) && number >= 1 && number <= lessonTitles.length ? number : 1;
}

function renderLessons() {
  const grid = document.getElementById('lessons-grid');
  if (!grid) return;

  document.getElementById('lesson-count').textContent = lessonTitles.length;
  grid.innerHTML = lessonTitles.map((title, index) => {
    const number = index + 1;
    return `
      <a class="lesson-card" href="video.html?lesson=${number}" aria-label="مشاهدة ${title}">
        <span class="lesson-number">${String(number).padStart(2, '0')}</span>
        <span class="lesson-title">${title}</span>
      </a>
    `;
  }).join('');
}

function renderVideoTitle() {
  const titleElement = document.getElementById('video-title');
  if (!titleElement) return;

  const lessonNumber = getLessonNumber();
  const title = lessonTitles[lessonNumber - 1];
  titleElement.textContent = `${String(lessonNumber).padStart(2, '0')} - ${title}`;
  document.title = `${title} | فيديوهات ثلاثون درسا`;
}

function renderVideoPlayer() {
  const player = document.getElementById('video-player');
  if (!player) return;

  const lessonNumber = getLessonNumber();
  const videoUrl = lessonVideos[lessonNumber - 1] || '';

  if (!videoUrl) {
    player.pause();
    player.removeAttribute('src');
    player.hidden = true;
    player.load();
    return;
  }

  player.addEventListener('error', () => {
    console.error(`تعذّر تحميل فيديو الدرس ${lessonNumber}.`, player.error);
  }, { once: true });

  player.src = videoUrl;
  player.hidden = false;
  player.load();
}

renderLessons();
renderVideoTitle();
renderVideoPlayer();
