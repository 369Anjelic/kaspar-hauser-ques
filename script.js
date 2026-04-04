// ========== ACCORDION FUNCTIONALITY ==========
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
  header.addEventListener('click', () => {
    const isActive = header.classList.contains('active');

    // Close all accordions
    accordionHeaders.forEach(h => {
      h.classList.remove('active');
      h.nextElementSibling.classList.remove('active');
    });

    // Open clicked accordion if it wasn't active
    if (!isActive) {
      header.classList.add('active');
      header.nextElementSibling.classList.add('active');
    }
  });
});

// ========== DOWNLOAD BUTTONS ==========
const downloadBtns = document.querySelectorAll('[id^="download-"]');

downloadBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const platform = e.target.id.replace('download-', '');
    handleDownload(platform);
  });
});

function handleDownload(platform) {
  const urls = {
    ios: 'https://apps.apple.com',
    android: 'https://play.google.com'
  };

  if (urls[platform]) {
    window.open(urls[platform], '_blank');
    console.log(`Redirecting to ${platform} store...`);
  }
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.step-box, .feature-card, .testimonial-card').forEach(el => {
  observer.observe(el);
});

// ========== SCROLL ANIMATIONS ==========
window.addEventListener('scroll', () => {
  const scrollHint = document.querySelector('.scroll-hint');
  if (scrollHint && window.scrollY > 50) {
    scrollHint.style.opacity = '0';
    scrollHint.style.pointerEvents = 'none';
  } else if (scrollHint) {
    scrollHint.style.opacity = '1';
    scrollHint.style.pointerEvents = 'auto';
  }
});

// ========== NAVBAR EFFECTS ==========
let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > 100) {
    header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }

  lastScrollTop = scrollTop;
});

// ========== LAZY LOAD IMAGES ==========
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ========== PAGE LOAD ==========
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ Kaspar Hauser Quest Homepage loaded!');

  // Add smooth animations
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease-in';

  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 10);

  // Track page metrics
  console.log(`📊 User Agent: ${navigator.userAgent}`);
  console.log(`⏱️ Page Load Time: ${performance.now().toFixed(2)}ms`);
});

// ========== HERO SECTION PARALLAX EFFECT ==========
const hero = document.querySelector('.hero');

if (hero) {
  window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
  });
}

// ========== BUTTON RIPPLE EFFECT ==========
document.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

// ========== PERFORMANCE MONITORING ==========
window.addEventListener('load', () => {
  const perfData = window.performance.timing;
  const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;

  console.log(`🚀 Total Page Load Time: ${pageLoadTime}ms`);

  if (pageLoadTime > 3000) {
    console.warn('⚠️ Page load time > 3 seconds');
  }
});

// ========== KEYBOARD NAVIGATION ==========
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Close any modals if needed
    console.log('Esc key pressed');
  }
});

// ========== INTERACTIVE MAP & GEOFENCING ==========
const UNSCHLITTPLATZ = {
  lat: 49.4521,
  lng: 11.0767,
  name: 'Unschlittplatz',
  radius: 100 // meters for geofencing trigger
};

const BOT_API_URL = 'http://localhost:3000/chat';
let currentMap = null;
let userMarker = null;
let geofenceCircle = null;
let userLocation = null;
let chatHistory = [];
let geofenceTriggered = false;

// Calculate distance between two coordinates (Haversine formula)
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000; // Earth's radius in meters
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Initialize map
function initializeMap() {
  if (!document.getElementById('leaflet-map')) return;

  currentMap = L.map('leaflet-map').setView(
    [UNSCHLITTPLATZ.lat, UNSCHLITTPLATZ.lng],
    15
  );

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19
  }).addTo(currentMap);

  // Add Unschlittplatz marker
  const kasparMarker = L.marker([UNSCHLITTPLATZ.lat, UNSCHLITTPLATZ.lng], {
    title: UNSCHLITTPLATZ.name
  }).addTo(currentMap);

  kasparMarker.bindPopup(
    `<strong>🎭 ${UNSCHLITTPLATZ.name}</strong><br>Wo Kaspar Hauser gefunden wurde<br>(26. Mai 1828)`
  );

  // Add geofence circle
  geofenceCircle = L.circle(
    [UNSCHLITTPLATZ.lat, UNSCHLITTPLATZ.lng],
    {
      radius: UNSCHLITTPLATZ.radius,
      color: 'rgba(57, 135, 184, 0.3)',
      fillColor: 'rgba(57, 135, 184, 0.1)',
      weight: 2,
      dashArray: '5, 5'
    }
  ).addTo(currentMap);
}

// Handle location enable button
document.getElementById('enable-location-btn')?.addEventListener('click', () => {
  if (!navigator.geolocation) {
    alert('Geolocation wird von Ihrem Browser nicht unterstützt');
    return;
  }

  document.getElementById('status-text').textContent = 'Standort wird ermittelt...';

  navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      userLocation = { lat: latitude, lng: longitude };

      // Update or create user marker
      if (!userMarker) {
        userMarker = L.marker([latitude, longitude], {
          icon: L.icon({
            iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgZmlsbD0iIzMzODdiOCIvPjwvc3ZnPg==',
            iconSize: [24, 24],
            iconAnchor: [12, 12]
          })
        }).addTo(currentMap);
      } else {
        userMarker.setLatLng([latitude, longitude]);
      }

      // Calculate distance to Unschlittplatz
      const distance = calculateDistance(
        latitude, longitude,
        UNSCHLITTPLATZ.lat, UNSCHLITTPLATZ.lng
      );

      // Update UI
      document.getElementById('distance-info').classList.remove('hidden');
      document.getElementById('distance-value').textContent = distance.toFixed(0);

      // Check geofence
      if (distance < UNSCHLITTPLATZ.radius) {
        if (!geofenceTriggered) {
          geofenceTriggered = true;
          triggerGeofence();
        }
        document.getElementById('status-icon').textContent = '✅';
        document.getElementById('status-title').textContent = 'Unschlittplatz erreicht!';
        document.getElementById('status-text').textContent = 'Sie befinden sich am historischen Ort, wo Kaspar Hauser gefunden wurde.';
      } else {
        document.getElementById('status-icon').textContent = '📍';
        document.getElementById('status-title').textContent = 'Gehen Sie zu Unschlittplatz';
        document.getElementById('status-text').textContent = distance.toFixed(0) + ' m entfernt';
      }

      // Center map on user
      if (!currentMap) initializeMap();
      currentMap.setView([latitude, longitude], 15);
    },
    (error) => {
      console.error('Geolocation error:', error);
      alert('Fehler beim Abrufen des Standorts: ' + error.message);
    },
    { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
  );
});

// Trigger bot chat when geofence reached
function triggerGeofence() {
  document.getElementById('bot-chat-panel').classList.remove('hidden');
  document.getElementById('enable-location-btn').classList.add('hidden');

  // Send initial greeting from Kaspar
  const greeting = 'Du bist endlich gekommen... Ich habe dich erwartet. Ich bin Kaspar Hauser. Fragst du dich, wie ich hierhergekommen bin?';
  addChatMessage(greeting, 'bot');
  chatHistory.push({ role: 'assistant', content: greeting });
}

// Add message to chat UI
function addChatMessage(text, sender) {
  const messagesDiv = document.getElementById('chat-messages');
  const messageEl = document.createElement('div');
  messageEl.className = `chat-message ${sender}`;
  messageEl.textContent = text;
  messagesDiv.appendChild(messageEl);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Send message to bot
document.getElementById('send-btn')?.addEventListener('click', async () => {
  const input = document.getElementById('chat-input');
  const message = input.value.trim();

  if (!message) return;

  // Add user message to UI and history
  addChatMessage(message, 'user');
  chatHistory.push({ role: 'user', content: message });
  input.value = '';

  // Get bot response
  try {
    const response = await fetch(BOT_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: message,
        history: chatHistory
      })
    });

    if (!response.ok) throw new Error('API error');

    const data = await response.json();
    const botMessage = data.response;

    addChatMessage(botMessage, 'bot');
    chatHistory.push({ role: 'assistant', content: botMessage });
  } catch (error) {
    console.error('Chat error:', error);
    addChatMessage('Entschuldigung, ich kann nicht sprechen. Versuchen Sie es später.', 'bot');
  }
});

// Allow Enter key to send message
document.getElementById('chat-input')?.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('send-btn').click();
  }
});

// Initialize map when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initializeMap();
});

// ========== CONSOLE MESSAGE ==========
console.log(`
  🎭 KASPAR HAUSER QUEST
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  Das größte Geheimnis Deutschlands
  wird zum interaktiven Abenteuer
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  🚀 Status: LIVE
  📍 Location: Nürnberg
  🎮 Players: Ready

  Made with ❤️ by Unwritten Studio
`);
