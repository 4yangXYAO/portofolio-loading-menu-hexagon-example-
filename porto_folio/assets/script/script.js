let musicPlayer;
let musicClose;
let musicPlayPause;
let backgroundMusic;


function initMusicPlayer(){
  musicPlayer = document.getElementById('musicPlayer');
  musicClose = document.getElementById('musicClose');
  musicPlayPause = document.getElementById('musicPlayPause');
  backgroundMusic = document.getElementById('backgroundMusic');

  if (!musicPlayer || !musicClose || !musicPlayPause || !backgroundMusic){
    console.error('music Playyer element not found! ');
    return;


  }

  musicClose.addEventListener('click', () => { 
    musicPlayer.classList.remove('show');
  });

  musicPlayPause.addEventListener('click', () => {
    if (backgroundMusic.paused) {
      backgroundMusic.play().catch(e =>
        console.log('Audio play failed:',e)
      );
      musicPlayPause.textContent = '⏸';
    } else {
      backgroundMusic.pause();
      musicPlayPause.textContet = '▶';
    }
  });
}
function showMusicPlayer() {
  if (musicPlayer && backgroundMusic) {
    musicPlayer.classList.add('show');
    backgroundMusic.play().catch(e => console.log('Audio playfailed:'));
    musicPlayPause.textContect = '⏸';
  }
}

function hideMusicPlayer(){
  if (musicPlayer) musicPlayer.classList.remove('show');
}


window.addEventListener("load", () => {
  const loader = document.getElementById("loader-section");
  const menu = document.getElementById("menu-section");
  const music = document.getElementById("music-pop-up");

  setTimeout(() => {
    loader.style.opacity = "0";

    setTimeout(() => {

      loader.style.display = "none";
      menu.classList.remove("hidden");
      menu.classList.add("visible");

      music.classList.remove("hidden-music");
      music.classList.remove("hidden")

      initMusicPlayer();
      showMusicPlayer();

    }, 500);
  }, 2000); // durasi loader
});
// Smooth scroll for internal anchor links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href") || "";
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});


document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 50);

  const navigationMap = {
    'nav-home': 'pages/portofolio/index.html'
  };

  Object.keys(navigationMap).forEach(id => {
    const element = document.getElementById(id);

    if (element) {
      element.style.cursor = 'pointer';
      
      element.addEventListener('click', (e) => {
        e.preventDefault();

        const targetUrl = navigationMap[id];

        document.body.classList.remove('loaded');

        setTimeout(() => {
          window.location.href = targetUrl;
        }, 600);
      });
    }


  });

});


