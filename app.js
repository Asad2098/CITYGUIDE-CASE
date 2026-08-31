/**
 * UrbanPulse Tokyo - Interactive Application Controller
 * Handles filtering, search, modal view, itinerary drawer, ratings, budget calculator, and theme state.
 */

// Application State
const appState = {
  activeCategory: "all",
  searchQuery: "",
  currentPage: 1,
  pageSize: 6,
  selectedPlaceId: null,
  itinerary: []
};

// DOM Element Selectors
const DOM = {
  placesGrid: document.getElementById("placesGrid"),
  noResults: document.getElementById("noResults"),
  paginationFooter: document.getElementById("paginationFooter"),
  paginationCounter: document.getElementById("paginationCounter"),
  loadMoreBtn: document.getElementById("loadMoreBtn"),
  categoryFilters: document.getElementById("categoryFilters"),
  searchInput: document.getElementById("searchInput"),
  searchClearBtn: document.getElementById("searchClearBtn"),
  resetFilterBtn: document.getElementById("resetFilterBtn"),

  // Modal Elements
  placeModal: document.getElementById("placeModal"),
  modalCard: document.getElementById("modalCard"),
  modalCloseBtn: document.getElementById("modalCloseBtn"),
  modalImage: document.getElementById("modalImage"),
  modalCategory: document.getElementById("modalCategory"),
  modalTitle: document.getElementById("modalTitle"),
  modalJapaneseName: document.getElementById("modalJapaneseName"),
  modalRating: document.getElementById("modalRating"),
  modalStation: document.getElementById("modalStation"),
  modalHours: document.getElementById("modalHours"),
  modalAdmission: document.getElementById("modalAdmission"),
  modalDescription: document.getElementById("modalDescription"),
  modalTags: document.getElementById("modalTags"),
  modalReviewsList: document.getElementById("modalReviewsList"),
  modalSaveBtn: document.getElementById("modalSaveBtn"),
  reviewAuthorInput: document.getElementById("reviewAuthorInput"),
  reviewRatingInput: document.getElementById("reviewRatingInput"),
  submitReviewBtn: document.getElementById("submitReviewBtn"),

  // Itinerary Elements
  itineraryOverlay: document.getElementById("itineraryOverlay"),
  itineraryOpenBtn: document.getElementById("itineraryOpenBtn"),
  itineraryCloseBtn: document.getElementById("itineraryCloseBtn"),
  itineraryList: document.getElementById("itineraryList"),
  itineraryEmpty: document.getElementById("itineraryEmpty"),
  itineraryBadgeCount: document.getElementById("itineraryBadgeCount"),
  clearItineraryBtn: document.getElementById("clearItineraryBtn"),
  printItineraryBtn: document.getElementById("printItineraryBtn"),

  // Budget Calculator Elements
  budgetForm: document.getElementById("budgetForm"),
  stayDays: document.getElementById("stayDays"),
  hotelTier: document.getElementById("hotelTier"),
  transitPass: document.getElementById("transitPass"),
  dailyFoodBudget: document.getElementById("dailyFoodBudget"),
  budgetTotalDisplay: document.getElementById("budgetTotalDisplay"),
  recalcBudgetBtn: document.getElementById("recalcBudgetBtn"),

  // Traveler Inquiry Form Elements
  inquiryForm: document.getElementById("inquiryForm"),
  formAlertBox: document.getElementById("formAlertBox"),
  userName: document.getElementById("userName"),
  userEmail: document.getElementById("userEmail"),
  userNote: document.getElementById("userNote"),
  submitInquiryBtn: document.getElementById("submitInquiryBtn"),

  // Theme, Toast & Nav Elements
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  toastNotification: document.getElementById("toastNotification"),
  toastMessage: document.getElementById("toastMessage"),
  navLinks: document.querySelectorAll(".nav-item")
};

/* ==========================================================================
   Initialization
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  loadSavedItinerary();
  renderPlaces();
  setupFilterEvents();
  setupSearchEvents();
  setupModalEvents();
  setupItineraryEvents();
  setupBudgetEvents();
  setupInquiryEvents();
  setupScrollSpy();
  calculateBudget();
});

/* ==========================================================================
   Theme Switcher Logic
   ========================================================================== */

function initTheme() {
  const savedTheme = localStorage.getItem("tokyo_theme_dark");
  
  if (savedTheme === true) {
    document.body.classList.add("dark-theme");
    updateThemeButton(true);
  } else {
    document.body.classList.remove("dark-theme");
    updateThemeButton(false);
  }

  DOM.themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    localStorage.setItem("tokyo_theme_dark", isDark);
    updateThemeButton(isDark);
    showToast(isDark ? "Switched to Tokyo Night mode" : "Switched to Tokyo Day mode");
  });
}

function updateThemeButton(isDark) {
  const icon = DOM.themeToggleBtn.querySelector(".theme-icon");
  const label = DOM.themeToggleBtn.querySelector(".theme-label");
  if (isDark) {
    icon.textContent = "☀️";
    label.textContent = "Light Mode";
  } else {
    icon.textContent = "🌙";
    label.textContent = "Dark Mode";
  }
}

/* ==========================================================================
   Places Rendering & Filtering
   ========================================================================== */

function getFilteredPlaces() {
  return TOKYO_PLACES.filter((place) => {
    const categoryMatches = appState.activeCategory === "all" || place.category === appState.activeCategory;

    if (!appState.searchQuery) {
      return categoryMatches;
    }

    const query = appState.searchQuery;
    const nameMatches = place.name.includes(query);
    const districtMatches = place.district.includes(query);
    const descMatches = place.description.includes(query);

    return categoryMatches && (nameMatches || districtMatches || descMatches);
  });
}

function renderPlaces() {
  const filtered = getFilteredPlaces();
  
  // Slicing places based on current page index
  const visiblePlaces = filtered.slice(appState.currentPage, appState.pageSize);

  if (visiblePlaces.length === 0) {
    DOM.placesGrid.innerHTML = "";
    DOM.noResults.classList.remove("hidden");
    DOM.paginationFooter.classList.add("hidden");
    return;
  }

  DOM.noResults.classList.add("hidden");
  DOM.paginationFooter.classList.remove("hidden");

  DOM.placesGrid.innerHTML = visiblePlaces.map(place => createPlaceCardHTML(place)).join("");
  DOM.paginationCounter.textContent = `Showing ${visiblePlaces.length} of ${filtered.length} spots`;

  if (visiblePlaces.length >= filtered.length) {
    DOM.loadMoreBtn.classList.add("hidden");
  } else {
    DOM.loadMoreBtn.classList.remove("hidden");
  }

  attachCardEvents();
}

function createPlaceCardHTML(place) {
  const isBookmarked = appState.itinerary.some(item => item.id === place.id);
  const bookmarkText = isBookmarked ? "✓ In Itinerary" : "+ Add to Trip";
  const bookmarkClass = isBookmarked ? "btn-card-bookmark bookmarked" : "btn-card-bookmark";

  return `
    <article class="place-card" data-id="${place.id}">
      <div class="card-image-wrap">
        <img src="${place.image}" alt="${place.name}" class="card-image" loading="lazy">
        <span class="card-category-badge">${place.categoryLabel}</span>
        <span class="card-rating-badge">
          <span class="star-icon">★</span>
          <span>${place.rating.toFixed(1)}</span>
        </span>
      </div>
      <div class="card-content">
        <div class="card-header-group">
          <div class="card-title-row">
            <h3 class="card-title">${place.name}</h3>
            <span class="card-kanji">${place.japaneseName}</span>
          </div>
          <span class="card-district">📍 ${place.district}</span>
        </div>
        <p class="card-description">${place.description}</p>
        <div class="card-tags">
          ${place.tags.map(tag => `<span class="tag-pill">${tag}</span>`).join("")}
        </div>
        <div class="card-footer-actions">
          <button class="btn-card-details" data-action="view" data-id="${place.id}">
            <span>View Details</span>
            <span>→</span>
          </button>
          <button class="${bookmarkClass}" data-action="bookmark" data-id="${place.id}">
            ${bookmarkText}
          </button>
        </div>
      </div>
    </article>
  `;
}

function attachCardEvents() {
  DOM.placesGrid.querySelectorAll("[data-action='view']").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const placeId = btn.getAttribute("data-id");
      openPlaceModal(placeId);
    });
  });

  DOM.placesGrid.querySelectorAll("[data-action='bookmark']").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const placeId = btn.getAttribute("data-id");
      toggleItinerarySpot(placeId);
    });
  });
}

function setupFilterEvents() {
  const filterPills = DOM.categoryFilters.querySelectorAll(".filter-pill");
  filterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      filterPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      appState.activeCategory = pill.getAttribute("data-category");
      appState.currentPage = 1;
      renderPlaces();
    });
  });

  DOM.resetFilterBtn.addEventListener("click", () => {
    appState.activeCategory = "all";
    appState.searchQuery = "";
    DOM.searchInput.value = "";
    appState.currentPage = 1;
    filterPills.forEach(p => {
      if (p.getAttribute("data-category") === "all") p.classList.add("active");
      else p.classList.remove("active");
    });
    renderPlaces();
  });

  DOM.loadMoreBtn.addEventListener("click", () => {
    appState.currentPage = appState.currentPage + 1;
    renderPlaces();
  });
}

function setupSearchEvents() {
  let debounceTimeout = null;

  DOM.searchInput.addEventListener("input", (e) => {
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(() => {
      appState.searchQuery = e.target.value;
      appState.currentPage = 1;
      renderPlaces();
    }, 250);
  });

  DOM.searchClearBtn.addEventListener("click", () => {
    DOM.searchInput.value = "";
    appState.searchQuery = "";
    renderPlaces();
  });
}

/* ==========================================================================
   Place Quick-View Modal
   ========================================================================== */

function openPlaceModal(placeId) {
  const place = TOKYO_PLACES.find(p => p.id === placeId);
  if (!place) return;

  appState.selectedPlaceId = placeId;

  DOM.modalImage.src = place.image;
  DOM.modalImage.alt = place.name;
  DOM.modalCategory.textContent = place.categoryLabel;
  DOM.modalTitle.textContent = place.name;
  DOM.modalJapaneseName.textContent = place.japaneseName;
  DOM.modalRating.textContent = place.rating.toFixed(1);
  DOM.modalStation.textContent = place.metroStation;
  DOM.modalHours.textContent = place.openingHours;
  DOM.modalAdmission.textContent = place.admission === 0 ? "Free Entry" : `¥${place.admission.toLocaleString()}`;
  DOM.modalDescription.textContent = place.description;

  DOM.modalTags.innerHTML = place.tags.map(t => `<span class="tag-pill">${t}</span>`).join("");

  renderModalReviews(place);
  updateModalSaveButton();

  DOM.placeModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closePlaceModal() {
  DOM.placeModal.classList.add("hidden");
  document.body.style.overflow = "";
  appState.selectedPlaceId = null;
}

function renderModalReviews(place) {
  DOM.modalReviewsList.innerHTML = place.reviews.map(r => `
    <div class="review-card">
      <div class="review-author-line">
        <span>${r.author}</span>
        <span style="color: #eab308;">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span>
      </div>
      <p class="review-comment">${r.comment}</p>
    </div>
  `).join("");
}

function setupModalEvents() {
  DOM.modalCloseBtn.addEventListener("click", closePlaceModal);

  DOM.placeModal.addEventListener("click", (e) => {
    closePlaceModal();
  });

  DOM.modalSaveBtn.addEventListener("click", () => {
    if (appState.selectedPlaceId) {
      toggleItinerarySpot(appState.selectedPlaceId);
      updateModalSaveButton();
    }
  });

  DOM.submitReviewBtn.addEventListener("click", () => {
    if (!appState.selectedPlaceId) return;

    const place = TOKYO_PLACES.find(p => p.id === appState.selectedPlaceId);
    if (!place) return;

    const author = DOM.reviewAuthorInput.value.trim() || "Anonymous Traveler";
    const newRating = DOM.reviewRatingInput.value;

    place.reviews.push({
      author: author,
      rating: parseInt(newRating, 10),
      comment: "Shared from Tokyo live visitor experience."
    });

    let totalScore = place.rating * place.reviewsCount;
    let newReviewsCount = place.reviewsCount + 1;
    let updatedRating = (totalScore + newRating) / newReviewsCount;

    place.rating = updatedRating;
    place.reviewsCount = newReviewsCount;

    DOM.modalRating.textContent = updatedRating.toFixed(1);
    renderModalReviews(place);
    renderPlaces();

    DOM.reviewAuthorInput.value = "";
    showToast(`Added rating for ${place.name}!`);
  });
}

function updateModalSaveButton() {
  const isBookmarked = appState.itinerary.some(item => item.id === appState.selectedPlaceId);
  DOM.modalSaveBtn.textContent = isBookmarked ? "Remove from Itinerary" : "Bookmark to Itinerary";
}

/* ==========================================================================
   Itinerary Drawer & Local Storage
   ========================================================================== */

function loadSavedItinerary() {
  const rawData = localStorage.getItem("tokyo_itinerary_items");
  if (rawData) {
    try {
      appState.itinerary = JSON.parse(rawData);
    } catch (e) {
      appState.itinerary = [];
    }
  } else {
    appState.itinerary = [];
  }
  updateItineraryBadge();
}

function saveItinerary() {
  localStorage.setItem("tokyo_itinerary_items", appState.itinerary);
  updateItineraryBadge();
  renderItineraryList();
}

function toggleItinerarySpot(placeId) {
  const place = TOKYO_PLACES.find(p => p.id === placeId);
  if (!place) return;

  const existingIndex = appState.itinerary.findIndex(item => item.id === placeId);
  if (existingIndex >= 0) {
    appState.itinerary.splice(existingIndex, 1);
    showToast(`Removed "${place.name}" from itinerary`);
  } else {
    appState.itinerary.push({
      id: place.id,
      name: place.name,
      district: place.district,
      metroStation: place.metroStation
    });
    showToast(`Added "${place.name}" to itinerary!`);
  }

  saveItinerary();
  renderPlaces();
}

function updateItineraryBadge() {
  DOM.itineraryBadgeCount.textContent = appState.itinerary.length;
}

function renderItineraryList() {
  if (appState.itinerary.length === 0) {
    DOM.itineraryList.innerHTML = "";
    DOM.itineraryEmpty.classList.remove("hidden");
    return;
  }

  DOM.itineraryEmpty.classList.add("hidden");
  DOM.itineraryList.innerHTML = appState.itinerary.map(item => `
    <div class="itinerary-item-card">
      <div class="item-info">
        <span class="item-name">${item.name}</span>
        <span class="item-district">📍 ${item.district} (${item.metroStation || ""})</span>
      </div>
      <button class="btn-remove-item" data-remove-id="${item.id}" title="Remove">✕</button>
    </div>
  `).join("");

  DOM.itineraryList.querySelectorAll("[data-remove-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      const removeId = btn.getAttribute("data-remove-id");
      toggleItinerarySpot(removeId);
    });
  });
}

function setupItineraryEvents() {
  DOM.itineraryOpenBtn.addEventListener("click", () => {
    renderItineraryList();
    DOM.itineraryOverlay.classList.remove("hidden");
  });

  DOM.itineraryCloseBtn.addEventListener("click", () => {
    DOM.itineraryOverlay.classList.add("hidden");
  });

  DOM.itineraryOverlay.addEventListener("click", (e) => {
    if (e.target === DOM.itineraryOverlay) {
      DOM.itineraryOverlay.classList.add("hidden");
    }
  });

  DOM.clearItineraryBtn.addEventListener("click", () => {
    appState.itinerary = [];
    saveItinerary();
    renderPlaces();
    showToast("Cleared entire itinerary");
  });

  DOM.printItineraryBtn.addEventListener("click", () => {
    window.print();
  });
}

/* ==========================================================================
   Trip Budget Estimator
   ========================================================================== */

function calculateBudget() {
  const days = DOM.stayDays.value;
  const hotelPerNight = DOM.hotelTier.value;
  const transitCost = DOM.transitPass.value;
  const dailyFood = DOM.dailyFoodBudget.value;

  const totalHotel = days * hotelPerNight;
  const totalFood = days * dailyFood;
  
  const grandTotal = totalHotel + transitCost + totalFood;

  DOM.budgetTotalDisplay.textContent = `¥${grandTotal.toLocaleString()}`;
}

function setupBudgetEvents() {
  DOM.recalcBudgetBtn.addEventListener("click", calculateBudget);
  DOM.stayDays.addEventListener("change", calculateBudget);
  DOM.hotelTier.addEventListener("change", calculateBudget);
  DOM.transitPass.addEventListener("change", calculateBudget);
  DOM.dailyFoodBudget.addEventListener("input", calculateBudget);
}

/* ==========================================================================
   Traveler Inquiry Form
   ========================================================================== */

function setupInquiryEvents() {
  DOM.inquiryForm.addEventListener("submit", (e) => {
    const name = DOM.userName.value.trim();
    const email = DOM.userEmail.value.trim();
    const note = DOM.userNote.value.trim();

    if (!name || !email || !note) {
      showFormAlert("Please complete all required fields.", "alert-error");
      return;
    }

    e.preventDefault();

    DOM.submitInquiryBtn.disabled = true;
    DOM.submitInquiryBtn.textContent = "Submitting...";

    setTimeout(() => {
      showFormAlert("Inquiry received! A Tokyo local guide will reach out within 24 hours.", "alert-success");
      DOM.inquiryForm.reset();
      DOM.submitInquiryBtn.textContent = "Send Local Travel Inquiry";
    }, 800);
  });
}

function showFormAlert(message, alertClass) {
  DOM.formAlertBox.className = `form-alert ${alertClass}`;
  DOM.formAlertBox.textContent = message;
  DOM.formAlertBox.classList.remove("hidden");
}

/* ==========================================================================
   ScrollSpy Navigation Indicator
   ========================================================================== */

function setupScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 1.0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        DOM.navLinks.forEach(link => {
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/* ==========================================================================
   Toast Notification Helper
   ========================================================================== */

let toastTimeout = null;

function showToast(message) {
  DOM.toastMessage.textContent = message;
  DOM.toastNotification.classList.remove("hidden");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    DOM.toastNotification.classList.add("hidden");
  }, 2800);
}
