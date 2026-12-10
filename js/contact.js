/* Contact Page — Formspree Email API + WhatsApp Click-to-Chat + Google Maps */

// 1. Replace with your free Formspree Form Endpoint from https://formspree.io/ (e.g. "https://formspree.io/f/xabcdefg")
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xwlogryb";

// 2. Replace with your Freetown business WhatsApp number (country code + number, no + or spaces)
const WHATSAPP_NUMBER = "23299253604";

// 3. Optional: Paste your Google Maps JavaScript API key from Google Cloud Console
const GOOGLE_MAPS_API_KEY = "";
const FREETOWN_HUB = { lat: 8.4771, lng: -13.2683 };

function initFreetownMap() {
  const mapEl = document.getElementById("freetown-map");
  if (!mapEl) return;

  if (window.google && window.google.maps) {
    const map = new google.maps.Map(mapEl, {
      center: FREETOWN_HUB,
      zoom: 15,
      mapTypeControl: false,
      streetViewControl: false
    });

    const marker = new google.maps.Marker({
      position: FREETOWN_HUB,
      map,
      title: "Na We Farm — Freetown Hub (Wilkinson Road)"
    });

    const info = new google.maps.InfoWindow({
      content: `
        <div style="font-family: Inter, sans-serif; color: #1E1E1E; padding: 4px;">
          <strong style="color: #1A5D1A;">Na We Farm — Freetown Hub</strong><br>
          Wilkinson Road, Freetown, Sierra Leone<br>
          Mon–Sat: 7:00 AM – 6:00 PM<br>
          <a href="https://www.google.com/maps/dir/?api=1&destination=8.4771,-13.2683" target="_blank" rel="noopener noreferrer" style="color: #1A5D1A; font-weight: 700;">Get Directions →</a>
        </div>
      `
    });

    info.open(map, marker);
    marker.addListener("click", () => info.open(map, marker));
  }
}

function loadGoogleMap() {
  const mapEl = document.getElementById("freetown-map");
  if (!mapEl) return;

  if (GOOGLE_MAPS_API_KEY.trim()) {
    window.initFreetownMap = initFreetownMap;
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_MAPS_API_KEY.trim())}&callback=initFreetownMap`;
    script.async = true;
    script.defer = true;
    script.onerror = () => renderGoogleMapsEmbed(mapEl);
    document.head.appendChild(script);
  } else {
    renderGoogleMapsEmbed(mapEl);
  }
}

function renderGoogleMapsEmbed(container) {
  container.innerHTML = `
    <iframe
      title="Na We Farm Freetown Hub — Google Maps"
      class="google-map-container"
      loading="lazy"
      allowfullscreen
      referrerpolicy="no-referrer-when-downgrade"
      src="https://maps.google.com/maps?q=Wilkinson+Road,Freetown,Sierra+Leone&t=&z=15&ie=UTF8&iwloc=&output=embed">
    </iframe>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  loadGoogleMap();

  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-success");
  const waFormBtn = document.getElementById("send-wa-btn");

  if (waFormBtn) {
    waFormBtn.addEventListener("click", () => {
      const name = document.getElementById("contact-name").value.trim() || "Customer";
      const contact = document.getElementById("contact-info").value.trim() || "Not provided";
      const message = document.getElementById("contact-message").value.trim();

      if (message.length < 3) {
        showToast("Please type a short message before sending on WhatsApp.");
        return;
      }

      const text = `Hello Na We Farm!\nName: ${name}\nContact: ${contact}\nMessage: ${message}`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    });
  }

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const contact = document.getElementById("contact-info").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (name.length < 2 || contact.length < 5 || message.length < 5) {
      showToast("Please fill in your name, phone/email, and message.");
      return;
    }

    if (FORMSPREE_ENDPOINT.trim()) {
      try {
        const res = await fetch(FORMSPREE_ENDPOINT.trim(), {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name,
            contact,
            _replyto: contact.includes("@") ? contact : undefined,
            _subject: `Na We Farm Inquiry from ${name}`,
            message
          })
        });
        if (!res.ok) throw new Error("Formspree submission failed");
      } catch (err) {
        showToast("Could not send email right now. Try Send via WhatsApp.");
        return;
      }
    }

    form.reset();
    if (status) {
      status.style.display = "block";
    }
    showToast(FORMSPREE_ENDPOINT.trim() ? "Email sent via Formspree!" : "Message recorded! Add your Formspree endpoint for live email.");
  });
});
