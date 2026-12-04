const products = [
  { name: "Tủ quần áo", category: "bedroom", image: "thumbnails/TỦ QUẦN ÁO.png", file: "datanoithat/TỦ QUẦN ÁO.skp" },
  { name: "Giường", category: "bedroom", image: "thumbnails/GIƯỜNG.png", file: "datanoithat/GIƯỜNG.skp" },
  { name: "Ghế tình yêu", category: "bedroom", image: "thumbnails/Ghế Tình YÊU.png", file: "datanoithat/Ghế Tình YÊU.skp" },
  { name: "Bộ bàn ghế", category: "living", image: "thumbnails/BỘ BÀN GHẾ.png", file: "datanoithat/BỘ BÀN GHẾ.skp" },
  { name: "Kệ tivi", category: "living", image: "thumbnails/KỆ TIVI.png", file: "datanoithat/KỆ TIVI.skp" },
  { name: "Tivi", category: "living", image: "thumbnails/TIVI.png", file: "datanoithat/TIVI.skp" },
  { name: "TV + Zona", category: "living", image: "thumbnails/tv-zona.png", file: "datanoithat/tv-zona.skp" },
  { name: "Bộ tủ bếp", category: "kitchen", image: "thumbnails/BỘ TỦ BẾP.png", file: "datanoithat/BỘ TỦ BẾP.skp" },
  { name: "Bếp", category: "kitchen", image: "thumbnails/BẾP.png", file: "datanoithat/BẾP.skp" },
  { name: "Bàn thờ", category: "living", image: "thumbnails/bàn-thờ.png", file: "datanoithat/bàn-thờ.skp" },
  { name: "Đèn chùm 1", category: "lighting", image: "thumbnails/Đèn Chùm 1.png", file: "datanoithat/Đèn Chùm 1.skp" },
  { name: "Đèn chùm 2", category: "lighting", image: "thumbnails/ĐÈN CHÙM 2.png", file: "datanoithat/ĐÈN CHÙM 2.skp" },
  { name: "Vệ sinh", category: "bathroom", file: "datanoithat/Vệ sinh.skp" },
  { name: "Cửa cổng và tường", category: "architecture", file: "datanoithat/cửa cổng và tường.skp" },
  { name: "Mái nhà", category: "architecture", file: "datanoithat/mái nhà.skp" },
  { name: "Nội thất cửa", category: "architecture", file: "datanoithat/nội thất cửa.skp" },
  { name: "Rèn cửa", category: "architecture", file: "datanoithat/rèn cửa.skp" },
  { name: "Sọt rác", category: "utility", file: "datanoithat/sọt rác.skp" },
  { name: "Tiểu cảnh", category: "landscape", file: "datanoithat/tiểu cảnh.skp" },
  { name: "Xe máy", category: "vehicles", file: "datanoithat/xe máy.skp" },
  { name: "Ô tô", category: "vehicles", file: "datanoithat/ô tô.skp" }
];

const categoryNames = {
  bedroom: "Phòng ngủ",
  living: "Phòng khách",
  kitchen: "Nhà bếp",
  lighting: "Chiếu sáng",
  bathroom: "Phòng tắm",
  architecture: "Cửa & kiến trúc",
  utility: "Tiện ích",
  landscape: "Tiểu cảnh",
  vehicles: "Phương tiện"
};

const grid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#searchInput");
let activeFilter = "all";

function encodePath(path) {
  return path.split("/").map(encodeURIComponent).join("/");
}

function render() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const matchesFilter = activeFilter === "all" || product.category === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(term);
    return matchesFilter && matchesSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty">Không tìm thấy sản phẩm phù hợp.</div>';
    return;
  }

  grid.innerHTML = filtered.map((product) => `
    <article class="card">
      <div class="card-image">
        ${product.image
          ? `<img src="${encodePath(product.image)}" alt="${product.name}" loading="lazy" />`
          : `<div class="card-placeholder card-placeholder--${product.category}" role="img" aria-label="Bản xem trước mô hình ${product.name}">
              <svg viewBox="0 0 80 80" aria-hidden="true">
                <path d="M40 8 68 23v34L40 72 12 57V23L40 8Z" />
                <path d="m12 23 28 16 28-16M40 39v33M26 15l28 16v16" />
              </svg>
              <span>Mô hình SketchUp</span>
            </div>`
        }
      </div>
      <div class="card-body">
        <div>
          <p class="card-kicker">${categoryNames[product.category]}</p>
          <h2>${product.name}</h2>
        </div>
        <a class="download" href="${encodePath(product.file)}" download title="Tải ${product.name}">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
          </svg>
        </a>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    render();
  });
});

searchInput.addEventListener("input", render);
render();

const guidePreviewBtn = document.querySelector("#guidePreviewBtn");
const guideLightbox = document.querySelector("#guideLightbox");

if (guidePreviewBtn && guideLightbox) {
  const openLightbox = () => {
    guideLightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    guideLightbox.hidden = true;
    document.body.style.overflow = "";
  };

  guidePreviewBtn.addEventListener("click", openLightbox);

  guideLightbox.querySelectorAll("[data-close-lightbox]").forEach((element) => {
    element.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !guideLightbox.hidden) {
      closeLightbox();
    }
  });
}
