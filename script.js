// ========== Variables ==========
const filters = document.querySelectorAll(".filter");
const images = document.querySelectorAll(".image");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const gallery = document.getElementById("gallery");
const scrollLeft = document.getElementById("scrollLeft");
const scrollRight = document.getElementById("scrollRight");

let currentIndex = 0;

// ========== Filter Functionality ==========
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    btn.classList.add("active");
    const category = btn.dataset.category;

    images.forEach((img) => {
      img.style.display =
        category === "all" || img.dataset.category === category
          ? "block"
          : "none";
    });
  });
});

// ========== Lightbox ==========
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightbox.classList.add("show");
    showImage(img.querySelector("img").src);
    currentIndex = index;
  });
});

function showImage(src) {
  lightboxImg.src = src;
}

closeBtn.addEventListener("click", () => {
  lightbox.classList.remove("show");
  setTimeout(() => (lightbox.style.display = "none"), 300);
});

nextBtn.addEventListener("click", () => navigate(1));
prevBtn.addEventListener("click", () => navigate(-1));

function navigate(direction) {
  const visibleImages = Array.from(images).filter(
    (img) => img.style.display !== "none"
  );
  currentIndex =
    (currentIndex + direction + visibleImages.length) % visibleImages.length;
  showImage(visibleImages[currentIndex].querySelector("img").src);
}

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("show");
    setTimeout(() => (lightbox.style.display = "none"), 300);
  }
});

// ========== Horizontal Scroll Buttons ==========
scrollLeft.addEventListener("click", () => {
  gallery.scrollBy({ left: -300, behavior: "smooth" });
});
scrollRight.addEventListener("click", () => {
  gallery.scrollBy({ left: 300, behavior: "smooth" });
});
