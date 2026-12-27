const initShowcase = () => {
  const cards = [...document.querySelectorAll(".acc")];
  const slides = [...document.querySelectorAll(".slide")];
  const caption = document.getElementById("shotCaption");
  const tag = document.getElementById("shotTag");
  if (!cards.length) return;

  document.querySelector(".showcase").classList.add("interactive");
  const show = (index) => {
    cards.forEach((card, i) => {
      const open = i === index;
      card.classList.toggle("is-open", open);
      card.querySelector(".acc-btn")?.setAttribute("aria-expanded", String(open));
      const sym = card.querySelector(".acc-sym");
      if (sym) sym.textContent = open ? "−" : "+";
    });
    slides.forEach((img, i) => {
      img.classList.toggle("is-active", i === index);
      img.setAttribute("aria-hidden", String(i !== index));
    });

    const current = cards[index];
    if (caption) caption.textContent = current.dataset.caption ?? "";
    if (tag) tag.textContent = current.dataset.tag ?? "";
  };

  cards.forEach((card, i) => {
    card.querySelector(".acc-btn")?.addEventListener("click", () => show(i));
  });
};

const initFaq = () => {
  const tabs = [...document.querySelectorAll(".faq-tab")];
  const panels = [...document.querySelectorAll(".faq-panel")];
  const scroller = document.querySelector(".faq-scroll");
  if (!tabs.length) return;

  const select = (index, moveFocus = false) => {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
    });
    if (scroller) scroller.scrollTop = 0;
    if (moveFocus) tabs[index]?.focus();
  };

  select(0);
  document.querySelector(".faq").classList.add("interactive");
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(i));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        select((i + 1) % tabs.length, true);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        select((i - 1 + tabs.length) % tabs.length, true);
      }
    });
  });
};


function initGallery() {
  const hero = document.querySelector(".hero-shot");
  const dialog = document.querySelector("dialog");
  const slides = [...document.querySelectorAll(".slide")];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const frame = hero.querySelector(".frame");
  const enlarged = dialog.querySelector(".large-shot");
  hero.querySelectorAll(".photo-arrow").forEach(button => enlarged.append(button.cloneNode(true)));

  // Dùng chung tệp ảnh, mỗi khung giữ vị trí xem riêng.
  for (const canvas of [frame, enlarged]) {
    if (canvas === frame) canvas.replaceChildren();
    slides.forEach((slide, i) => {
      const image = slide.cloneNode(true);
      image.className = "photo" + (i === 0 ? " selected" : "");
      canvas.append(image);
    });
  }
  const display = (container, index) => {
    const current = (index + slides.length) % slides.length;
    container.dataset.index = current;
    container.querySelectorAll(".photo").forEach((image, i) => {
      image.classList.toggle("selected", i === current);
      image.setAttribute("aria-hidden", String(i !== current));
    });
    if (container === hero) frame.setAttribute("aria-label", "Phóng to ảnh: " + slides[current].querySelector("img").alt);
  };

  const mode = hero.querySelector(".preview-mode");
  document.querySelector(".feature-shot").prepend(mode.cloneNode(true));
  enlarged.append(mode.cloneNode(true));
  const buttons = document.querySelectorAll(".preview-mode button");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const theme = button.dataset.mode;
      document.documentElement.dataset.preview = theme;
      for (const option of buttons) {
        option.setAttribute("aria-pressed", String(option.dataset.mode === theme));
      }
      schedule();
    });
  }

  let timer;
  let visible = true;
  function schedule() {
    clearTimeout(timer);
    if (!visible || document.hidden || dialog.open || reduced.matches ||
        hero.querySelector(":focus-visible") || (matchMedia("(hover:hover)").matches && hero.matches(":hover"))) return;
    timer = setTimeout(() => {
      display(hero, Number(hero.dataset.index) + 1);
      schedule();
    }, 3000);
  }
  for (const container of [hero, dialog]) {
    const move = step => {
      display(container, Number(container.dataset.index) + step);
      schedule();
    };
    let touch;
    const image = container.querySelector(".frame, .large-shot");
    image.addEventListener("touchstart", event => {
      touch = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive:true});
    image.addEventListener("touchend", event => {
      if (!touch || event.touches.length) return;
      const dx = event.changedTouches[0].clientX - touch.clientX;
      const dy = event.changedTouches[0].clientY - touch.clientY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (event.cancelable) event.preventDefault();
        move(dx < 0 ? 1 : -1);
      }
      touch = null;
    }, {passive:false});
    for (const button of container.querySelectorAll("[data-step]")) {
      button.onclick = () => move(Number(button.dataset.step));
    }
    container.addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    });
  }
  display(hero, 0);
  document.body.classList.add("gallery-ready");
  for (const event of ["mouseenter", "mouseleave", "focusin", "focusout"]) {
    hero.addEventListener(event, () => requestAnimationFrame(schedule));
  }
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", schedule);
  dialog.addEventListener("close", schedule);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }).observe(hero);
  }
  schedule();
  for (const frame of document.querySelectorAll(".frame")) {
    frame.onclick = () => {
      const active = frame.querySelector(".is-active");
      display(dialog, active ? slides.indexOf(active) : Number(hero.dataset.index));
      dialog.showModal();
      schedule();
    };
    frame.onkeydown = event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        frame.click();
      }
    };
  }
  dialog.querySelector(".close-image").onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target === dialog || event.target.matches(".photo")) dialog.close();
  };
}

function releaseLinks() {
  const {hostname, protocol, pathname} = location;
  const pages = hostname.endsWith(".github.io");
  const project = pathname.split("/")[1];
  const repo = pages ? hostname.split(".")[0] + "/" + (project && !project.endsWith(".html") ? project : hostname) : "Tagliw/SoViec";
  const base = "https://github.com/" + repo;
  for (const link of document.querySelectorAll('a[href^="https://github.com/"]')) {
    if (!link.href.includes("/releases/")) {
      link.href = base;
      continue;
    }
    const file = link.getAttribute("href").split("/").pop();
    if (protocol === "file:") {
      const os = file.includes("linux") ? "Linux" : file.includes("macos") ? "macOS" : "Windows";
      link.href = "../SoViec-1.0.0-" + os + "/" + file;
    } else {
      link.href = base + "/releases/download/v1.0.0/" + file;
    }
    link.download = file;
  }
}
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function initHeader() {
  const header = document.querySelector(".header");
  const progress = header.querySelector(".read-progress");
  const links = [...header.querySelectorAll(".nav a")];
  const sections = links.map(link => document.querySelector(link.hash));
  let pending = false;
  let current = -1;

  function sync() {
    pending = false;
    const distance = document.documentElement.scrollHeight - innerHeight;
    const ratio = Math.max(0, Math.min(1, scrollY / Math.max(1, distance)));
    let active = -1;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= innerHeight * .35) active = i;
    });
    if (ratio >= .999) active = links.length - 1;
    header.classList.toggle("is-scrolled", scrollY > 8);
    header.classList.toggle("show-top", scrollY > 360);
    progress.style.transform = "scaleX(" + ratio + ")";
    if (active === current) return;
    links[current]?.removeAttribute("aria-current");
    links[active]?.setAttribute("aria-current", "location");
    current = active;
  }
  function queue() {
    if (!pending) requestAnimationFrame(sync);
    pending = true;
  }
  sync();
  window.addEventListener("scroll", queue, {passive:true});
  window.addEventListener("resize", queue);
  if ("ResizeObserver" in window) new ResizeObserver(queue).observe(document.body);
}

function initHero() {
  const heading = document.querySelector(".hero h1");
  if (!reducedMotion.matches && "Segmenter" in Intl) {
    // Giữ nguyên dấu tiếng Việt khi tách ký tự.
    const letters = new Intl.Segmenter("vi", {granularity:"grapheme"});
    heading.setAttribute("aria-label", heading.textContent);
    let delay = 0;
    for (const node of [heading.firstChild, heading.querySelector("em").firstChild]) {
      const fragment = document.createDocumentFragment();
      for (const {segment} of letters.segment(node.textContent)) {
        if (segment === " ") {
          fragment.append(" ");
          continue;
        }
        const letter = document.createElement("span");
        letter.textContent = segment;
        letter.style.animationDelay = delay + "ms";
        delay += 24;
        fragment.append(letter);
      }
      node.replaceWith(fragment);
    }
  }

  const shot = document.querySelector(".hero-shot");
  const mouse = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
  let frame;
  function reset() {
    cancelAnimationFrame(frame);
    shot.style.transform = "";
  }
  mouse.addEventListener("change", reset);
  shot.addEventListener("pointerleave", reset);
  shot.addEventListener("pointermove", event => {
    if (!mouse.matches || event.pointerType !== "mouse") return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const rect = shot.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      shot.style.transform = "perspective(1200px) rotateX(" + (-5*y) + "deg) rotateY(" + (6*x) + "deg)";
    });
  });
}

function initReveal() {
  if (!("IntersectionObserver" in window)) return;
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in-view");
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll(".section-head,.showcase,.steps,.point,.spec-card,.dl,.faq").forEach(item => reveal.observe(item));
  const papers = document.querySelector(".papers");
  new IntersectionObserver(([entry]) => {
    papers.classList.toggle("paused", !entry.isIntersecting);
  }).observe(papers);
}

function initAnswers() {
  for (const summary of document.querySelectorAll(".faq-q")) {
    const item = summary.parentElement;
    const answer = summary.nextElementSibling;
    let animation;
    summary.addEventListener("click", event => {
      if (reducedMotion.matches || !answer.animate) return;
      event.preventDefault();
      if (animation) {
        animation.reverse();
        return;
      }
      const opening = !item.open;
      item.open = true;
      const full = answer.offsetHeight;
      animation = answer.animate([
        {height:"0px",opacity:0},
        {height:full + "px",opacity:1}
      ], {duration:230,easing:"ease-in-out",direction:opening ? "normal" : "reverse"});
      animation.onfinish = () => {
        item.open = animation.playbackRate > 0 ? opening : !opening;
        animation = null;
      };
    });
  }
}

function initConfetti() {
  const colors = ["#23725c","#dca44e","#81b8a0","#315855"];
  for (const link of document.querySelectorAll("a[download]")) {
    link.addEventListener("click", () => {
      if (reducedMotion.matches || !link.animate) return;
      const rect = link.getBoundingClientRect();
      const burst = document.createElement("div");
      burst.className = "confetti";
      burst.setAttribute("aria-hidden","true");
      document.body.append(burst);
      for (let i = 0; i < 24; i++) {
        const bit = document.createElement("i");
        bit.style.background = colors[i % colors.length];
        bit.style.left = rect.left + rect.width / 2 + "px";
        bit.style.top = rect.top + "px";
        burst.append(bit);
        const x = Math.random() * 240 - 120;
        const y = 45 + Math.random() * 70;
        bit.animate([
          {transform:"translate(0,0)",opacity:1},
          {transform:"translate(" + x*.7 + "px,-" + y + "px) rotate(170deg)",offset:.45},
          {transform:"translate(" + x + "px,35px) rotate(420deg)",opacity:0}
        ], {duration:620 + Math.random()*280,easing:"ease-out",fill:"forwards"});
      }
      setTimeout(() => burst.remove(), 950);
    });
  }
}

releaseLinks();
initHeader();
initGallery();
initShowcase();
initFaq();
initHero();
initReveal();
initAnswers();
initConfetti();

