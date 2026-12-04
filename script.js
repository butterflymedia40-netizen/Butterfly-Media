
const app = document.getElementById("app");
const uploadModal = document.getElementById("uploadModal");
const uploadForm = document.getElementById("uploadForm");

const uploadSection = document.getElementById("uploadSection");
const uploadType = document.getElementById("uploadType");

let currentPage = { view: "home" };
let historyStack = [];
let contentItems = [];

// =====================================
// NAVIGATION
// =====================================

function navigate(page) {
  historyStack.push(currentPage);
  currentPage = page;
  renderPage();
}

function goBack() {
  if (historyStack.length) {
    currentPage = historyStack.pop();
    renderPage();
  } else {
    goHome();
  }
}

function goHome() {
  currentPage = { view: "home" };
  historyStack = [];
  renderPage();
}

// =====================================
// ESCAPE HTML
// =====================================

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

// =====================================
// HOME PAGE
// =====================================

function renderHome() {
  return `
    <section class="hero">
      <div class="hero-content">
        <span class="eyebrow">WELCOME TO BUTTERFLY MEDIA</span>

        <h1>
          Enter the World of
          <span class="gradient-text">Imagination.</span>
        </h1>

        <p>
          Discover original AI films, creative AI books,
          and games created by Butterfly Media.
        </p>

        <div class="hero-buttons">
          <button class="primary-btn"
                  data-action="section"
                  data-section="films">
            Explore AI Films →
          </button>

          <button class="secondary-btn" data-action="upload">
            + Add My Content
          </button>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-heading">
        <h2>Choose Your Universe</h2>
        <p>Explore our original content categories.</p>
      </div>

      <div class="category-grid">
        <div class="category-card"
             data-action="section"
             data-section="films">
          <div class="category-icon">🎬</div>
          <h3>AI Films</h3>
          <p>Short dramas, long films, cinematic stories, and series.</p>
          <div class="arrow">Explore Films →</div>
        </div>

        <div class="category-card"
             data-action="section"
             data-section="books">
          <div class="category-icon">📚</div>
          <h3>AI Books</h3>
          <p>Original comics, novels, and illustrated stories.</p>
          <div class="arrow">Explore Books →</div>
        </div>

        <div class="category-card"
             data-action="section"
             data-section="games">
          <div class="category-icon">🎮</div>
          <h3>AI Games</h3>
          <p>Original games and interactive worlds.</p>
          <div class="arrow">Explore Games →</div>
        </div>
      </div>
    </section>
  `;
}

// =====================================
// SECTION PAGE
// =====================================

function renderSection() {
  const section = currentPage.section;

  if (section === "films") {
    return `
      <section class="page-section">
        <button class="back-btn" data-action="back">← Home</button>

        <h1 class="page-title">AI Films</h1>
        <p class="page-description">Choose your film category.</p>

        <div class="option-grid">
          <div class="option-card"
               data-action="type"
               data-section="films"
               data-type="short">
            <h3>🎬 AI Short Drama</h3>
            <p>Short films, love stories, emotional dramas, and series.</p>
          </div>

          <div class="option-card"
               data-action="type"
               data-section="films"
               data-type="long">
            <h3>🎥 AI Long Drama</h3>
            <p>Long films, cinematic stories, and full-length series.</p>
          </div>
        </div>
      </section>
    `;
  }

  if (section === "books") {
    return `
      <section class="page-section">
        <button class="back-btn" data-action="back">← Home</button>

        <h1 class="page-title">AI Books</h1>
        <p class="page-description">Choose your reading experience.</p>

        <div class="option-grid">
          <div class="option-card"
               data-action="type"
               data-section="books"
               data-type="comics">
            <h3>🎨 Comics</h3>
            <p>Illustrated stories and original comics.</p>
          </div>

          <div class="option-card"
               data-action="type"
               data-section="books"
               data-type="novels">
            <h3>📖 Novels</h3>
            <p>Original novels and fictional stories.</p>
          </div>
        </div>
      </section>
    `;
  }

  if (section === "games") {
    return renderCollections("games", "games");
  }

  return renderHome();
}

// =====================================
// COLLECTIONS
// =====================================

function getCollectionItems(section, type, collection) {
  return contentItems.filter(item =>
    item.section === section &&
    item.type === type &&
    item.collection === collection &&
    item.published
  );
}

function renderCollections(section, type) {
  const items = contentItems.filter(item =>
    item.section === section &&
    item.type === type &&
    item.published
  );

  const collections = [...new Set(
    items.map(item => item.collection)
  )];

  const typeNames = {
    short: "AI Short Drama",
    long: "AI Long Drama",
    comics: "Comics",
    novels: "Novels",
    games: "AI Games"
  };

  const cards = collections.map(collection => {
    const collectionItems = getCollectionItems(
      section, type, collection
    );

    const first = collectionItems[0];

    return `
      <div class="content-card"
           data-action="collection"
           data-section="${section}"
           data-type="${type}"
           data-collection="${encodeURIComponent(collection)}">

        <img src="${first.cover}" alt="${escapeHTML(collection)}">

        <div class="content-card-info">
          <span class="content-tag">${typeNames[type]}</span>
          <h3>${escapeHTML(collection)}</h3>
          <p>${collectionItems.length} items</p>
        </div>
      </div>
    `;
  }).join("");

  return `
    <section class="page-section">
      <button class="back-btn" data-action="back">← Back</button>

      <h1 class="page-title">${typeNames[type]}</h1>
      <p class="page-description">Select a collection.</p>

      ${
        collections.length
          ? `<div class="content-grid">${cards}</div>`
          : emptyState(
              "No collections yet",
              "Add your own original content using the upload button."
            )
      }
    </section>
  `;
}

// =====================================
// SERIES / EPISODES
// =====================================

function renderCollectionDetails() {
  const { section, type, collection } = currentPage;

  const items = getCollectionItems(section, type, collection);

  const cards = items.map(item => `
    <div class="content-card"
         data-action="details"
         data-id="${item.id}">

      <img src="${item.cover}" alt="${escapeHTML(item.title)}">

      <div class="content-card-info">
        <span class="content-tag">${escapeHTML(type)}</span>
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.description)}</p>
      </div>
    </div>
  `).join("");

  return `
    <section class="page-section">
      <button class="back-btn" data-action="back">← Back</button>

      <h1 class="page-title">${escapeHTML(collection)}</h1>
      <p class="page-description">Select an episode or content item.</p>

      ${
        items.length
          ? `<div class="content-grid">${cards}</div>`
          : emptyState("No episodes available", "Add your content.")
      }
    </section>
  `;
}

// =====================================
// CONTENT DETAILS
// =====================================

function renderDetails() {
  const item = contentItems.find(
    content => content.id === currentPage.id
  );

  if (!item) {
    return emptyState("Content not found", "Go back and try again.");
  }

  let buttonText = "Play Film →";

  if (item.section === "books") buttonText = "Read Now →";
  if (item.section === "games") buttonText = "Play Game →";

  return `
    <section class="page-section">
      <button class="back-btn" data-action="back">← Back</button>

      <div class="option-grid">
        <div>
          <img src="${item.cover}"
               style="width:100%;max-width:400px;border-radius:15px"
               alt="${escapeHTML(item.title)}">
        </div>

        <div>
          <span class="eyebrow">${escapeHTML(item.type)}</span>

          <h1 class="page-title">${escapeHTML(item.title)}</h1>

          <p class="detail-description">
            ${escapeHTML(item.description)}
          </p>

          <p class="detail-description">
            Collection: ${escapeHTML(item.collection)}
          </p>

          <br>

          <button class="primary-btn"
                  data-action="play"
                  data-id="${item.id}">
            ${buttonText}
          </button>
        </div>
      </div>
    </section>
  `;
}

// =====================================
// PLAYER / READER
// =====================================

function renderPlayer() {
  const item = contentItems.find(
    content => content.id === currentPage.id
  );

  if (!item) {
    return emptyState("Content not found", "Go back and try again.");
  }

  let player = "";

  if (item.section === "films") {
    player = `
      <video controls autoplay>
        <source src="${item.media}" type="${item.mediaType}">
        Your browser does not support video.
      </video>
    `;
  }

  if (item.section === "books") {
    if (item.mediaType.startsWith("image/")) {
      player = `<img src="${item.media}" alt="Comic page">`;
    } else if (item.mediaType === "application/pdf") {
      player = `<iframe src="${item.media}" title="Read book"></iframe>`;
    } else {
      player = `
        <a href="${item.media}" download="${escapeHTML(item.title)}">
          Download book
        </a>
      `;
    }
  }

  if (item.section === "games") {
    if (item.mediaType === "text/html") {
      player = `
        <iframe src="${item.media}"
                title="Play game"
                allowfullscreen></iframe>
      `;
    } else {
      player = `
        <a href="${item.media}" download="${escapeHTML(item.title)}">
          Download Game
        </a>
      `;
    }
  }

  return `
    <section class="page-section">
      <button class="back-btn" data-action="back">← Back</button>

      <h1 class="page-title">${escapeHTML(item.title)}</h1>

      <div class="player-box">
        ${player}
      </div>

      <p class="detail-description">
        ${escapeHTML(item.description)}
      </p>
    </section>
  `;
}

// =====================================
// EMPTY STATE
// =====================================

function emptyState(title, description) {
  return `
    <div class="empty-state">
      <h3>${escapeHTML(title)}</h3>
      <p>${escapeHTML(description)}</p>
    </div>
  `;
}

// =====================================
// RENDER
// =====================================

function renderPage() {
  switch (currentPage.view) {
    case "home":
      app.innerHTML = renderHome();
      break;

    case "section":
      app.innerHTML = renderSection();
      break;

    case "collections":
      app.innerHTML = renderCollections(
        currentPage.section,
        currentPage.type
      );
      break;

    case "collection":
      app.innerHTML = renderCollectionDetails();
      break;

    case "details":
      app.innerHTML = renderDetails();
      break;

    case "player":
      app.innerHTML = renderPlayer();
      break;

    default:
      app.innerHTML = renderHome();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =====================================
// CLICK HANDLER
// =====================================

document.addEventListener("click", function(event) {
  const element = event.target.closest("[data-action]");

  if (!element) return;

  const action = element.dataset.action;

  if (action === "home") {
    event.preventDefault();
    goHome();
  }

  if (action === "back") {
    goBack();
  }

  if (action === "section") {
    navigate({
      view: "section",
      section: element.dataset.section
    });
  }

  if (action === "type") {
    navigate({
      view: "collections",
      section: element.dataset.section,
      type: element.dataset.type
    });
  }

  if (action === "collection") {
    navigate({
      view: "collection",
      section: element.dataset.section,
      type: element.dataset.type,
      collection: decodeURIComponent(element.dataset.collection)
    });
  }

  if (action === "details") {
    navigate({
      view: "details",
      id: element.dataset.id
    });
  }

  if (action === "play") {
    navigate({
      view: "player",
      id: element.dataset.id
    });
  }

  if (action === "upload") {
    uploadModal.classList.remove("hidden");
  }

  if (action === "close-upload") {
    uploadModal.classList.add("hidden");
  }
});

// =====================================
// UPLOAD TYPE OPTIONS
// =====================================

function updateUploadTypes() {
  const section = uploadSection.value;

  if (section === "films") {
    uploadType.innerHTML = `
      <option value="short">AI Short Drama</option>
      <option value="long">AI Long Drama</option>
    `;
  } else if (section === "books") {
    uploadType.innerHTML = `
      <option value="comics">Comics</option>
      <option value="novels">Novels</option>
    `;
  } else if (section === "games") {
    uploadType.innerHTML = `
      <option value="games">Games</option>
    `;
  }
}

uploadSection.addEventListener("change", updateUploadTypes);

// =====================================
// ADD CONTENT
// =====================================

uploadForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const section = uploadSection.value;
  const type = uploadType.value;

  const collection = document.getElementById("collectionName")
    .value.trim();

  const title = document.getElementById("contentTitle")
    .value.trim();

  const description = document.getElementById("contentDescription")
    .value.trim();

  const coverFile = document.getElementById("coverFile").files[0];
  const mediaFile = document.getElementById("mediaFile").files[0];

  const published = document.getElementById("publishContent").checked;

  if (!coverFile || !mediaFile || !collection || !title || !description) {
    alert("Please complete all fields.");
    return;
  }

  if (!coverFile.type.startsWith("image/")) {
    alert("Please choose a valid image cover.");
    return;
  }

  const newContent = {
    id: crypto.randomUUID(),
    section,
    type,
    collection,
    title,
    description,
    cover: URL.createObjectURL(coverFile),
    media: URL.createObjectURL(mediaFile),
    mediaType: mediaFile.type || "application/octet-stream",
    published
  };

  contentItems.push(newContent);

  uploadForm.reset();
  updateUploadTypes();

  uploadModal.classList.add("hidden");

  alert("Content added successfully!");

  goHome();
});

// =====================================
// START WEBSITE
// =====================================

updateUploadTypes();
renderPage();
