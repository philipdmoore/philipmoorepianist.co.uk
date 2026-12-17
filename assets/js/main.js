// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.site-nav');

  if (toggle && nav) {
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
    toggle.addEventListener('click', function() {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('open');
    });
  }

  document.querySelectorAll('main a[href^="http://"], main a[href^="https://"]').forEach(function(link) {
    if (link.origin !== window.location.origin) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
  });

  var newsGrid = document.querySelector('.news-grid');
  if (newsGrid) {
    var entries = Array.from(newsGrid.children);
    var desktop = window.matchMedia('(min-width: 769px)');
    var pending = false;
    function arrange() {
      pending = false;
      var heights = [0, 0];
      var sizes = entries.map(function(entry) { return entry.offsetHeight; });
      entries.forEach(function(entry, i) {
        if (!desktop.matches) {
          entry.style.cssText = '';
          return;
        }
        var lane = heights[0] <= heights[1] ? 0 : 1;
        entry.style.top = heights[lane] + 'px';
        entry.style.left = lane ? 'calc(50% + 12px)' : '0';
        heights[lane] += sizes[i] + 24;
      });
      newsGrid.style.height = desktop.matches ? Math.max.apply(null, heights) + 'px' : '';
    }
    function schedule() {
      if (!pending) { pending = true; requestAnimationFrame(arrange); }
    }
    newsGrid.classList.add('balanced');
    arrange();
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    newsGrid.addEventListener('load', schedule, true);
    newsGrid.addEventListener('loadedmetadata', schedule, true);
    if (document.fonts) document.fonts.ready.then(schedule);
    if (window.ResizeObserver) {
      var observer = new ResizeObserver(schedule);
      entries.forEach(function(entry) { observer.observe(entry); });
    }
  }

  var lightboxImages = document.querySelectorAll('.news-lightbox-image');
  if (lightboxImages.length) {
    var lightbox = document.createElement('div');
    lightbox.className = 'image-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Expanded image');

    var lightboxImage = document.createElement('img');
    lightboxImage.alt = '';

    var lightboxClose = document.createElement('button');
    lightboxClose.type = 'button';
    lightboxClose.className = 'image-lightbox-close';
    lightboxClose.setAttribute('aria-label', 'Close expanded image');
    lightboxClose.textContent = '×';

    lightbox.appendChild(lightboxImage);
    lightbox.appendChild(lightboxClose);
    document.body.appendChild(lightbox);

    var sourceImage;
    function openLightbox(image) {
      sourceImage = image;
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt || '';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
      lightboxClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      lightboxImage.removeAttribute('src');
      sourceImage.focus();
      document.body.style.overflow = '';
    }

    lightboxImages.forEach(function(image) {
      image.addEventListener('click', function() {
        openLightbox(image);
      });

      image.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(image);
        }
      });
    });

    lightbox.addEventListener('click', function(e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    lightboxClose.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // Video thumbnail grid — click to play in modal
  var modal = document.getElementById('videoModal');
  if (!modal) return;

  var backdrop = modal.querySelector('.video-modal-backdrop');
  var closeBtn = modal.querySelector('.video-modal-close');
  var player = modal.querySelector('.video-modal-player');

  var sourceCard;
  function openVideo(card) {
    sourceCard = card;
    var type = card.dataset.type;
    var id = card.dataset.id;
    var start = card.dataset.start;
    var src = card.dataset.src;
    var iframe;

    if (type === 'youtube' && location.protocol === 'file:') {
      window.open('https://www.youtube.com/watch?v=' + id + (start ? '&t=' + start + 's' : ''), '_blank', 'noopener');
      return;
    }
    if (type === 'youtube') {
      var url = 'https://www.youtube.com/embed/' + id + '?autoplay=1';
      if (start) url += '&start=' + start;
      iframe = '<iframe src="' + url + '" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
    } else if (type === 'vimeo') {
      iframe = '<iframe src="https://player.vimeo.com/video/' + id + '?autoplay=1&dnt=1" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';
    } else if (type === 'self-hosted') {
      iframe = '<video controls autoplay style="width:100%;height:100%;position:absolute;top:0;left:0"><source src="' + src + '" type="video/quicktime">Your browser does not support this video.</video>';
    }

    player.innerHTML = iframe;
    if (player.firstElementChild) player.firstElementChild.title = card.innerText || 'Performance';
    modal.classList.add('active');
    closeBtn.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeVideo() {
    if (!modal.classList.contains('active')) return;
    modal.classList.remove('active');
    sourceCard.focus();
    player.innerHTML = '';
    document.body.style.overflow = '';
  }

  // Attach handlers to cards that open the in-page video modal.
  var cards = document.querySelectorAll('.video-card[data-type]');
  cards.forEach(function(card) {
    card.addEventListener('click', function() {
      openVideo(card);
    });
  });

  // Close modal
  if (backdrop) backdrop.addEventListener('click', closeVideo);
  if (closeBtn) closeBtn.addEventListener('click', closeVideo);
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeVideo();
  });
});

document.querySelector('.site-nav').addEventListener('click',function(e){
 if(e.target.closest('a')){
 this.classList.remove('open');
 document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
 }
});
