/* ==========================================================================
   YofiBalloon – Site Configuration & Interactive Features
   ========================================================================== */

/**
 * EDIT YOUR REAL BUSINESS LINKS HERE (updates the entire website automatically):
 * - whatsappNumber: digits only with country code (e.g. "972501234567" for 050-123-4567)
 * - whatsappMessage: unified pre-filled WhatsApp message used across the entire site
 * - phoneDisplay: formatted phone number for tel: links
 * - email: business email for booking form mailto fallback
 * - instagramUrl: full Instagram profile URL
 * - formspreeEndpoint: optional (e.g. "https://formspree.io/f/yourFormId") for direct email delivery
 */
const SITE_CONFIG = {
  businessName: "YofiBalloon – יפית מליק",
  whatsappNumber: "972504455793",
  whatsappMessage: "היי יפית! ראיתי את האתר שלך ואשמח לשמוע פרטים על עיצוב בלונים לאירוע",
  phoneDisplay: "+972-50-445-5793",
  email: "yafitbri@walla.co.il",
  instagramUrl: "https://www.instagram.com/yofiballoon",
  formspreeEndpoint: "" // Optional: paste Formspree/Web3Forms URL for direct email sending
};

/* ==========================================================================
   Event Categories Gallery Data (Page 4 interactive lightbox)
   ========================================================================== */
const CATEGORY_GALLERIES = {
  "bar-bat-mitzvah": {
    title: "בת / בר מצווה",
    desc: "עיצובי בלונים וקירות צילום יוקרתיים – חישוקים, קשתות ושערים בהתאמה מלאה לקונספט האירוע.",
    images: [
      { src: "assets/images/event-bat-mitzvah.webp", alt: "קיר צילום לבת מצווה בגווני ורוד פודרה ולבן עם ספרות מוארות 12" },
      { src: "assets/images/gallery-sage-12.webp", alt: "קיר צילום לבת מצווה בגווני מרווה וזהב עם ספרות מוארות 12" },
      { src: "assets/images/service-photowall-12.webp", alt: "קיר צילום פודרה וזהב לבת מצווה 12" },
      { src: "assets/images/gallery-purple-12.webp", alt: "חישוק בלונים סגול וכסף בגינה לבת מצווה 12" },
      { src: "assets/images/vision-hoop-12.webp", alt: "חישוק בלונים כחול וזהב לבת/בר מצווה 12" }
    ]
  },
  "brit": {
    title: "ברית / בריתה",
    desc: "עיצובים עדינים ואלגנטיים בגוונים רכים ליצירת אווירה מרגשת ומושלמת ביום המיוחד שלכם.",
    images: [
      { src: "assets/images/event-brit.webp", alt: "חישוק בלונים בגווני תכלת, כחול ושמנת עם קוביות BABY לברית" },
      { src: "assets/images/hero-garland.webp", alt: "קשת בלונים אורגנית בגווני מרווה, שמנת וזהב" },
      { src: "assets/images/service-space-flowers.webp", alt: "עיצוב חלל ושולחן עדין עם פרחים בגווני ורוד בהיר" },
      { src: "assets/images/service-arch-9.webp", alt: "קשת בלונים רכה בגווני שמפניה ופודרה" }
    ]
  },
  "bouquets": {
    title: "זרי בלונים",
    desc: "זרי בלונים מעוצבים בקפידה – הדרך המושלמת לרגש, להפתיע ולשמח בהתאמה אישית לכל אירוע.",
    images: [
      { src: "assets/images/event-bouquet-10.webp", alt: "בלוני ספרות רוז גולד 10 בעיצוב עדין עם פרפרים" },
      { src: "assets/images/gallery-mauve-8.webp", alt: "זר בלונים רוז גולד וסגול מטאלי" },
      { src: "assets/images/vision-bouquet-18.webp", alt: "זר בלונים כחול וכסף ליום הולדת 18" },
      { src: "assets/images/service-bouquet-12.webp", alt: "מעמד בלונים חגיגי ליום הולדת 12" }
    ]
  },
  "birthday": {
    title: "הפתעת יום הולדת",
    desc: "עיצובי הפתעה מרשימים ומשמחים שיוצרים רגעים של התרגשות אמיתית לכל גיל.",
    images: [
      { src: "assets/images/event-birthday-9.webp", alt: "קשת בלונים רוז גולד ליום הולדת 9" },
      { src: "assets/images/whyus-gold-50.webp", alt: "עיצוב בלונים זהב שמפניה וכתר ליום הולדת 50" },
      { src: "assets/images/service-hoop-80.webp", alt: "חישוק בלונים כחול וזהב ליום הולדת 80" },
      { src: "assets/images/contact-rosegold.webp", alt: "בלוני ספרות רוז גולד ולבן פנינה ליום הולדת" }
    ]
  },
  "custom-balloons": {
    title: "בלונים מעוצבים",
    desc: "בלונים יוקרתיים עם הקדשות אישיות, שילובי כרום וסטייל ייחודי לכל אירוע מיוחד.",
    images: [
      { src: "assets/images/event-crowns.webp", alt: "צמד מעמדי בלונים יוקרתיים בגווני זהב ולבן עם כתר" },
      { src: "assets/images/whyus-gold-50.webp", alt: "בלוני כתר ושמפניה בגווני זהב ולבן" },
      { src: "assets/images/service-centerpiece.webp", alt: "עיצוב שולחן עם בלון כוכב כסוף ובלוני לילך" },
      { src: "assets/images/service-hoop-80.webp", alt: "חישוק בלונים יוקרתי בגווני כחול וזהב" }
    ]
  },
  "corporate": {
    title: "עיצוב אירועים עסקיים",
    desc: "עיצוב חלל בהתאמה אישית, בלונים ממותגים ושילוב צבעי המותג לשפה עיצובית מדויקת.",
    images: [
      { src: "assets/images/event-corporate.webp", alt: "עיצוב שולחן וחלל אלגנטי עם פרחים ובלוני הליום זהב ולבן" },
      { src: "assets/images/service-space-flowers.webp", alt: "עיצוב חלל ושולחנות אלגנטי לאירוע" },
      { src: "assets/images/hero-garland.webp", alt: "קשת בלונים אלגנטית בגווני מרווה, שמנת וזהב" },
      { src: "assets/images/service-hoop-80.webp", alt: "חישוק בלונים ממותג לכניסה לאירוע" }
    ]
  }
};

/* ==========================================================================
   Authentic Client Testimonials (Page 5 rotating carousel)
   ========================================================================== */
const TESTIMONIALS = [
  {
    name: "יעקב סודרי",
    initials: "יס",
    event: "הפתעת יום הולדת ועיצוב מלא",
    messages: [
      "הייתה הפתעה אדירה! תודה רבה יצא מושלם.",
      "כל ההמלצות שלך עזרו מאוד – הפרחים, העוגה טעימה מאוד. שרק נזכה בשמחות! ותודה גם על המתנה, זה היה מכל הלב בשבילך."
    ],
    reply: "תודה 🙏🙏 שתהיה שבת שלום 🌸"
  },
  {
    name: "מישל",
    initials: "מי",
    event: "עיצוב בלונים ליום הולדת 43",
    messages: [
      "תודה אלופה יצא מהמם",
      "מרשים מאוד שווה את הכסף"
    ],
    reply: "שיהיה מזל טוב וחג שמייח 💫 באהבה 🌸💕"
  },
  {
    name: "אסנת פרס גלבוע",
    initials: "אפ",
    event: "עיצוב בלונים והפתעה",
    messages: [
      "וואאווווו יפית אין מילים. תודה רבה ❣️",
      "בוקר טוב, תודה. ההפתעה הייתה מדהימה 💛🩵 יש לך עמוד אינסטגרם?"
    ],
    reply: "באהבה 🤍 איזה משמח! תהנו ושבת שלום 💫"
  }
];

const TESTIMONIAL_SCREENSHOTS = [
  {
    src: "assets/images/testimonial-yaakov.jpg",
    alt: "צילום מסך וואטסאפ מיעקב סודרי – הייתה הפתעה אדירה, תודה רבה יצא מושלם"
  },
  {
    src: "assets/images/testimonial-michelle.jpg",
    alt: "צילום מסך וואטסאפ ממישל עם תמונת עיצוב הבלונים – תודה אלופה יצא מהמם, מרשים מאוד שווה את הכסף"
  },
  {
    src: "assets/images/testimonial-osnat-1.jpg",
    alt: "צילום מסך וואטסאפ מאסנת פרס גלבוע – וואאווווו יפית אין מילים, תודה רבה"
  },
  {
    src: "assets/images/testimonial-osnat-2.jpg",
    alt: "צילום מסך וואטסאפ המשך מאסנת פרס גלבוע – ההפתעה הייתה מדהימה, יש לך עמוד אינסטגרם?"
  }
];

/* ==========================================================================
   Helpers: Wire WhatsApp & Social Links from SITE_CONFIG
   ========================================================================== */
function buildWhatsAppUrl(message = SITE_CONFIG.whatsappMessage) {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

function wireBusinessLinks() {
  const waUrl = buildWhatsAppUrl();
  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    el.setAttribute("href", waUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  const ig = document.querySelector('[data-social="instagram"]');
  if (ig) ig.setAttribute("href", SITE_CONFIG.instagramUrl);

  const phone = document.querySelector('[data-social="phone"]');
  if (phone) phone.setAttribute("href", `tel:${SITE_CONFIG.phoneDisplay.replace(/[^\d+]/g, "")}`);

  const email = document.querySelector('[data-social="email"]');
  if (email) email.setAttribute("href", `mailto:${SITE_CONFIG.email}`);

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* ==========================================================================
   Mobile Navigation Drawer
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("mobileMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = !menu.hidden;
    menu.hidden = isOpen;
    toggle.setAttribute("aria-expanded", String(!isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ==========================================================================
   Rotating Testimonials Carousel
   ========================================================================== */
function initTestimonials() {
  const viewport = document.getElementById("testimonialViewport");
  const dotsWrap = document.getElementById("testimonialDots");
  const prevBtn = document.getElementById("testimonialPrev");
  const nextBtn = document.getElementById("testimonialNext");
  if (!viewport || !dotsWrap) return;

  let activeIndex = 0;
  let autoTimer = null;

  function renderDots() {
    dotsWrap.innerHTML = "";
    TESTIMONIALS.forEach((item, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `carousel-dot${idx === activeIndex ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `המלצה ${idx + 1} – ${item.name}`);
      dot.setAttribute("aria-selected", String(idx === activeIndex));
      dot.addEventListener("click", () => {
        if (idx === activeIndex) return;
        const direction = idx > activeIndex ? "left" : "right";
        goTo(idx, direction);
        restartAuto();
      });
      dotsWrap.appendChild(dot);
    });
  }

  function renderSlide(direction = null) {
    const item = TESTIMONIALS[activeIndex];
    const bubblesHtml = item.messages
      .map((msg) => `<div class="wa-bubble wa-bubble-client">${msg}</div>`)
      .join("");
    const animClass =
      direction === "left"
        ? " slide-from-left"
        : direction === "right"
          ? " slide-from-right"
          : "";

    viewport.innerHTML = `
      <article class="testimonial-card${animClass}">
        <div class="wa-card-header">
          <div class="wa-client-info">
            <div class="wa-avatar" aria-hidden="true">${item.initials}</div>
            <div>
              <p class="wa-client-name">${item.name}</p>
              <p class="wa-client-event">${item.event}</p>
            </div>
          </div>
          <div class="wa-stars" aria-label="5 מתוך 5 כוכבים">★★★★★</div>
        </div>
        <div class="wa-chat-body">
          ${bubblesHtml}
          <div class="wa-bubble wa-bubble-yaffit">${item.reply}</div>
        </div>
      </article>
    `;
    renderDots();
  }

  function goTo(idx, direction = "left") {
    activeIndex = (idx + TESTIMONIALS.length) % TESTIMONIALS.length;
    renderSlide(direction);
  }

  function startAuto() {
    stopAuto();
    autoTimer = window.setInterval(() => goTo(activeIndex + 1, "left"), 6500);
  }

  function stopAuto() {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function restartAuto() {
    stopAuto();
    startAuto();
  }

  prevBtn?.addEventListener("click", () => {
    goTo(activeIndex - 1, "right");
    restartAuto();
  });

  nextBtn?.addEventListener("click", () => {
    goTo(activeIndex + 1, "left");
    restartAuto();
  });

  viewport.addEventListener("mouseenter", stopAuto);
  viewport.addEventListener("mouseleave", startAuto);

  renderSlide();
  startAuto();
}

/* ==========================================================================
   Category & Photo Lightbox Modal
   ========================================================================== */
function initGalleryModal() {
  const modal = document.getElementById("galleryModal");
  const titleEl = document.getElementById("modalTitle");
  const descEl = document.getElementById("modalDesc");
  const imgEl = document.getElementById("modalImage");
  const thumbsEl = document.getElementById("modalThumbs");
  const counterEl = document.getElementById("modalCounter");
  const waCta = document.getElementById("modalWaCta");
  const prevBtn = document.getElementById("modalPrev");
  const nextBtn = document.getElementById("modalNext");
  const closeBtn = document.getElementById("modalClose");
  if (!modal) return;

  let currentImages = [];
  let currentIdx = 0;

  function renderModalImage() {
    const item = currentImages[currentIdx];
    if (!item) return;
    imgEl.src = item.src;
    imgEl.alt = item.alt || "";

    const multi = currentImages.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
    counterEl.textContent = multi ? `תמונה ${currentIdx + 1} מתוך ${currentImages.length}` : "";

    thumbsEl.innerHTML = "";
    if (multi) {
      currentImages.forEach((img, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `modal-thumb${idx === currentIdx ? " is-active" : ""}`;
        btn.innerHTML = `<img src="${img.src}" alt="">`;
        btn.addEventListener("click", () => {
          currentIdx = idx;
          renderModalImage();
        });
        thumbsEl.appendChild(btn);
      });
    }
  }

  function openModal({ title, desc, images, startIndex = 0 }) {
    currentImages = images;
    currentIdx = Math.max(0, Math.min(startIndex, images.length - 1));
    titleEl.textContent = title;
    descEl.textContent = desc || "";
    waCta.setAttribute("href", buildWhatsAppUrl());
    waCta.setAttribute("target", "_blank");
    waCta.setAttribute("rel", "noopener noreferrer");

    renderModalImage();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  // Event category cards
  document.querySelectorAll(".event-card[data-category]").forEach((card) => {
    card.addEventListener("click", () => {
      const key = card.getAttribute("data-category");
      const data = CATEGORY_GALLERIES[key];
      if (data) openModal(data);
    });
  });

  // Single photo cards (Services & Showcase trio)
  document.querySelectorAll("[data-lightbox-img]").forEach((el) => {
    el.addEventListener("click", () => {
      const src = el.getAttribute("data-lightbox-img");
      const title = el.getAttribute("data-lightbox-title") || "YofiBalloon";
      const desc = el.getAttribute("data-lightbox-desc") || "";
      openModal({
        title,
        desc,
        images: [{ src, alt: title }]
      });
    });
  });

  // Authentic WhatsApp testimonial screenshots
  document.querySelectorAll("[data-testimonial-shot]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number.parseInt(btn.getAttribute("data-testimonial-shot") || "0", 10);
      openModal({
        title: "מה לקוחות אומרים עלי",
        desc: "צילומי מסך אמיתיים מהודעות וואטסאפ של לקוחות",
        images: TESTIMONIAL_SCREENSHOTS,
        startIndex: Number.isNaN(idx) ? 0 : idx
      });
    });
  });

  prevBtn.addEventListener("click", () => {
    currentIdx = (currentIdx - 1 + currentImages.length) % currentImages.length;
    renderModalImage();
  });

  nextBtn.addEventListener("click", () => {
    currentIdx = (currentIdx + 1) % currentImages.length;
    renderModalImage();
  });

  closeBtn.addEventListener("click", closeModal);
  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft" && currentImages.length > 1) nextBtn.click();
    if (e.key === "ArrowRight" && currentImages.length > 1) prevBtn.click();
  });
}

/* ==========================================================================
   Booking Form: Minimal Callback Submission
   ========================================================================== */
function initBookingForm() {
  const form = document.getElementById("bookingForm");
  const statusEl = document.getElementById("formStatus");
  if (!form || !statusEl) return;

  function collectFormData() {
    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();

    if (!name || !phone) {
      statusEl.textContent = "אנא מלאו שם וטלפון כדי שאוכל לחזור אליכם.";
      statusEl.className = "form-status is-error";
      return null;
    }

    return { name, phone };
  }

  function formatSummary(data) {
    return [
      "היי יפית! בקשה לחזרה מאתר YofiBalloon 🎈",
      `שם: ${data.name}`,
      `טלפון: ${data.phone}`
    ].join("\n");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = collectFormData();
    if (!data) return;

    if (SITE_CONFIG.formspreeEndpoint) {
      try {
        statusEl.textContent = "שולח פרטים...";
        statusEl.className = "form-status";
        const res = await fetch(SITE_CONFIG.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: data.name,
            phone: data.phone
          })
        });
        if (!res.ok) throw new Error("Submit failed");
        statusEl.textContent = "תודה רבה! הפרטים התקבלו ואחזור אליכם בהקדם.";
        statusEl.className = "form-status is-success";
        form.reset();
      } catch {
        statusEl.textContent = "אירעה שגיאה בשליחה. אפשר לשלוח הודעה ישירה בוואטסאפ למענה מיידי.";
        statusEl.className = "form-status is-error";
      }
      return;
    }

    const subject = encodeURIComponent(`בקשה לחזרה מאתר YofiBalloon – ${data.name}`);
    const body = encodeURIComponent(formatSummary(data));
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    statusEl.textContent = "נפתחה הודעת מייל מוכנה לשליחה עם הפרטים שלכם.";
    statusEl.className = "form-status is-success";
  });
}

/* ==========================================================================
   Init
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  wireBusinessLinks();
  initMobileNav();
  initTestimonials();
  initGalleryModal();
  initBookingForm();
});
