import { BAND_INFO, MEMBERS, MEMORIES, SETLIST, TIMELINE } from "./data.js";

/**
 * Helper tạo element với class và textContent an toàn (tránh XSS).
 */
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function hydrateBandInfo() {
  document.querySelectorAll('[data-bind="band-name"]').forEach((el) => {
    el.textContent = BAND_INFO.name;
  });
  document.querySelectorAll('[data-bind="band-city"]').forEach((el) => {
    el.textContent = BAND_INFO.city;
  });

  const metaEl = document.querySelector('[data-bind="band-meta"]');
  if (metaEl) {
    metaEl.textContent = `${BAND_INFO.city.toUpperCase()} • EST. ${BAND_INFO.foundedYear}`;
  }

  const taglineEl = document.querySelector('[data-bind="band-tagline"]');
  if (taglineEl) taglineEl.textContent = BAND_INFO.tagline;

  const descEl = document.querySelector('[data-bind="band-desc"]');
  if (descEl) descEl.textContent = BAND_INFO.description;

  const countEl = document.getElementById("memory-count");
  if (countEl) {
    countEl.textContent = `${String(MEMORIES.length).padStart(2, "0")} Kỉ niệm`;
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function setupMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  const setOpen = (isOpen) => {
    toggle.setAttribute("aria-expanded", String(isOpen));
    nav.classList.toggle("is-open", isOpen);
  };

  toggle.addEventListener("click", () => {
    const next = toggle.getAttribute("aria-expanded") !== "true";
    setOpen(next);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

function renderMemories(onOpenMemory) {
  const grid = document.getElementById("memories-grid");
  if (!grid) return;

  const fragment = document.createDocumentFragment();
  MEMORIES.forEach((mem) => {
    const card = createEl("article", "memory-card reveal");
    card.dataset.category = mem.category;
    card.dataset.id = mem.id;

    const thumb = createEl("div", "memory-thumb");
    const img = document.createElement("img");
    img.src = mem.image;
    img.alt = `${mem.title} — ${mem.location}`;
    img.loading = "lazy";
    img.decoding = "async";

    const badge = createEl("span", "memory-cat", mem.categoryLabel);
    thumb.append(img, badge);

    const body = createEl("div", "memory-body");
    const meta = createEl("div", "memory-meta mono");
    meta.append(
      createEl("span", "", mem.date),
      createEl("span", "", "•"),
      createEl("span", "", mem.location)
    );

    const title = createEl("h3", "memory-title", mem.title);
    const caption = createEl("p", "memory-caption", mem.caption);

    const openBtn = createEl("button", "memory-open-btn", "Xem chi tiết →");
    openBtn.type = "button";
    openBtn.addEventListener("click", () => onOpenMemory(mem.id));

    body.append(meta, title, caption, openBtn);
    card.append(thumb, body);
    fragment.appendChild(card);
  });

  grid.replaceChildren(fragment);
}

function setupMemoryFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".memory-card");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      buttons.forEach((b) => b.classList.toggle("is-active", b === btn));

      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

function setupLightbox() {
  const dialog = document.getElementById("memory-lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  const imgEl = document.getElementById("lightbox-img");
  const catEl = document.getElementById("lightbox-category");
  const dateEl = document.getElementById("lightbox-date");
  const locEl = document.getElementById("lightbox-location");
  const titleEl = document.getElementById("lightbox-title");
  const descEl = document.getElementById("lightbox-desc");

  if (!dialog || !imgEl || !titleEl) {
    return () => {};
  }

  let currentIndex = 0;

  const getVisibleMemories = () => {
    const activeFilter =
      document.querySelector(".filter-btn.is-active")?.dataset.filter || "all";
    return activeFilter === "all"
      ? MEMORIES
      : MEMORIES.filter((m) => m.category === activeFilter);
  };

  const showByIndex = (index, list) => {
    if (!list.length) return;
    currentIndex = (index + list.length) % list.length;
    const item = list[currentIndex];
    imgEl.src = item.image;
    imgEl.alt = `${item.title} — ${item.location}`;
    if (catEl) catEl.textContent = item.categoryLabel;
    if (dateEl) dateEl.textContent = item.date;
    if (locEl) locEl.textContent = item.location;
    titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.caption;
  };

  const openMemory = (id) => {
    const list = getVisibleMemories();
    const idx = list.findIndex((m) => m.id === id);
    showByIndex(idx >= 0 ? idx : 0, list);
    if (!dialog.open) {
      dialog.showModal();
    }
  };

  closeBtn?.addEventListener("click", () => dialog.close());
  prevBtn?.addEventListener("click", () =>
    showByIndex(currentIndex - 1, getVisibleMemories())
  );
  nextBtn?.addEventListener("click", () =>
    showByIndex(currentIndex + 1, getVisibleMemories())
  );

  // Click backdrop để đóng
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      showByIndex(currentIndex - 1, getVisibleMemories());
    } else if (event.key === "ArrowRight") {
      showByIndex(currentIndex + 1, getVisibleMemories());
    }
  });

  return openMemory;
}

function renderTimeline() {
  const list = document.getElementById("timeline-list");
  if (!list) return;

  const fragment = document.createDocumentFragment();
  TIMELINE.forEach((item) => {
    const li = createEl("li", "timeline-item reveal");
    const top = createEl("div", "timeline-top");
    top.append(
      createEl("span", "timeline-year", item.year),
      createEl("span", "timeline-loc mono", item.location)
    );

    li.append(
      top,
      createEl("h3", "timeline-title", item.title),
      createEl("p", "timeline-desc", item.description)
    );
    fragment.appendChild(li);
  });

  list.replaceChildren(fragment);
}

function renderMembers() {
  const grid = document.getElementById("members-grid");
  if (!grid) return;

  const fragment = document.createDocumentFragment();
  MEMBERS.forEach((member) => {
    const card = createEl("article", "member-card reveal");
    card.append(
      createEl("div", "member-avatar", member.initials),
      createEl("h3", "member-name", member.name),
      createEl("p", "member-role", member.role),
      createEl("p", "member-gear mono", member.gear),
      createEl("p", "member-quote", `“${member.quote}”`)
    );
    fragment.appendChild(card);
  });

  grid.replaceChildren(fragment);
}

function setupSetlistPlayer() {
  const container = document.getElementById("setlist-tracks");
  const nowTitle = document.getElementById("now-playing-title");
  const nowMeta = document.getElementById("now-playing-meta");
  const eqBars = document.getElementById("eq-bars");
  if (!container) return;

  let activeId = null;
  let audioCtx = null;
  let activeNodes = [];
  let htmlAudio = null;
  let stopTimer = null;

  const stopPlayback = () => {
    clearTimeout(stopTimer);
    if (htmlAudio) {
      htmlAudio.pause();
      htmlAudio.currentTime = 0;
      htmlAudio = null;
    }
    activeNodes.forEach(({ osc, gain }) => {
      try {
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);
        osc.stop(audioCtx.currentTime + 0.16);
      } catch {
        // Ignore already-stopped oscillators
      }
    });
    activeNodes = [];
    activeId = null;
    eqBars?.classList.remove("is-playing");
    container.querySelectorAll(".track-row").forEach((row) => {
      row.classList.remove("is-active");
      const icon = row.querySelector(".track-play");
      if (icon) icon.textContent = "▶";
    });
  };

  const playWarmChordPreview = (freqs) => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;
    freqs.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.035 / freqs.length, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + 4.6);
      activeNodes.push({ osc, gain });
    });

    stopTimer = setTimeout(() => {
      stopPlayback();
      if (nowMeta) nowMeta.textContent = "PREVIEW ENDED • CLICK TO REPLAY";
    }, 4600);
  };

  const fragment = document.createDocumentFragment();
  SETLIST.forEach((track) => {
    const btn = createEl("button", "track-row reveal");
    btn.type = "button";
    btn.dataset.trackId = track.id;

    const playBadge = createEl("span", "track-play", "▶");
    const info = createEl("span", "track-info");
    info.append(
      createEl("span", "track-title", track.title),
      document.createElement("br"),
      createEl("span", "track-sub", track.meta)
    );
    const dur = createEl("span", "track-dur mono", track.duration);

    btn.append(playBadge, info, dur);

    btn.addEventListener("click", () => {
      const wasActive = activeId === track.id;
      stopPlayback();
      if (wasActive) {
        if (nowTitle) nowTitle.textContent = "Đã tạm dừng";
        if (nowMeta) nowMeta.textContent = "PAUSED";
        return;
      }

      activeId = track.id;
      btn.classList.add("is-active");
      playBadge.textContent = "❚❚";
      eqBars?.classList.add("is-playing");
      if (nowTitle) nowTitle.textContent = track.title;
      if (nowMeta) nowMeta.textContent = `${track.meta.toUpperCase()} • ${track.duration}`;

      if (track.audioSrc) {
        htmlAudio = new Audio(track.audioSrc);
        htmlAudio.play().catch(() => {
          playWarmChordPreview(track.chordFreqs);
        });
        htmlAudio.addEventListener("ended", stopPlayback);
      } else {
        playWarmChordPreview(track.chordFreqs);
      }
    });

    fragment.appendChild(btn);
  });

  container.replaceChildren(fragment);
}

function setupScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateBandInfo();
  setupMobileNav();
  const openMemory = setupLightbox();
  renderMemories(openMemory);
  setupMemoryFilters();
  renderTimeline();
  renderMembers();
  setupSetlistPlayer();
  setupScrollReveal();
});
