/* ==========================================================================
   HOUSE 4 YOU REALTY - INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year Counter
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Menu Toggle Listener
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });
  }

  // 3. Category Filter Tabs Logic
  const tabBtns = document.querySelectorAll('#filterTabs .tab-btn');
  const propertyCards = document.querySelectorAll('#propertyGrid .property-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active state from all buttons
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      propertyCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});

// 4. Mobile Drawer Navigation Auto-Close
function toggleMenu() {
  const drawer = document.getElementById('mobileDrawer');
  if (drawer) {
    drawer.classList.remove('open');
  }
}

// 5. Hero Quick Filter Widget Handler
function filterPropertiesFromHero() {
  const searchType = document.getElementById('searchType').value;
  const searchArea = document.getElementById('searchArea').value;

  const tabBtns = document.querySelectorAll('#filterTabs .tab-btn');
  const propertyCards = document.querySelectorAll('#propertyGrid .property-card');

  // Update tab state
  tabBtns.forEach(b => {
    if (b.getAttribute('data-filter') === searchType) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });

  propertyCards.forEach(card => {
    const category = card.getAttribute('data-category');
    const location = card.getAttribute('data-location');

    const matchType = (searchType === 'all' || category === searchType);
    const matchArea = (searchArea === 'all' || location === searchArea);

    if (matchType && matchArea) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

// 6. Interactive WhatsApp Requirement Form Submission
function handleFormSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('formName').value;
  const phone = document.getElementById('formPhone').value;
  const requirement = document.getElementById('formRequirement').value;
  const locality = document.getElementById('formLocality').value;
  const message = document.getElementById('formMessage').value;

  // Build formatted text for WhatsApp
  let waText = `Hi House 4 You Realty!\n\nI have a rental inquiry:\n- *Name:* ${name}\n- *Phone:* ${phone}\n- *Requirement:* ${requirement}\n- *Locality:* ${locality}`;
  
  if (message.trim()) {
    waText += `\n- *Notes:* ${message}`;
  }

  const encodedText = encodeURIComponent(waText);
  const waUrl = `https://wa.me/919898081848?text=${encodedText}`;

  // Show Toast Notification
  const toast = document.getElementById('toastMsg');
  if (toast) {
    toast.style.display = 'block';
    setTimeout(() => {
      window.open(waUrl, '_blank');
      toast.style.display = 'none';
    }, 800);
  } else {
    window.open(waUrl, '_blank');
  }
}
