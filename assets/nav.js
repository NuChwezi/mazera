document.addEventListener("DOMContentLoaded", () => {
  // Detect whether we are inside a subfolder (/gallery, /contact, etc.)
  const isSubfolder = window.location.pathname.match(/\/(gallery|contact|concerts|videos)\//i);
  const rootPrefix = isSubfolder ? "../" : "";

  const navHTML = `
    <div class="radial-nav-wrapper" id="mazeraRadialNav">
      <div class="radial-backdrop" id="radialBackdrop"></div>
      <ul class="radial-items">
        <li class="radial-item">
          <a class="radial-link" href="${rootPrefix}index.html" title="Home">
            <i class="bi bi-house-door-fill"></i>
            <span class="nav-label">HOME</span>
          </a>
        </li>
        <li class="radial-item">
          <a class="radial-link" href="${rootPrefix}contact/index.html" title="Contact">
            <i class="bi bi-envelope-paper-fill"></i>
            <span class="nav-label">CONTACT</span>
          </a>
        </li>
        <li class="radial-item">
          <a class="radial-link" href="${rootPrefix}videos/index.html" title="Videos">
            <i class="bi bi-tv-fill"></i>
            <span class="nav-label">VIDEOS</span>
          </a>
        </li>
        <li class="radial-item">
          <a class="radial-link" href="${rootPrefix}gallery/index.html" title="Gallery">
            <i class="bi bi-images"></i>
            <span class="nav-label">GALLERY</span>
          </a>
        </li>
        <li class="radial-item">
          <a class="radial-link" href="${rootPrefix}concerts/index.html" title="Concerts">
            <i class="bi bi-mic-fill"></i>
            <span class="nav-label">CONCERTS</span>
          </a>
        </li>
        <li class="radial-item">
          <a class="radial-link" href="https://t.me/mazeraworks" target="_blank" rel="noopener" title="Online Museum">
            <i class="bi bi-bank2"></i>
            <span class="nav-label">MUSEUM</span>
          </a>
        </li>
      </ul>
      <button class="radial-toggle" id="radialToggleBtn" aria-label="Toggle Navigation Menu">
        <i class="bi bi-plus-lg"></i>
      </button>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", navHTML);

  const wrapper = document.getElementById("mazeraRadialNav");
  const toggleBtn = document.getElementById("radialToggleBtn");
  const backdrop = document.getElementById("radialBackdrop");

  toggleBtn.addEventListener("click", () => {
    wrapper.classList.toggle("open");
  });

  backdrop.addEventListener("click", () => {
    wrapper.classList.remove("open");
  });
});
