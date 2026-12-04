var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// hero slides (only on the home page)
if (document.querySelector(".hero")) {
  var slides = document.querySelectorAll(".slide");
  var buttons = document.querySelectorAll(".slide-button");
  var pictures = document.querySelectorAll(".bg");
  var current = 0;
  var timer;

  // split heading into words
  function splitWords(heading) {
    var words = heading.textContent.split(" ");
    heading.textContent = "";
    for (var i = 0; i < words.length; i++) {
      var span = document.createElement("span");
      span.className = "w";
      span.style.setProperty("--i", i);
      span.textContent = words[i];
      heading.appendChild(span);
      heading.appendChild(document.createTextNode(" "));
    }
  }
  var headings = document.querySelectorAll(".slide h1");
  for (var h = 0; h < headings.length; h++) {
    splitWords(headings[h]);
  }

  // progress line
  var progress = document.createElement("div");
  progress.className = "progress";
  progress.innerHTML = "<span class='run'></span>";
  document.querySelector(".slide-buttons").after(progress);
  var progressBar = progress.querySelector("span");

  // show one slide
  function showSlide(number) {
    current = number;
    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.remove("active");
      buttons[i].classList.remove("active");
      pictures[i].classList.remove("active");
    }
    slides[number].classList.add("active");
    buttons[number].classList.add("active");
    pictures[number].classList.add("active");

    progressBar.classList.remove("run");
    void progressBar.offsetWidth;
    progressBar.classList.add("run");
  }

  // auto change
  function startTimer() {
    clearInterval(timer);
    timer = setInterval(function () {
      showSlide((current + 1) % slides.length);
    }, 7000);
  }
  startTimer();

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      showSlide(Array.prototype.indexOf.call(buttons, this));
      startTimer();
    });
  }
}

// header and scroll
var header = document.querySelector(".header");

var topLine = document.createElement("div");
topLine.id = "topProgress";
document.body.appendChild(topLine);

var toTop = document.createElement("button");
toTop.className = "to-top";
toTop.textContent = "↑";
toTop.setAttribute("aria-label", "Back to top");
document.body.appendChild(toTop);
toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function onScroll() {
  var y = window.scrollY;
  var max = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle("scrolled", y > 40);
  topLine.style.transform = "scaleX(" + y / max + ")";
  document.documentElement.style.setProperty("--scroll", y);
  toTop.classList.toggle("show", y > 700);
}
window.addEventListener("scroll", onScroll);
onScroll();

// card pictures
var cardPhotos = {
  "Office Cleaning": "https://elegantclean.co.nz/wp-content/uploads/2026/02/Office-Cleaning.jpeg",
  "Building Cleaning": "https://elegantclean.co.nz/wp-content/uploads/2024/08/building-cleaning-auckland-05.jpg",
  "Medical Centre Cleaning": "https://elegantclean.co.nz/wp-content/uploads/2025/07/medical-cleaning-qtbfisa1lvykpuyohvxpkjwnbpysovudq7hbo7vaww.webp",
  "Window Cleaning": "https://elegantclean.co.nz/wp-content/uploads/2024/08/window-cleaning-1-scaled.jpg",
  "Educational Cleaning": "https://elegantclean.co.nz/wp-content/uploads/2025/07/education-cleaning-auckland-qtbfa39se22nsaxmlpbejcq5w99rrkay4nqgw1acqo.webp",
  "Restaurant Cleaning": "https://elegantclean.co.nz/wp-content/uploads/2024/08/restaurant-cleaning.jpg",
  "House Cleaning": "https://elegantclean.co.nz/wp-content/uploads/2026/05/House-Cleaning-By-Elegant-Cleaning.jpg",
  "Deep Cleaning": "https://elegantclean.co.nz/wp-content/uploads/2026/02/Deep-Cleaning.jpeg",
  "End of Tenancy Cleaning": "https://elegantclean.co.nz/wp-content/uploads/2024/08/end-of-tenancy.jpg",
  "Airbnb Cleaning": "https://elegantclean.co.nz/wp-content/uploads/2026/02/Airbnb-Cleaning-Auckland-CBD.jpeg",
  "Carpet Cleaning": "https://elegantclean.co.nz/wp-content/uploads/2026/03/Auckland-Carpet-Cleaners.jpeg",
  "House Maid Services": "https://elegantclean.co.nz/wp-content/uploads/2025/07/house-maid-service-auckland-04-qtbjqgiiehkxwdz8nwta5849w35w3ozjm6dzg3pvr4.webp"
};

var cards = document.querySelectorAll(".card");
for (var c = 0; c < cards.length; c++) {
  var title = cards[c].querySelector("h3").textContent.trim();
  if (cardPhotos[title]) {
    cards[c].style.setProperty("--photo", "url('" + cardPhotos[title] + "')");
  }
}

// review arrows
var revTrack = document.querySelector(".rev-track");
var revPrev = document.getElementById("revPrev");
var revNext = document.getElementById("revNext");

if (revTrack) {
  revPrev.addEventListener("click", function () {
    revTrack.scrollBy({ left: -revTrack.clientWidth * 0.8, behavior: "smooth" });
  });
  revNext.addEventListener("click", function () {
    revTrack.scrollBy({ left: revTrack.clientWidth * 0.8, behavior: "smooth" });
  });
}

// show on scroll
var targetList = ".section h2, .section h3, .section p, .section .round-image, .section .photo, .section .video, .section .reason, .section .card, .section .areas li, .section details, .section .more, .section .phone, .section .rev-sum, .section .rev-wrap, .footer-grid > div, .footer-links, .bottom";

if (!reduceMotion && "IntersectionObserver" in window) {
  var items = document.querySelectorAll(targetList);

  var observer = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        var el = entries[i].target;
        el.classList.add("in");
        observer.unobserve(el);

        (function (item) {
          setTimeout(function () {
            item.classList.remove("reveal", "in", "zoom");
            item.style.removeProperty("--d");
          }, 1800);
        })(el);
      }
    }
  }, { threshold: 0.01, rootMargin: "0px 0px 120px 0px" });

  for (var j = 0; j < items.length; j++) {
    var item = items[j];

    if (item.parentElement.closest(targetList) || item.closest(".rev-track")) {
      continue;
    }

    var parent = item.parentElement;
    parent._count = (parent._count || 0) + 1;
    item.style.setProperty("--d", Math.min(parent._count - 1, 6) * 0.09 + "s");

    item.classList.add("reveal");
    if (item.matches(".round-image, .photo, .video")) {
      item.classList.add("zoom");
    }
    observer.observe(item);
  }
}

// phone menu
var menuButton = document.getElementById("menuButton");
var mainMenu = document.getElementById("mainMenu");

menuButton.addEventListener("click", function () {
  mainMenu.classList.toggle("open");
});