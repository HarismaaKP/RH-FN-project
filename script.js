/* =============================================
   REALHOUZING — JavaScript
   ============================================= */

/* ── Toast helper ── */
var toastTimer;
function showToast(msg) {
  var t = document.getElementById('rh-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'rh-toast';
    t.innerHTML = '<i class="fa-solid fa-circle-check"></i><span id="rh-toast-msg"></span>';
    document.body.appendChild(t);
  }
  document.getElementById('rh-toast-msg').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
}

/* ── Sticky nav shadow ── */
window.addEventListener('scroll', function () {
  var nav = document.querySelector('.nav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
});

/* ── Dark / Light Mode Toggle ── */
var moonBtn = document.getElementById('moon');
if (moonBtn) {
  moonBtn.addEventListener('click', function () {
    document.body.classList.toggle('dark');
    this.className = document.body.classList.contains('dark')
      ? 'fa-solid fa-sun'
      : 'fa-regular fa-moon';
    showToast(document.body.classList.contains('dark')
      ? 'Dark mode enabled'
      : 'Light mode enabled');
  });
}

/* ── Slideshow (main hero) ── */
(function () {
  var slides = [
    'linear-gradient(135deg,#0f1c2e 0%,#1a3a60 50%,#163257 100%)',
    'linear-gradient(135deg,#1a0a0a 0%,#5a1515 50%,#3d0808 100%)',
    'linear-gradient(135deg,#0a1a0a 0%,#1a4a20 50%,#0d2b1f 100%)',
    'linear-gradient(135deg,#1a1a00 0%,#4a4010 50%,#2b2800 100%)'
  ];
  var captions = [
    'Find Your Dream Home',
    'Exclusive Luxury Properties',
    'Premium Garden Estates',
    'Heritage Townhouses'
  ];
  var idx = 0;
  var mainSlide = document.querySelector('img[name="slide"]');

  if (mainSlide) {
    mainSlide.style.background = slides[0];
    mainSlide.style.objectFit = 'cover';

    setInterval(function () {
      idx = (idx + 1) % slides.length;
      mainSlide.style.transition = 'opacity .6s ease';
      mainSlide.style.opacity = '0';
      setTimeout(function () {
        mainSlide.style.background = slides[idx];
        mainSlide.style.opacity = '1';
        /* update the pseudo-element text via a data attribute trick */
        var img = mainSlide.closest('.img');
        if (img) img.setAttribute('data-caption', captions[idx]);
      }, 600);
    }, 4000);
  }

  /* Testimonial slideshow */
  var tSlides = [
    { name: 'David Marks',   text: 'RealHouzing made our home-buying journey completely stress free!' },
    { name: 'Lynda Stone',   text: 'Sold our property above asking price in under two weeks!' },
    { name: 'David Nelson',  text: 'The best real-estate platform I have ever used. Five stars.' }
  ];
  var tIdx = 0;
  var tSlide  = document.querySelector('img[name="slidess"]');
  var tName   = document.getElementById('slides1');

  if (tSlide && tName) {
    tName.textContent = tSlides[0].name;
    tSlide.style.background = 'linear-gradient(135deg,#1a2f4a,#2d6a9f)';

    setInterval(function () {
      tIdx = (tIdx + 1) % tSlides.length;
      tName.style.opacity = '0';
      tName.style.transition = 'opacity .4s';
      setTimeout(function () {
        tName.textContent = tSlides[tIdx].name;
        tName.style.opacity = '1';
      }, 400);
    }, 3500);
  }
})();

/* ── Counter Animation ── */
function animateCounters() {
  document.querySelectorAll('.num > div').forEach(function (el) {
    var text = el.innerHTML;
    var match = text.match(/^(\d[\d,]*)/);
    if (!match) return;
    var target = parseInt(match[1].replace(/,/g, ''), 10);
    var suffix = text.replace(match[1], '').split('<')[0]; /* everything after number before <span */
    var spanHTML = el.querySelector('span') ? el.querySelector('span').outerHTML : '';
    var duration = 1800;
    var start = performance.now();
    (function step(now) {
      var elapsed  = now - start;
      var progress = Math.min(elapsed / duration, 1);
      var ease     = 1 - Math.pow(1 - progress, 3);
      var val      = Math.floor(ease * target);
      el.innerHTML = val.toLocaleString() + suffix + ' ' + spanHTML;
      if (progress < 1) requestAnimationFrame(step);
      else el.innerHTML = target.toLocaleString() + suffix + ' ' + spanHTML;
    })(start);
  });
}

/* Run counters when .num scrolls into view */
var numSection = document.querySelector('.num');
if (numSection && 'IntersectionObserver' in window) {
  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        animateCounters();
        counterObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });
  counterObserver.observe(numSection);
} else if (numSection) {
  /* Fallback: run after 800ms */
  setTimeout(animateCounters, 800);
}

/* ── Thumbnail click highlight ── */
document.querySelectorAll('.simg > div').forEach(function (div) {
  div.addEventListener('click', function () {
    document.querySelectorAll('.simg > div').forEach(function (d) {
      d.style.outline = 'none';
    });
    this.style.outline = '3px solid #d92b2b';
    this.style.outlineOffset = '2px';
  });
});

/* ── Category pills (.caption) ── */
document.querySelectorAll('.caption h3, .caption .c1, .caption .c2').forEach(function (el) {
  el.addEventListener('click', function () {
    document.querySelectorAll('.caption h3, .caption .c1, .caption .c2').forEach(function (c) {
      c.style.background = '';
      c.style.color = '';
    });
    this.style.background = '#d92b2b';
    this.style.color = '#fff';
    showToast('Showing: ' + this.textContent.trim());
  });
});

/* ── Favourite hearts ── */
document.querySelectorAll('.prop-fav, .fav-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var icon = this.querySelector('i');
    if (!icon) return;
    if (icon.classList.contains('fa-regular')) {
      icon.classList.replace('fa-regular', 'fa-solid');
      this.style.color = '#d92b2b';
      showToast('Added to wishlist ❤️');
    } else {
      icon.classList.replace('fa-solid', 'fa-regular');
      this.style.color = '';
      showToast('Removed from wishlist');
    }
  });
});

/* ── FAQ Details animation ── */
document.querySelectorAll('.flux4 details').forEach(function (det) {
  det.addEventListener('toggle', function () {
    /* close others */
    if (det.open) {
      document.querySelectorAll('.flux4 details').forEach(function (other) {
        if (other !== det) other.open = false;
      });
    }
  });
});

/* ── Property card quick-view ── */
document.querySelectorAll('.img6 > div, .img7 > div').forEach(function (card) {
  card.style.cursor = 'pointer';
  card.addEventListener('click', function (e) {
    if (e.target.classList.contains('bu')) return; /* let Buy/Rent button handle itself */
    var priceEl = card.querySelector('.h6');
    var price = priceEl ? priceEl.textContent.split('\n')[0].trim() : 'N/A';
    showToast('Viewing property: ' + price);
  });
});

/* ── Buy / Rent buttons on cards ── */
document.querySelectorAll('.bu').forEach(function (btn) {
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    showToast(this.textContent.trim() + ' option selected!');
  });
});

/* ── Team social buttons ── */
document.querySelectorAll('.fff21').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var icon = this.querySelector('i');
    var platform = '';
    if (icon) {
      if (icon.classList.contains('fa-facebook-f'))  platform = 'Facebook';
      else if (icon.classList.contains('fa-linkedin-in')) platform = 'LinkedIn';
      else if (icon.classList.contains('fa-twitter'))     platform = 'Twitter';
    }
    if (platform) showToast('Opening ' + platform + ' profile...');
  });
});

/* ── Navigation active-link highlight ── */
(function () {
  var links = document.querySelectorAll('.nav .a');
  links.forEach(function (link) {
    link.addEventListener('click', function () {
      links.forEach(function (l) { l.classList.remove('active-link'); });
      link.classList.add('active-link');
    });
  });
})();

/* ── Search box enhancement ── */
(function () {
  var searchIcon = document.querySelector('#i');
  if (searchIcon) {
    searchIcon.style.cursor = 'pointer';
    searchIcon.addEventListener('click', function () {
      showToast('Search activated — type to find properties');
    });
  }
})();

/* ── "Explore Property" buttons on banners ── */
document.querySelectorAll('.banner .button, .banner2 .button').forEach(function (btn) {
  btn.addEventListener('click', function () {
    showToast('Browsing commercial properties...');
  });
});

/* ── Newsletter subscribe ── */
(function () {
  var subBtn = document.querySelector('.bbb');
  if (subBtn) {
    subBtn.addEventListener('click', function () {
      var input = this.previousElementSibling;
      if (input && input.value.trim()) {
        showToast('Subscribed successfully! 🎉');
        input.value = '';
      } else {
        showToast('Please enter your email address.');
      }
    });
  }
})();

/* ── Smooth reveal on scroll (Intersection Observer) ── */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var style = document.createElement('style');
  style.textContent = '.rh-reveal{opacity:0;transform:translateY(24px);transition:opacity .55s ease,transform .55s ease}.rh-reveal.visible{opacity:1;transform:none}';
  document.head.appendChild(style);

  var targets = document.querySelectorAll(
    '.img5 > div, .img6 > div, .img7 > div, .section4 .s4, ' +
    '.sectionn4 .s4, .section44 .s4, .sectionn44 .s4, .section04 .s4, ' +
    '.fx3 > div, .fx4 > div, .fx5 > div, .mail > div, .flx > div'
  );
  targets.forEach(function (el, i) {
    el.classList.add('rh-reveal');
    el.style.transitionDelay = (i % 4) * 0.08 + 's';
  });

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(function (el) { revealObserver.observe(el); });
})();

/* ── Contact form (if present) ── */
(function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    showToast('Message sent! We will reply within 24 hours ✓');
    form.reset();
  });
})();

/* ── Read More / Choose Plan buttons ── */
document.querySelectorAll('button').forEach(function (btn) {
  var txt = btn.textContent.trim().toLowerCase();
  if (txt.includes('choose plan')) {
    btn.addEventListener('click', function () {
      showToast('Plan selected! Redirecting to registration...');
    });
  }
  if (txt.includes('read more')) {
    btn.addEventListener('click', function () {
      showToast('Opening agent registration...');
    });
  }
  if (txt.includes('property for free') || txt.includes('get started')) {
    btn.addEventListener('click', function () {
      showToast('Starting free property listing...');
    });
  }
  if (txt.includes('explore buying') || txt.includes('explore property')) {
    btn.addEventListener('click', function () {
      showToast('Loading latest properties...');
    });
  }
  if (txt.includes('discover our services')) {
    btn.addEventListener('click', function () {
      /* Scroll to services section */
      var srv = document.querySelector('.fx1, .fx2');
      if (srv) srv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
});

console.log('%c RealHouzing ✓ ', 'background:#d92b2b;color:#fff;font-size:14px;padding:4px 8px;border-radius:4px;');



var i1 = 0;
var path1 = [
 'business-woman-posing-street.jpg',
 'team1.jpg',
 'team2.jpg',
 'team3.jpg'
];

function swapimage1() {
  document.slidess.src = path1[i1];
  i1 = (i1 + 1) % path1.length;
  setTimeout(swapimage1, 3000);
}

var i2 = 0;
var path2 = [
 'luxury-architecture-exterior-design.jpg',
 '3d-rendering-abstract-building.jpg',
 'luxury-architecture-exterior-design (1).jpg',
 'hotel.jpg'
];

function swapimage2() {
  document.slide.src = path2[i2];
  i2 = (i2 + 1) % path2.length;
  setTimeout(swapimage2, 3000);
}

let i3 = 0;
let names = ['Sara Blakely', 'David Marks', 'Lynda Stone', 'David Nelson'];

function swapText() {
  document.getElementById("slides1").innerText = names[i3];
  i3 = (i3 + 1) % names.length;
  setTimeout(swapText, 3000);
}

window.onload = function() {
  swapimage1();
  swapimage2();
  swapText();
}

  
            function validate(){
                var name=document.getElementById("name").value
                var password=document.getElementById("password").value
                var email=document.getElementById("email").value

                if(name==""){
                    alert("name must")
                }

                else if(password.length<6){
                    alert("password must be 6 length")
                }

                else if(email==!'@'){
                    alert("invalid email")
                }
            }
          
