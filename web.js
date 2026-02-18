document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("productModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const closeBtn = modal.querySelector(".close");
  const nextBtn = document.getElementById("nextImgBtn");

  let currentImages = [];
  let currentIndex = 0;

  // Kártyá kattintás
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {

    const imagesAttr = card.dataset.images || card.dataset.img || "";
    currentImages = imagesAttr ? imagesAttr.split(",") : [];
    currentIndex = 0;

    if (currentImages.length === 0) return;

    modalImg.src = currentImages[currentIndex].trim();
    modalTitle.textContent = card.dataset.title || "";
    modalDesc.textContent = card.dataset.desc || "";

    //képszámolás → gomb látszik/nem
    nextBtn.style.display = currentImages.length > 1 ? "inline-block" : "none";

    modal.style.display = "flex";
  });
});


  // Kövi kép
  nextBtn.addEventListener("click", () => {
    if (currentImages.length <= 1) return;
    currentIndex = (currentIndex + 1) % currentImages.length;
    modalImg.src = currentImages[currentIndex].trim();
  });

  // Bezárás X
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Bezárás háttérről
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});
