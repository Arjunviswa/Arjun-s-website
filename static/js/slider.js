function initPartnerSlider() {
  const track = document.getElementById("partnersTrack");
  if (!track || track.dataset.initialized === "true") return;
  track.dataset.initialized = "true";

  const leftArrow = document.querySelector(".arrow.left");
  const rightArrow = document.querySelector(".arrow.right");
  const originals = Array.from(track.children);

  if (originals.length === 0) return;

  // Clone items before and after for seamless looping
  originals.forEach(item => {
    track.appendChild(item.cloneNode(true));
  });
  originals.slice().reverse().forEach(item => {
    track.insertBefore(item.cloneNode(true), track.firstChild);
  });

  const gap = 80;
  const itemWidth = (originals[0].getBoundingClientRect().width || 160) + gap;
  let index = originals.length;
  let autoScroll;

  track.style.scrollBehavior = "auto";
  track.scrollLeft = itemWidth * index;
  track.style.scrollBehavior = "smooth";

  function scrollToIndex(i) {
    track.scrollTo({
      left: itemWidth * i,
      behavior: "smooth"
    });

    setTimeout(() => {
      if (index >= originals.length * 2) {
        index = originals.length;
        track.style.scrollBehavior = "auto";
        track.scrollLeft = itemWidth * index;
        track.style.scrollBehavior = "smooth";
      } else if (index < originals.length) {
        index = originals.length * 2 - 1;
        track.style.scrollBehavior = "auto";
        track.scrollLeft = itemWidth * index;
        track.style.scrollBehavior = "smooth";
      }
    }, 450);
  }

  function startAutoScroll() {
    stopAutoScroll();
    autoScroll = setInterval(() => {
      index++;
      scrollToIndex(index);
    }, 2500);
  }

  function stopAutoScroll() {
    clearInterval(autoScroll);
  }

  startAutoScroll();

  track.addEventListener("mouseenter", stopAutoScroll);
  track.addEventListener("mouseleave", startAutoScroll);

  rightArrow?.addEventListener("click", () => {
    stopAutoScroll();
    index++;
    scrollToIndex(index);
    startAutoScroll();
  });

  leftArrow?.addEventListener("click", () => {
    stopAutoScroll();
    index--;
    scrollToIndex(index);
    startAutoScroll();
  });
}

if (document.readyState === "complete") {
  initPartnerSlider();
} else {
  window.addEventListener("load", initPartnerSlider);
}