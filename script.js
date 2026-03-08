gsap.registerPlugin(ScrollTrigger);

// LENIS SMOOTH SCROLL
const lenis = new Lenis({
  smooth: true,
  duration:3.5
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

lenis.on("scroll", ScrollTrigger.update);

// IMAGE ARRAY
const images = [
  "/2.webp",
  "/3.webp",
  "/4.webp",
  "/5.webp",
  "/6.webp"
];

const sliderImages = document.querySelector(".slider-images");
const sliderIndices = document.querySelector(".slider-indices");
const progress = document.querySelector(".slider-progress");

// CREATE IMAGES + INDICATORS
images.forEach((src, i) => {

  const img = document.createElement("img");
  img.src = src;

  if (i !== 0) img.style.opacity = "0";

  sliderImages.appendChild(img);

  const wrapper = document.createElement("p");

  const index = document.createElement("span");
  index.classList.add("index");
  index.innerText = `0${i + 1}`;

  const marker = document.createElement("span");
  marker.classList.add("marker");

  wrapper.appendChild(index);
  wrapper.appendChild(marker);

  sliderIndices.appendChild(wrapper);
});

const imgs = gsap.utils.toArray(".slider-images img");
const markers = gsap.utils.toArray(".marker");

// SCROLL ANIMATION
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".slider",
    start: "top top",
    end: "+=4000",
    scrub: true,
    pin: true
  }
});

// IMAGE TRANSITIONS
imgs.forEach((img, i) => {

  if (i === 0) {
    gsap.set(markers[i], { scaleX: 1 });
    return;
  }

  tl.to(imgs[i - 1], {
    opacity: 0,
    scale: 1.2
  });

  tl.fromTo(
    img,
    { opacity: 0, scale: 1.4 },
    { opacity: 1, scale: 1 },
    "<"
  );

  tl.to(markers[i], {
    scaleX: 1
  }, "<");
});

// PROGRESS BAR
gsap.to(progress, {
  scaleY: 1,
  ease: "none",
  scrollTrigger: {
    trigger: ".slider",
    start: "top top",
    end: "+=4000",
    scrub: true
  }
});