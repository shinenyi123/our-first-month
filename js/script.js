/*
  Site behavior for A Little Story of Us.
  Personal words, photo paths, and audio details are in content.js.
*/

(() => {
  "use strict";

  const content = window.ANNIVERSARY_CONTENT;

  if (!content) {
    console.warn("Anniversary content could not be loaded.");
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const myanmarMonths = [
    "",
    "ဇန်နဝါရီလ",
    "ဖေဖော်ဝါရီလ",
    "မတ်လ",
    "ဧပြီလ",
    "မေလ",
    "ဇွန်လ",
    "ဇူလိုင်လ",
    "ဩဂုတ်လ",
    "စက်တင်ဘာလ",
    "အောက်တိုဘာလ",
    "နိုဝင်ဘာလ",
    "ဒီဇင်ဘာလ",
  ];
  const englishMonths = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const elements = {
    root: document.documentElement,
    journalSite: $("#journal-site"),
    envelopeIntro: $("#envelope-intro"),
    envelopeTrigger: $("#envelope-trigger"),
    flowerField: $("#flower-field"),
    flowerCanvas: $("#flower-canvas"),
    main: $("#main-content"),
    openStory: $("#open-story"),
    backToCover: $("#back-to-cover"),
    welcome: $("#welcome"),
    anniversaryDate: $(".opening__date"),
    anniversaryFlowers: $("#opening-flower-secrets"),
    story: $("#our-story"),
    timelineGarden: $("#timeline-garden"),
    timelineBotanical: $("#timeline-botanical"),
    timeline: $("#timeline-list"),
    gallery: $("#gallery-grid"),
    galleryIntro: $("#gallery-intro"),
    littleDetailsNotes: $("#treasure-notes"),
    littleDetailsHeading: $("#treasures-heading"),
    littleDetailsIntro: $("#treasures-intro"),
    lightbox: $("#lightbox"),
    lightboxImage: $("#lightbox-image"),
    lightboxPlaceholder: $("#lightbox-placeholder"),
    lightboxCaption: $("#lightbox-caption"),
    lightboxClose: $("#lightbox-close"),
    audio: $("#background-music"),
    musicControl: $("#music-control"),
    musicToggle: $("#music-toggle"),
    musicMute: $("#music-mute"),
    musicStatus: $("#music-status"),
    musicMemories: $("#music-memories"),
    musicSongList: $("#music-song-list"),
    cassette: $("#cassette-player"),
    cassetteTitle: $("#cassette-song-title"),
    musicMemoryText: $("#music-memory-text"),
    musicDedication: $("#music-dedication-text"),
    musicMemoriesSection: $("#music-memories"),
    musicGiftScreen: $("#music-gift-screen"),
    musicGiftForm: $("#music-gift-form"),
    musicGiftPassword: $("#music-gift-password"),
    musicGiftPasswordVisibility: $("#music-gift-password-visibility"),
    musicGiftError: $("#music-gift-error"),
    musicExperience: $("#music-experience"),
    musicMemoriesHeading: $("#music-memories-heading"),
    musicGiftBack: $("#music-gift-back"),
  };

  let storyIsOpen = false;
  let lastPhotoTrigger = null;
  let audioIsUnavailable = false;
  let envelopeIsOpening = false;
  let selectedMemorySong = null;
  let musicGiftUnlocked = false;
  let musicViewTransitioning = false;
  let refreshTimelineGrowth = () => {};

  function text(element, value) {
    if (element && typeof value === "string") {
      element.textContent = value;
    }
  }

  function toMyanmarDigits(value) {
    return String(value).replace(/\d/g, (digit) => "၀၁၂၃၄၅၆၇၈၉"[Number(digit)]);
  }

  function formatDate(value) {
    const parts = /^(\d{1,2}) ([A-Za-z]+) (\d{4})$/.exec(value);
    const monthIndex = parts ? englishMonths.indexOf(parts[2]) : -1;

    if (!parts || monthIndex < 0) {
      throw new RangeError(`Invalid anniversary date: ${value}`);
    }

    return `${toMyanmarDigits(parts[3])} ခုနှစ်၊ ${myanmarMonths[monthIndex + 1]} ${toMyanmarDigits(Number(parts[1]))} ရက်`;
  }

  function formatTime(value) {
    const parts = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(value);

    if (!parts) {
      throw new RangeError(`Invalid anniversary time: ${value}`);
    }

    const dayPart = parts[3].toUpperCase() === "PM" ? "နေ့လယ်" : "မနက်";
    return `${dayPart} ${toMyanmarDigits(parts[1])}:${toMyanmarDigits(parts[2])}`;
  }

  function setStaticContent() {
    document.title = content.site.pageTitle;

    document.querySelectorAll("[data-content]").forEach((element) => {
      const value = content.site[element.dataset.content];
      text(element, value);
    });

    elements.anniversaryDate.dateTime = content.site.anniversaryDateTime;
    text(elements.galleryIntro, content.gallery.intro);
    text(elements.littleDetailsHeading, content.littleDetails.heading);
    text(elements.littleDetailsIntro, content.littleDetails.intro);
    text(elements.musicDedication, content.dedication);
  }

  function renderTimeline() {
    const fragment = document.createDocumentFragment();
    const markerOffsets = [0, 12, -10, 12, -12, 8, 0];
    let photographIndex = 0;

    content.timeline.forEach((memory, index) => {
      const item = document.createElement("li");
      item.className = `timeline-item${memory.featured ? " is-featured" : ""}`;
      item.dataset.timelineIndex = String(index);
      item.style.transitionDelay = `${Math.min(index * 55, 275)}ms`;
      item.style.setProperty("--memory-delay", `${Math.min(index * 55, 275)}ms`);
      item.style.setProperty("--marker-offset", `${markerOffsets[index] || 0}px`);

      const date = document.createElement("time");
      date.className = "timeline-item__date";
      date.dateTime = memory.datetime;
      date.textContent = formatDate(memory.date);

      const marker = document.createElement("span");
      marker.className = "timeline-item__marker";

      marker.append(createTimelineCluster(index, memory.featured));

      const card = document.createElement("article");
      card.className = "timeline-item__card";

      const heading = document.createElement("h3");
      heading.textContent = memory.title;

      card.append(heading);

      if (memory.time) {
        const time = document.createElement("p");
        time.className = "timeline-item__time";
        time.textContent = formatTime(memory.time);
        card.append(time);
      }

      const description = document.createElement("p");
      description.className = "timeline-item__description";
      description.textContent = memory.description;
      card.append(description);

      if (memory.photo) {
        const photograph = document.createElement("figure");
        photograph.className = "timeline-item__photograph";
        if (memory.photo.answer) {
          photograph.classList.add("timeline-item__photograph--answer");
        }
        photograph.style.setProperty("--photo-rotation", index === 2 ? "-1.8deg" : "2deg");

        const frame = document.createElement("button");
        frame.type = "button";
        frame.className = "timeline-item__photo-frame";
        frame.setAttribute("aria-label", `ဓာတ်ပုံကို ကြီးကြည့်ရန် - ${memory.photo.caption || memory.photo.alt}`);

        const image = document.createElement("img");
        image.src = memory.photo.src;
        image.alt = memory.photo.alt;
        image.loading = "lazy";
        image.decoding = "async";
        frame.append(image);

        const placeholder = document.createElement("span");
        placeholder.className = "timeline-item__photo-placeholder";
        placeholder.setAttribute("aria-hidden", "true");
        placeholder.innerHTML = '<span>ဓာတ်ပုံ</span>';
        frame.append(placeholder);

        const caption = document.createElement("figcaption");
        caption.textContent = memory.photo.caption;
        photograph.append(createTimelinePhotoBotanical(photographIndex), frame, caption);
        photographIndex += 1;
        frame.addEventListener("click", () => openLightbox(memory.photo, frame));

        image.addEventListener("load", () => {
          if (image.naturalWidth > 0) {
            frame.classList.add("has-image");
          }
        });
        image.addEventListener("error", () => {
          frame.classList.remove("has-image");
        });

        card.append(photograph);
      }

      if (memory.quote) {
        const quote = document.createElement("p");
        quote.className = "timeline-item__quote";
        quote.lang = "my";
        quote.textContent = memory.quote;
        card.append(quote);

        ["one", "two", "three"].forEach((position) => {
          const petal = document.createElement("span");
          petal.className = `timeline-item__petal timeline-item__petal--${position}`;
          petal.setAttribute("aria-hidden", "true");
          card.append(petal);
        });
      }

      item.append(date, marker, card);
      fragment.append(item);
    });

    elements.timeline.replaceChildren(fragment);
  }

  function createTimelineCluster(index, featured) {
    const clusters = [
      [{ size: 34, x: 18, y: 17 }, { size: 19, x: 2, y: 4 }, { size: 21, x: 44, y: 44 }],
      [{ size: 36, x: 17, y: 18 }, { size: 21, x: 2, y: 44 }, { size: 19, x: 47, y: 4 }],
      [{ size: 38, x: 17, y: 14 }, { size: 20, x: 2, y: 42 }, { size: 22, x: 43, y: 43 }],
      [{ size: 35, x: 17, y: 18 }, { size: 18, x: 3, y: 4 }, { size: 22, x: 44, y: 40 }],
      [{ size: 39, x: 15, y: 16 }, { size: 20, x: 1, y: 42 }, { size: 21, x: 45, y: 3 }],
      [{ size: 36, x: 18, y: 17 }, { size: 21, x: 1, y: 5 }, { size: 20, x: 45, y: 43 }],
    ];
    const finalCluster = [
      { size: 35, x: 4, y: 24 },
      { size: 43, x: 14, y: 0 },
      { size: 35, x: 30, y: 24 },
      { size: 19, x: 3, y: 3 },
      { size: 21, x: 45, y: 2 },
    ];
    const cluster = document.createElement("span");
    const flowers = featured ? finalCluster : clusters[index % clusters.length];

    cluster.className = "timeline-item__cluster";
    flowers.forEach(({ size, x, y }, flowerIndex) => {
      const blossom = document.createElement("span");
      const flower = createTimelineFlower(size, index + flowerIndex, flowerIndex * (featured ? 110 : 130));
      const position = flowerIndex === 0 ? "primary" : `satellite-${flowerIndex}`;

      blossom.className = `timeline-item__cluster-bloom timeline-item__cluster-bloom--${position}`;
      blossom.style.setProperty("--flower-size", `${size}px`);
      blossom.style.setProperty("--cluster-x", `${((x + size / 2) / 70) * 100}%`);
      blossom.style.setProperty("--cluster-y", `${((y + size / 2) / 70) * 100}%`);
      const secret = content.flowerMessages.find(
        (message) => message.location === "timeline" && message.timelineIndex === index,
      );
      if (flowerIndex === 0 && secret) {
        blossom.append(createFlowerSecret(secret, flower));
      } else {
        blossom.append(flower);
      }
      cluster.append(blossom);
    });

    return cluster;
  }

  function createTimelineFlower(size, variant = 0, bloomDelay = 0) {
    const namespace = "http://www.w3.org/2000/svg";
    const flower = document.createElementNS(namespace, "svg");
    flower.classList.add("timeline-item__flower");
    flower.setAttribute("viewBox", "0 0 100 100");
    flower.setAttribute("focusable", "false");
    flower.setAttribute("aria-hidden", "true");
    flower.style.setProperty("--flower-size", `${size}px`);
    flower.style.setProperty("--bloom-delay", `${bloomDelay}ms`);
    flower.style.setProperty("--flower-angle", `${(variant % 7) * 6 - 18}deg`);

    const petals = document.createElementNS(namespace, "g");
    petals.classList.add("timeline-flower__petals");
    [0, 90, 180, 270].forEach((rotation, index) => {
      const group = document.createElementNS(namespace, "g");
      group.setAttribute("transform", `rotate(${rotation + (variant % 2 ? 3 : -3)} 50 50)`);
      const petal = document.createElementNS(namespace, "use");
      petal.classList.add("timeline-flower__petal");
      petal.style.setProperty("--petal-delay", `${index * 35}ms`);
      petal.setAttribute("href", "#timeline-kan-daw-petal");
      petal.setAttribute("x", "0");
      petal.setAttribute("y", "0");
      petal.setAttribute("width", "100");
      petal.setAttribute("height", "100");
      group.append(petal);
      petals.append(group);
    });

    const stamens = document.createElementNS(namespace, "g");
    stamens.classList.add("timeline-flower__stamens");
    const filamentCount = size < 24
      ? 16 + (variant % 3) * 2
      : 28 + (variant % 3) * 3;
    for (let index = 0; index < filamentCount; index += 1) {
      const angle = (Math.PI * 2 * index) / filamentCount + (variant % 5) * 0.045;
      const startRadius = 4 + (index % 3);
      const endRadius = 18 + ((index * 7 + variant * 3) % 14);
      const bend = ((index % 5) - 2) * 1.4;
      const startX = 50 + Math.cos(angle) * startRadius;
      const startY = 50 + Math.sin(angle) * startRadius;
      const endX = 50 + Math.cos(angle) * endRadius;
      const endY = 50 + Math.sin(angle) * endRadius;
      const controlX = 50 + Math.cos(angle) * (startRadius + endRadius) * 0.52 - Math.sin(angle) * bend;
      const controlY = 50 + Math.sin(angle) * (startRadius + endRadius) * 0.52 + Math.cos(angle) * bend;
      const filament = document.createElementNS(namespace, "path");
      filament.classList.add("timeline-flower__filament");
      filament.setAttribute("d", `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`);
      stamens.append(filament);

      if (size >= 30 || index % 2 === 0) {
        const pollen = document.createElementNS(namespace, "circle");
        pollen.classList.add("timeline-flower__pollen");
        pollen.setAttribute("cx", String(endX));
        pollen.setAttribute("cy", String(endY));
        pollen.setAttribute("r", "1.6");
        stamens.append(pollen);
      }
    }

    const core = document.createElementNS(namespace, "circle");
    core.classList.add("timeline-flower__core");
    core.setAttribute("cx", "50");
    core.setAttribute("cy", "50");
    core.setAttribute("r", "12");

    const bud = document.createElementNS(namespace, "path");
    bud.classList.add("timeline-flower__bud");
    bud.setAttribute("d", "M 50 63 C 35 54 37 39 50 29 C 63 39 65 54 50 63 Z M 50 62 Q 42 57 40 49 M 50 62 Q 58 57 60 49");

    flower.append(petals, stamens, core, bud);
    return flower;
  }

  function createTimelineBotanicalFlower(size, variant, bloomDelay, x, y) {
    const namespace = "http://www.w3.org/2000/svg";
    const illustration = createTimelineFlower(size, variant, bloomDelay);
    const blossom = document.createElementNS(namespace, "g");
    const artwork = document.createElementNS(namespace, "g");

    blossom.classList.add("timeline-botanical__blossom");
    blossom.style.setProperty("--bloom-delay", `${bloomDelay}ms`);
    blossom.style.setProperty("--flower-angle", `${(variant % 7) * 6 - 18}deg`);
    blossom.setAttribute(
      "transform",
      `translate(${x - size / 2} ${y - size / 2}) scale(${size / 100})`,
    );
    artwork.classList.add("timeline-botanical__blossom-art");
    Array.from(illustration.childNodes).forEach((part) => artwork.append(part));
    blossom.append(artwork);
    return blossom;
  }

  function createTimelinePhotoBotanical(index) {
    const namespace = "http://www.w3.org/2000/svg";
    const arrangements = [
      {
        vines: [
          "M 17 188 C 37 173 10 151 25 132 C 42 111 12 94 30 73 C 46 55 23 35 42 13",
          "M 226 183 C 207 167 233 150 218 133",
        ],
        leaves: [[22, 160, -42], [21, 119, 145], [31, 77, -38], [35, 38, 38], [220, 151, 34]],
        flowers: [[13, 14, 25], [227, 70, 21], [16, 187, 22]],
      },
      {
        vines: [
          "M 223 188 C 202 171 231 153 215 134 C 198 114 229 94 211 74 C 197 56 221 35 201 13",
          "M 14 183 C 32 165 7 147 24 129",
        ],
        leaves: [[218, 159, 38], [220, 118, -145], [211, 78, 42], [207, 39, -38], [21, 149, -34]],
        flowers: [[227, 14, 24], [13, 103, 21], [224, 187, 23]],
      },
      {
        vines: [
          "M 16 188 C 36 171 8 151 27 131 C 44 112 15 91 31 73",
          "M 224 184 C 203 167 231 147 216 128 C 202 110 226 92 213 73 C 199 53 224 33 202 13",
        ],
        leaves: [[21, 159, -40], [24, 119, 145], [29, 80, -38], [219, 152, 36], [216, 112, -145], [209, 40, -36]],
        flowers: [[13, 14, 24], [227, 99, 22], [17, 187, 21]],
      },
    ];
    const arrangement = arrangements[index % arrangements.length];
    const botanical = document.createElementNS(namespace, "svg");
    botanical.classList.add("timeline-photo-botanical");
    botanical.setAttribute("viewBox", "0 0 240 200");
    botanical.setAttribute("preserveAspectRatio", "none");
    botanical.setAttribute("aria-hidden", "true");
    botanical.setAttribute("focusable", "false");

    arrangement.vines.forEach((pathData) => {
      const path = document.createElementNS(namespace, "path");
      path.classList.add("timeline-photo-botanical__vine");
      path.setAttribute("pathLength", "1");
      path.setAttribute("d", pathData);
      botanical.append(path);
    });

    arrangement.leaves.forEach(([x, y, angle], leafIndex) => {
      const leaf = document.createElementNS(namespace, "g");
      leaf.classList.add("timeline-photo-botanical__leaf");
      leaf.setAttribute("transform", `translate(${x} ${y}) rotate(${angle})`);
      leaf.style.setProperty("--leaf-color", ["#315c38", "#477a45", "#68945b", "#91ad78"][(index + leafIndex) % 4]);
      const shape = document.createElementNS(namespace, "path");
      shape.setAttribute("d", "M 0 0 C -7 -12 -19 -15 -25 -7 C -17 3 -8 6 0 0 Z");
      leaf.append(shape);
      botanical.append(leaf);
    });

    arrangement.flowers.forEach(([x, y, size], flowerIndex) => {
      const flower = createTimelineBotanicalFlower(
        size,
        index + flowerIndex,
        flowerIndex * 90,
        x,
        y,
      );
      flower.classList.add("timeline-photo-botanical__flower");
      botanical.append(flower);
    });

    return botanical;
  }

  function createTimelineMotif(index) {
    const namespace = "http://www.w3.org/2000/svg";
    const motifPaths = [
      [
        "M12 18h39a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8H30L18 51l3-9h-9a8 8 0 0 1-8-8v-8a8 8 0 0 1 8-8Z",
        "M47 36h31a8 8 0 0 1 8 8v6a8 8 0 0 1-8 8h-7l3 8-12-8H47",
      ],
      [
        "M10 19h53l22 17-22 17H10Z",
        "M24 33a3 3 0 1 0 0 6a3 3 0 1 0 0-6Z",
        "M39 32h17",
      ],
      [
        "M11 14h74v48H11Z",
        "M11 26h74M24 14v48M72 14v48M32 36h13v13H32Z",
      ],
      [
        "M8 36 87 10 62 70 46 43 8 36Z",
        "M46 43 87 10",
      ],
      [
        "M48 13c-8 8-4 12 0 15 5-5 7-10 0-15ZM43 29h10v32H43ZM36 63h25v6H36Z",
        "M47 39h2v15h-2Z",
      ],
      [
        "M13 18h70v48H13Z",
        "M13 31h70M28 12v13M68 12v13M28 42h5M44 42h5M60 42h5M28 54h5M44 54h5",
      ],
    ];
    const motif = document.createElementNS(namespace, "svg");
    motif.classList.add("timeline-item__motif");
    motif.setAttribute("viewBox", "0 0 96 80");
    motif.setAttribute("focusable", "false");
    motif.setAttribute("aria-hidden", "true");

    if (index === 6) {
      [
        { x: 8, y: 25, size: 31 },
        { x: 32, y: 7, size: 38 },
        { x: 53, y: 27, size: 30 },
      ].forEach(({ x, y, size }, flowerIndex) => {
        const flower = createTimelineFlower(size, index + flowerIndex, flowerIndex * 130);
        flower.classList.add("timeline-item__motif-flower");
        flower.setAttribute("x", String(x));
        flower.setAttribute("y", String(y));
        motif.append(flower);
      });
      return motif;
    }

    (motifPaths[index] || []).forEach((shape) => {
      const element = document.createElementNS(namespace, "path");
      element.setAttribute("d", shape);
      motif.append(element);
    });

    return motif;
  }

  function setupTimelineBotanical() {
    const namespace = "http://www.w3.org/2000/svg";
    const reducedMotion = prefersReducedMotion.matches;
    let narrowLayout = window.matchMedia("(max-width: 760px)").matches;
    const leafPalette = ["#315C38", "#477A45", "#68945B", "#91AD78"];
    const items = Array.from(elements.timeline.querySelectorAll(".timeline-item"));
    let vine;
    let memories = [];
    let memoryProgress = [];
    let points = [];
    const revealedMemories = new Set();
    const revealLineRatio = 0.8;
    let targetProgress = reducedMotion ? 1 : 0;
    let currentProgress = reducedMotion ? 1 : 0;
    let growthFrame = 0;
    const revealedPhotos = new Set();

    function appendDateBotanical(group, item, point, index, gardenRect) {
      const dateRect = item.querySelector(".timeline-item__date").getBoundingClientRect();
      const dateX = dateRect.left - gardenRect.left;
      const dateY = dateRect.top - gardenRect.top;
      const dateWidth = dateRect.width;
      const dateHeight = dateRect.height;
      const growsRight = dateX + dateWidth / 2 > point.x;
      const side = growsRight ? 1 : -1;
      const variation = index % 6;
      const finalDate = index === items.length - 1;
      const leftPad = [14, 17, 15, 19, 13, 16][variation];
      const rightPad = [17, 14, 19, 15, 16, 13][variation];
      const topLift = finalDate ? 22 : [18, 20, 17, 22, 19, 21][variation];
      const leftEdge = dateX - leftPad;
      const rightEdge = dateX + dateWidth + rightPad;
      const topY = dateY - topLift;
      const attachmentRatio = [0.68, 0.42, 0.57, 0.34, 0.73, 0.49][variation];
      const attachmentY = dateY + dateHeight * attachmentRatio;
      const attachmentX = growsRight ? leftEdge : rightEdge;

      const connector = document.createElementNS(namespace, "path");
      connector.classList.add("timeline-botanical__twig", "timeline-botanical__date-vine");
      connector.setAttribute("pathLength", "1");
      connector.setAttribute(
        "d",
        `M ${point.x} ${point.y} C ${point.x + side * 22} ${point.y - 16} ${attachmentX - side * 18} ${attachmentY + 13} ${attachmentX} ${attachmentY}`,
      );
      group.append(connector);

      const frame = document.createElementNS(namespace, "path");
      frame.classList.add("timeline-botanical__twig", "timeline-botanical__date-vine");
      frame.setAttribute("pathLength", "1");
      frame.setAttribute(
        "d",
        growsRight
          ? `M ${attachmentX} ${attachmentY} C ${leftEdge - 10} ${dateY + dateHeight * 0.2} ${leftEdge + 5} ${topY} ${dateX + dateWidth * 0.2} ${topY} C ${dateX + dateWidth * 0.4} ${topY - 7} ${dateX + dateWidth * 0.7} ${topY - 6} ${dateX + dateWidth * 0.82} ${topY} C ${rightEdge + 10} ${dateY + dateHeight * 0.1} ${rightEdge + 8} ${dateY + dateHeight * 0.38} ${rightEdge} ${dateY + dateHeight * 0.62}`
          : `M ${attachmentX} ${attachmentY} C ${rightEdge + 10} ${dateY + dateHeight * 0.2} ${rightEdge - 5} ${topY} ${dateX + dateWidth * 0.8} ${topY} C ${dateX + dateWidth * 0.6} ${topY - 7} ${dateX + dateWidth * 0.3} ${topY - 6} ${dateX + dateWidth * 0.18} ${topY} C ${leftEdge - 10} ${dateY + dateHeight * 0.1} ${leftEdge - 8} ${dateY + dateHeight * 0.38} ${leftEdge} ${dateY + dateHeight * 0.62}`,
      );
      group.append(frame);

      const leafRatios = index === items.length - 1
        ? [0.08, 0.2, 0.33, 0.47, 0.61, 0.76, 0.9]
        : [[0.22, 0.73], [0.34, 0.82], [0.12, 0.59, 0.86], [0.26, 0.66], [0.14, 0.48, 0.78], [0.38, 0.88]][variation];
      leafRatios.forEach((ratio, leafIndex) => {
        const leaf = document.createElementNS(namespace, "path");
        const leafX = dateX + dateWidth * ratio;
        const leafY = topY + (leafIndex % 2 ? 2 : 0);
        leaf.classList.add("timeline-botanical__leaf", "timeline-botanical__date-leaf");
        leaf.setAttribute("d", "M 0 0 C -7 -12 -19 -15 -25 -7 C -17 3 -8 6 0 0 Z");
        leaf.setAttribute(
          "transform",
          `translate(${leafX} ${leafY}) rotate(${(leafIndex + index) % 2 ? 38 : -34})`,
        );
        leaf.style.setProperty("--leaf-color", leafPalette[(index + leafIndex) % leafPalette.length]);
        group.append(leaf);
      });

      const blooms = finalDate
        ? [
            { x: leftEdge - 1, y: dateY + dateHeight * 0.54, size: 25 },
            ...[0.08, 0.24, 0.4, 0.57, 0.73, 0.9].map((ratio, flowerIndex) => ({
              x: dateX + dateWidth * ratio,
              y: topY - 9,
              size: [18, 22, 19, 24, 20, 23][flowerIndex],
            })),
            { x: rightEdge + 1, y: dateY + dateHeight * 0.46, size: 26 },
          ]
        : [
            {
              x: leftEdge - 1,
              y: dateY + dateHeight * [0.58, 0.38, 0.69, 0.46, 0.62, 0.34][variation],
              size: 18 + (variation % 3) * 2,
            },
            {
              x: rightEdge + 1,
              y: dateY + dateHeight * [0.38, 0.66, 0.42, 0.72, 0.32, 0.58][variation],
              size: 19 + ((variation + 1) % 3) * 2,
            },
            {
              x: dateX + dateWidth * [0.3, 0.68, 0.46, 0.73, 0.25, 0.56][variation],
              y: topY - 9,
              size: 15 + (variation % 2) * 2,
            },
          ];

      blooms.forEach(({ x, y, size }, flowerIndex) => {
        const blossom = createTimelineBotanicalFlower(
          size,
          index * 9 + flowerIndex + 3,
          flowerIndex * (finalDate ? 45 : 85),
          x,
          y,
        );
        blossom.classList.add("timeline-botanical__blossom--date");
        if (finalDate) {
          blossom.classList.add("timeline-botanical__blossom--date-final");
        }
        group.append(blossom);
      });
    }

    function drawBranch() {
      narrowLayout = window.matchMedia("(max-width: 760px)").matches;
      const gardenRect = elements.timelineGarden.getBoundingClientRect();
      const width = Math.max(1, elements.timelineGarden.clientWidth);
      const height = Math.max(1, elements.timelineGarden.scrollHeight);
      points = items.map((item) => {
        const markerRect = item.querySelector(".timeline-item__marker").getBoundingClientRect();
        return {
          x: markerRect.left - gardenRect.left + markerRect.width / 2,
          y: markerRect.top - gardenRect.top + markerRect.height / 2,
        };
      });
      let vineData = `M ${points[0].x} ${points[0].y}`;

      elements.timelineBotanical.setAttribute("viewBox", `0 0 ${width} ${height}`);
      elements.timelineBotanical.setAttribute("preserveAspectRatio", "none");

      for (let index = 0; index < points.length - 1; index += 1) {
        const previous = points[index];
        const current = points[index + 1];
        const before = index === 0
          ? { x: previous.x * 2 - current.x, y: previous.y * 2 - current.y }
          : points[index - 1];
        const after = index + 2 < points.length
          ? points[index + 2]
          : { x: current.x * 2 - previous.x, y: current.y * 2 - previous.y };
        const control1 = {
          x: previous.x + (current.x - before.x) / 6,
          y: previous.y + (current.y - before.y) / 6,
        };
        const control2 = {
          x: current.x - (after.x - previous.x) / 6,
          y: current.y - (after.y - previous.y) / 6,
        };
        vineData += ` C ${control1.x} ${control1.y} ${control2.x} ${control2.y} ${current.x} ${current.y}`;
      }

      vine = document.createElementNS(namespace, "path");
      vine.classList.add("timeline-botanical__vine");
      vine.setAttribute("pathLength", "1");
      vine.setAttribute("d", vineData);

      const groupFragment = document.createDocumentFragment();
      memories = points.map((point, index) => {
        const group = document.createElementNS(namespace, "g");
        group.classList.add("timeline-botanical__memory");
        group.dataset.timelineMemory = String(index);

        const item = items[index];
        if (item.classList.contains("is-featured")) {
          group.classList.add("timeline-botanical__memory--featured");
        }
        appendDateBotanical(group, item, point, index, gardenRect);

        const cardRect = item.querySelector(".timeline-item__card").getBoundingClientRect();
        const cardCenter = cardRect.left - gardenRect.left + cardRect.width / 2;
        const growsRight = cardCenter > point.x;
        const branchEndX = growsRight
          ? cardRect.left - gardenRect.left - 19
          : cardRect.right - gardenRect.left + 19;
        const branchEndY = cardRect.top - gardenRect.top + 17;
        const branchPath = document.createElementNS(namespace, "path");
        branchPath.classList.add("timeline-botanical__twig");
        branchPath.setAttribute("pathLength", "1");
        branchPath.setAttribute(
          "d",
          `M ${point.x} ${point.y} C ${point.x + (growsRight ? 18 : -18)} ${point.y} ${branchEndX - (growsRight ? 22 : -22)} ${branchEndY} ${branchEndX} ${branchEndY}`,
        );
        group.append(branchPath);
        const memoryFlower = createTimelineBotanicalFlower(
          index === items.length - 1 ? 36 : 28 + (index % 2) * 3,
          index + 4,
          0,
          branchEndX,
          branchEndY,
        );
        memoryFlower.classList.add("timeline-botanical__blossom--anchor");
        group.append(memoryFlower);

        [
          { x: -9, y: -16, angle: -48 },
          { x: 10, y: -9, angle: 42 },
          { x: -14, y: 7, angle: 25 },
          { x: 13, y: -26, angle: 72 },
          { x: -18, y: -31, angle: -22 },
          { x: 18, y: 16, angle: 58 },
        ].slice(0, index === 0 ? 3 : 6).forEach(({ x, y, angle }, leafIndex) => {
          const leaf = document.createElementNS(namespace, "path");
          const leafX = narrowLayout
            ? Math.max(30, Math.min(width - 30, point.x + x))
            : point.x + x;
          leaf.classList.add("timeline-botanical__leaf");
          leaf.setAttribute("d", "M 0 0 C -7 -12 -19 -15 -25 -7 C -17 3 -8 6 0 0 Z");
          leaf.setAttribute(
            "transform",
            `translate(${leafX} ${point.y + y}) rotate(${angle})`,
          );
          leaf.style.setProperty("--leaf-color", leafPalette[(index + leafIndex) % leafPalette.length]);
          group.append(leaf);
        });

        const sprigCount = index === 0
          ? 1
          : (narrowLayout
            ? (index % 2 === 0 ? 2 : 1)
            : (index % 3 === 0 ? 3 : 2));
        for (let sprigIndex = 0; sprigIndex < sprigCount; sprigIndex += 1) {
          const sprigSide = narrowLayout
            ? -1
            : (sprigIndex === 0 ? (growsRight ? -1 : 1) : (growsRight ? 1 : -1));
          const rise = (index + sprigIndex) % 2 === 0 ? -31 : 31;
          const sprigDistance = 27 + sprigIndex * 7;
          const sprigEndX = narrowLayout
            ? Math.max(24, point.x - sprigDistance)
            : point.x + sprigSide * sprigDistance;
          const sprigEndY = point.y + rise + sprigIndex * 5;
          const sprig = document.createElementNS(namespace, "path");
          sprig.classList.add("timeline-botanical__twig", "timeline-botanical__twig--sprig");
          sprig.setAttribute("pathLength", "1");
          sprig.setAttribute(
            "d",
            `M ${point.x} ${point.y} C ${point.x + sprigSide * 9} ${point.y + rise * 0.3} ${sprigEndX - sprigSide * 10} ${sprigEndY - rise * 0.25} ${sprigEndX} ${sprigEndY}`,
          );
          group.append(sprig);

          const sprigLeaf = document.createElementNS(namespace, "path");
          const sprigLeafX = narrowLayout
            ? Math.max(30, Math.min(width - 30, point.x + sprigSide * 14))
            : point.x + sprigSide * 14;
          sprigLeaf.classList.add("timeline-botanical__leaf", "timeline-botanical__leaf--sprig");
          sprigLeaf.setAttribute("d", "M 0 0 C -7 -12 -19 -15 -25 -7 C -17 3 -8 6 0 0 Z");
          sprigLeaf.setAttribute(
            "transform",
            `translate(${sprigLeafX} ${point.y + rise * 0.48}) rotate(${sprigSide * -48})`,
          );
          sprigLeaf.style.setProperty("--leaf-color", leafPalette[(index + sprigIndex + 1) % leafPalette.length]);
          group.append(sprigLeaf);

          const size = 18 + ((index + sprigIndex) % 3) * 2;
          const blossom = createTimelineBotanicalFlower(
            size,
            index + sprigIndex + 1,
            80 + sprigIndex * 60,
            sprigEndX,
            sprigEndY,
          );
          group.append(blossom);
        }

        if (index >= items.length - 3) {
          const clusterSide = index % 2 === 0 ? -1 : 1;
          const clusterCount = index === items.length - 1 ? 9 : 5;
          for (let clusterIndex = 0; clusterIndex < clusterCount; clusterIndex += 1) {
            const clusterSideOffset = narrowLayout
              ? -1
              : clusterSide * (1 + (clusterIndex % 2) * 0.6);
            const clusterX = narrowLayout
              ? Math.max(24, point.x - (36 + (clusterIndex % 5) * 10))
              : point.x + clusterSideOffset * (28 + (clusterIndex % 4) * 13);
            const clusterY = point.y - 54 + (clusterIndex % 5) * 27;
            const clusterSize = clusterIndex % 4 === 0
              ? 30
              : 20 + ((clusterIndex * 3) % 8);
            const clusterFlower = createTimelineBotanicalFlower(
              clusterSize,
              index * 10 + clusterIndex,
              60 + clusterIndex * 35,
              clusterX,
              clusterY,
            );
            clusterFlower.classList.add("timeline-botanical__blossom--cluster");
            group.append(clusterFlower);

            const clusterLeaf = document.createElementNS(namespace, "path");
            clusterLeaf.classList.add("timeline-botanical__leaf", "timeline-botanical__leaf--cluster");
            clusterLeaf.setAttribute("d", "M 0 0 C -7 -12 -19 -15 -25 -7 C -17 3 -8 6 0 0 Z");
            clusterLeaf.setAttribute(
              "transform",
              `translate(${clusterX + clusterSideOffset * 10} ${clusterY + 18}) rotate(${clusterSideOffset * 42})`,
            );
            clusterLeaf.style.setProperty(
              "--leaf-color",
              leafPalette[(index + clusterIndex + 1) % leafPalette.length],
            );
            group.append(clusterLeaf);
          }

          if (index === items.length - 1) {
            [-1, 0, 1, -0.5, 0.5].forEach((direction, petalIndex) => {
              const petal = document.createElementNS(namespace, "path");
              petal.classList.add("timeline-botanical__falling-petal");
              petal.setAttribute(
                "d",
                "M 0 0 C 8 -4 14 3 8 10 C 2 13 -3 8 0 0 Z",
              );
              petal.setAttribute(
                "transform",
                `translate(${point.x + direction * (38 + petalIndex * 7)} ${point.y + 34 + petalIndex * 18}) rotate(${direction * 35 + petalIndex * 11})`,
              );
              petal.style.setProperty("--petal-fall-delay", `${petalIndex * 180}ms`);
              group.append(petal);
            });
          }
        }

        groupFragment.append(group);
        return group;
      });

      elements.timelineBotanical.replaceChildren(vine, groupFragment);
      const totalLength = vine.getTotalLength();
      memoryProgress = points.map((point) => {
        let low = 0;
        let high = totalLength;
        for (let iteration = 0; iteration < 22; iteration += 1) {
          const middle = (low + high) / 2;
          if (vine.getPointAtLength(middle).y < point.y) {
            low = middle;
          } else {
            high = middle;
          }
        }
        return high / totalLength;
      });

      memories.forEach((memory, index) => {
        if (!revealedMemories.has(index)) {
          return;
        }
        memory.classList.add("is-grown");
        items[index].querySelector(".timeline-item__marker").classList.add("is-bud-visible");
        if (items[index].classList.contains("is-blooming")) {
          memory.classList.add("is-blooming");
        }
      });

      applyGrowth(currentProgress);
    }

    function applyGrowth(progress) {
      if (vine) {
        vine.style.strokeDashoffset = String(1 - progress);
      }
    }

    function readScrollProgress() {
      const gardenTop = elements.timelineGarden.getBoundingClientRect().top;
      const growthLine = window.innerHeight * revealLineRatio - gardenTop;
      if (growthLine <= points[0].y) {
        return 0;
      }
      if (growthLine >= points[points.length - 1].y) {
        return 1;
      }

      for (let index = 0; index < points.length - 1; index += 1) {
        const segmentStart = points[index];
        const segmentEnd = points[index + 1];
        if (growthLine <= segmentEnd.y) {
          const segmentHeight = Math.max(1, segmentEnd.y - segmentStart.y);
          const segmentProgress = (growthLine - segmentStart.y) / segmentHeight;
          return memoryProgress[index]
            + (memoryProgress[index + 1] - memoryProgress[index]) * segmentProgress;
        }
      }
      return 1;
    }

    function animateGrowth() {
      growthFrame = 0;
      currentProgress = targetProgress;
      applyGrowth(currentProgress);
    }

    function revealMemory(index) {
      if (revealedMemories.has(index)) {
        return;
      }
      revealedMemories.add(index);

      const item = items[index];
      item.classList.add("is-revealing");
      item.querySelector(".timeline-item__marker").classList.add("is-bud-visible");
      memories[index].classList.add("is-grown");

      const startBloom = () => {
        item.classList.add("is-blooming", "is-bloomed");
        item.querySelector(".timeline-item__marker").classList.add("is-blooming");
        memories[index].classList.add("is-blooming");
        const flowerSecret = item.querySelector(".flower-secret__trigger");
        if (flowerSecret) {
          flowerSecret.disabled = false;
        }
        if (reducedMotion) {
          item.classList.add("is-date-revealed", "is-memory-revealed");
        } else {
          window.setTimeout(() => item.classList.add("is-date-revealed"), 280);
          window.setTimeout(
            () => item.classList.add("is-memory-revealed"),
            item.querySelector(".timeline-item__photograph") ? 680 : 900,
          );
        }
      };

      if (reducedMotion) {
        startBloom();
      } else {
        window.setTimeout(startBloom, 300);
      }
    }

    function revealPhoto(index) {
      const photograph = items[index].querySelector(".timeline-item__photograph");
      if (!photograph || revealedPhotos.has(index)) {
        return;
      }
      revealedPhotos.add(index);
      photograph.classList.add("is-growing");
      const botanical = photograph.querySelector(".timeline-photo-botanical");
      botanical.classList.add("is-growing");

      if (reducedMotion) {
        botanical.classList.add("is-blooming");
        photograph.classList.add("is-revealed");
        return;
      }

      window.setTimeout(() => botanical.classList.add("is-blooming"), 280);
      window.setTimeout(() => photograph.classList.add("is-revealed"), 560);
    }

    function scheduleGrowth() {
      if (reducedMotion) {
        targetProgress = 1;
        currentProgress = 1;
        applyGrowth(1);
        items.forEach((item, index) => {
          revealMemory(index);
          revealPhoto(index);
        });
        return;
      }

      const revealLine = window.innerHeight * revealLineRatio;
      items.forEach((item, index) => {
        const marker = item.querySelector(".timeline-item__marker").getBoundingClientRect();
        if (marker.top + marker.height / 2 <= revealLine) {
          revealMemory(index);
        }
        const photograph = item.querySelector(".timeline-item__photograph");
        if (photograph && photograph.getBoundingClientRect().top <= revealLine) {
          revealPhoto(index);
        }
      });

      targetProgress = Math.max(targetProgress, readScrollProgress());
      if (!growthFrame) {
        growthFrame = window.requestAnimationFrame(animateGrowth);
      }
    }

    refreshTimelineGrowth = scheduleGrowth;
    drawBranch();
    if (reducedMotion) {
      applyGrowth(1);
    } else {
      scheduleGrowth();
      window.addEventListener("scroll", scheduleGrowth, { passive: true });
    }

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(() => {
        drawBranch();
        scheduleGrowth();
      });
      observer.observe(elements.timelineGarden);
    } else {
      window.addEventListener("resize", () => {
        drawBranch();
        scheduleGrowth();
      }, { passive: true });
    }
  }

  function createPlaceholder(label) {
    const placeholder = document.createElement("div");
    placeholder.className = "photo-card__placeholder";
    placeholder.setAttribute("aria-hidden", "true");

    const placeholderText = document.createElement("span");
    placeholderText.textContent = label || "ဓာတ်ပုံ ထည့်ရန်";
    placeholder.append(placeholderText);
    return placeholder;
  }

  function renderGallery() {
    const fragment = document.createDocumentFragment();

    content.gallery.photos.forEach((photo, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "photo-card reveal-on-scroll";
      card.style.setProperty("--tilt", photo.rotation || "0deg");
      card.style.setProperty("--placeholder-hue", String(22 + ((index * 19) % 36)));
      card.setAttribute("aria-label", `ဓာတ်ပုံကို ကြည့်ရန် - ${photo.caption || `ဓာတ်ပုံ ${index + 1}`}`);

      const visual = document.createElement("span");
      visual.className = "photo-card__visual";

      if (photo.src && photo.src.trim()) {
        const image = document.createElement("img");
        image.className = "photo-card__image";
        image.src = photo.src;
        image.alt = photo.alt || "ဓာတ်ပုံ";
        image.loading = "lazy";
        image.decoding = "async";
        image.addEventListener("error", () => {
          visual.replaceChildren(createPlaceholder("ဓာတ်ပုံကို ရှာမတွေ့ပါ"));
          card.setAttribute("aria-label", `ဓာတ်ပုံကို ကြည့်ရန် - ${photo.caption || `ဓာတ်ပုံ ${index + 1}`}`);
        }, { once: true });
        visual.append(image);
      } else {
        visual.append(createPlaceholder(`ဓာတ်ပုံ ${toMyanmarDigits(String(index + 1).padStart(2, "0"))}`));
      }

      const caption = document.createElement("span");
      caption.className = "photo-card__caption";
      caption.textContent = photo.caption || "ဓာတ်ပုံလေး";

      card.append(visual, caption);
      card.addEventListener("click", () => openLightbox(photo, card));
      fragment.append(card);
    });

    elements.gallery.replaceChildren(fragment);
  }

  function createFlowerSecret(secret, flower) {
    const namespace = "http://www.w3.org/2000/svg";
    const wrapper = document.createElement("span");
    const trigger = document.createElement("button");
    const message = document.createElement("span");
    const copy = document.createElement("span");
    const close = document.createElement("button");
    const messageId = `flower-secret-message-${secret.id}`;

    wrapper.className = "flower-secret";
    wrapper.dataset.flowerSecret = secret.id;

    trigger.type = "button";
    trigger.className = "flower-secret__trigger";
    trigger.setAttribute("aria-label", "ပန်းလေးထဲက ဝှက်ထားတဲ့ စာကို ဖတ်ရန်");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", messageId);
    trigger.disabled = secret.location === "timeline";
    if (flower) {
      trigger.append(flower);
    } else {
      const illustration = document.createElementNS(namespace, "svg");
      illustration.setAttribute("viewBox", "0 0 100 100");
      illustration.setAttribute("aria-hidden", "true");
      illustration.setAttribute("focusable", "false");
      illustration.classList.add("flower-secret__illustration");
      const use = document.createElementNS(namespace, "use");
      use.setAttribute("href", "#anniversary-kan-daw-flower");
      illustration.append(use);
      trigger.append(illustration);
    }

    message.id = messageId;
    message.className = "flower-secret__message";
    message.hidden = true;
    copy.textContent = secret.message;
    copy.setAttribute("role", "status");
    copy.setAttribute("aria-live", "polite");
    close.type = "button";
    close.className = "flower-secret__close";
    close.setAttribute("aria-label", "စာလေးကို ပိတ်ရန်");
    close.textContent = "×";
    message.append(copy, close);
    wrapper.append(trigger, message);
    return wrapper;
  }

  function renderOpeningFlowerSecrets() {
    const fragment = document.createDocumentFragment();
    content.flowerMessages
      .filter((message) => message.location === "opening")
      .forEach((message) => {
        const secret = createFlowerSecret(message);
        secret.classList.add(`flower-secret--opening-${message.position || "left"}`);
        fragment.append(secret);
      });
    elements.anniversaryFlowers.replaceChildren(fragment);
  }

  function setupFlowerSecrets() {
    const secrets = Array.from(document.querySelectorAll(".flower-secret"));
    const closeSecret = (secret, restoreFocus = false) => {
      secret.classList.remove("is-open");
      secret.querySelector(".flower-secret__trigger").setAttribute("aria-expanded", "false");
      secret.querySelector(".flower-secret__message").hidden = true;
      if (restoreFocus) {
        secret.querySelector(".flower-secret__trigger").focus();
      }
    };

    secrets.forEach((secret) => {
      const trigger = secret.querySelector(".flower-secret__trigger");
      const message = secret.querySelector(".flower-secret__message");
      const close = secret.querySelector(".flower-secret__close");

      trigger.addEventListener("click", () => {
        const shouldOpen = !secret.classList.contains("is-open");
        secrets.forEach((item) => closeSecret(item));
        if (shouldOpen) {
          trigger.setAttribute("aria-expanded", "true");
          message.hidden = false;
          window.requestAnimationFrame(() => {
            if (trigger.getAttribute("aria-expanded") === "true") {
              secret.classList.add("is-open");
            }
          });
        }
      });
      close.addEventListener("click", () => closeSecret(secret, true));
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".flower-secret")) {
        secrets.forEach((secret) => closeSecret(secret));
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        secrets.forEach((secret) => closeSecret(secret, secret.classList.contains("is-open")));
      }
    });
  }

  function renderLittleDetails() {
    const revealDelays = { small: 0, medium: 170, large: 340 };
    const fragment = document.createDocumentFragment();

    content.littleDetails.notes.forEach((note, index) => {
      const paper = document.createElement("article");
      paper.className = "treasure-note";
      paper.dataset.size = note.size;
      paper.id = note.id;
      paper.style.setProperty("--note-rotation", note.rotation);
      paper.style.setProperty("--note-paper", note.paperColor);
      paper.style.setProperty("--note-delay", `${revealDelays[note.size] ?? index * 170}ms`);

      const pin = document.createElement("span");
      pin.className = "treasure-note__pin";
      pin.setAttribute("aria-hidden", "true");

      const labelText = note.label || note.date || "";

      const message = document.createElement("p");
      message.lang = "my";
      message.textContent = note.text;

      paper.append(pin);
      if (labelText) {
        const label = document.createElement("h3");
        label.className = "treasure-note__label";
        label.textContent = labelText;
        paper.append(label);
      }
      paper.append(message);
      fragment.append(paper);
    });

    elements.littleDetailsNotes.replaceChildren(fragment);
  }

  function openLightbox(photo, trigger) {
    lastPhotoTrigger = trigger;
    const hasImage = Boolean(photo.src && photo.src.trim());
    const caption = photo.caption || "ဓာတ်ပုံလေး";

    elements.lightboxCaption.textContent = caption;
    elements.lightboxImage.alt = photo.alt || caption;
    elements.lightboxImage.hidden = !hasImage;
    elements.lightboxPlaceholder.hidden = hasImage;

    if (hasImage) {
      elements.lightboxImage.src = photo.src;
    } else {
      elements.lightboxImage.removeAttribute("src");
    }

    if (typeof elements.lightbox.showModal === "function") {
      elements.lightbox.showModal();
      elements.lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (elements.lightbox.open) {
      elements.lightbox.close();
    }
  }

  function setupLightbox() {
    elements.lightboxClose.addEventListener("click", closeLightbox);

    elements.lightbox.addEventListener("click", (event) => {
      if (event.target === elements.lightbox) {
        closeLightbox();
      }
    });

    elements.lightbox.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      }
    });

    elements.lightbox.addEventListener("close", () => {
      elements.lightboxImage.removeAttribute("src");
      if (lastPhotoTrigger) {
        lastPhotoTrigger.focus();
      }
    });

    elements.lightboxImage.addEventListener("error", () => {
      elements.lightboxImage.hidden = true;
      elements.lightboxPlaceholder.hidden = false;
      elements.lightboxCaption.textContent = "ဓာတ်ပုံကို ရှာမတွေ့ပါ။ အဆင်သင့်ဖြစ်တဲ့အခါ ဓာတ်ပုံဖိုင်တွဲထဲ ထည့်ပေးပါနော်။";
    });
  }

  function formatAudioTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) {
      return "0:00";
    }
    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);
    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }

  function setCassettePlaying(isPlaying) {
    elements.cassette.dataset.playing = String(isPlaying);
  }

  function stopMemoryAudio(exceptAudio) {
    document.querySelectorAll("audio[data-memory-song]").forEach((audio) => {
      if (audio !== exceptAudio) {
        audio.pause();
        audio.currentTime = 0;
      }
    });
  }

  function updateMemorySongSelection(song) {
    selectedMemorySong = song;
    elements.cassetteTitle.textContent = song.title;
    text(elements.musicMemoryText, song.memory);
    document.querySelectorAll(".music-song").forEach((entry) => {
      entry.classList.toggle("is-selected", entry.dataset.songId === song.id);
    });
  }

  function renderMusicMemories() {
    if (!content.musicMemories || !elements.musicSongList) {
      return;
    }

    const fragment = document.createDocumentFragment();
    content.musicMemories.forEach((song, index) => {
      const entry = document.createElement("article");
      entry.className = "music-song";
      entry.dataset.songId = song.id;

      const number = document.createElement("span");
      number.className = "music-song__number";
      number.textContent = toMyanmarDigits(String(index + 1).padStart(2, "0"));

      const copy = document.createElement("div");
      copy.className = "music-song__copy";
      const title = document.createElement("h3");
      title.textContent = song.title;
      const artist = document.createElement("p");
      artist.textContent = song.artist;
      copy.append(title, artist);

      const controls = document.createElement("div");
      controls.className = "music-song__controls";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "music-song__play";
      button.setAttribute("aria-label", `${song.title} ဖွင့်ရန်`);
      button.innerHTML = '<span class="music-song__play-icon" aria-hidden="true">▶</span>';

      const progress = document.createElement("input");
      progress.type = "range";
      progress.className = "music-song__progress";
      progress.min = "0";
      progress.max = "100";
      progress.value = "0";
      progress.step = "0.1";
      progress.setAttribute("aria-label", `${song.title} နေရာရွေးရန်`);

      const time = document.createElement("span");
      time.className = "music-song__time";
      time.textContent = "0:00 / 0:00";

      controls.append(button, progress, time);
      entry.append(number, copy, controls);

      const audio = document.createElement("audio");
      audio.preload = "metadata";
      audio.src = song.audio;
      audio.dataset.memorySong = song.id;
      entry.append(audio);

      const syncPlaybackState = () => {
        const isPlaying = !audio.paused && !audio.ended;
        setCassettePlaying(isPlaying && selectedMemorySong?.id === song.id);
        button.classList.toggle("is-playing", isPlaying);
        button.querySelector(".music-song__play-icon").textContent = isPlaying ? "Ⅱ" : "▶";
        button.setAttribute("aria-label", isPlaying ? `${song.title} ခဏရပ်ရန်` : `${song.title} ဖွင့်ရန်`);
      };

      button.addEventListener("click", async () => {
        updateMemorySongSelection(song);
        stopMemoryAudio(audio);
        if (!elements.audio.paused) {
          elements.audio.pause();
        }
        if (audio.paused) {
          try {
            await audio.play();
          } catch (error) {
            syncPlaybackState();
            if (error?.name === "NotAllowedError") {
              announceMusic("Browser က သီချင်းဖွင့်ခွင့်မပေးပါ။ သီချင်းခလုတ်ကို ထပ်နှိပ်ကြည့်ပါနော်။");
            } else if (error?.name !== "AbortError") {
              button.disabled = true;
              time.textContent = "ဖွင့်မရပါ";
              announceMusic(`${song.title} ကို ဖွင့်မရပါ။ Audio ဖိုင်လမ်းကြောင်းကို စစ်ဆေးပေးပါနော်။`);
            }
          }
        } else {
          audio.pause();
        }
      });

      progress.addEventListener("input", () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          audio.currentTime = (Number(progress.value) / 100) * audio.duration;
        }
      });

      audio.addEventListener("play", () => {
        updateMemorySongSelection(song);
        syncPlaybackState();
      });
      audio.addEventListener("pause", syncPlaybackState);
      audio.addEventListener("ended", () => {
        progress.value = "100";
        syncPlaybackState();
        setCassettePlaying(false);
      });
      audio.addEventListener("timeupdate", () => {
        if (selectedMemorySong?.id === song.id) {
          const percentage = Number.isFinite(audio.duration) && audio.duration > 0
            ? (audio.currentTime / audio.duration) * 100
            : 0;
          progress.value = String(percentage);
          time.textContent = `${formatAudioTime(audio.currentTime)} / ${formatAudioTime(audio.duration)}`;
        }
      });
      audio.addEventListener("durationchange", () => {
        if (selectedMemorySong?.id === song.id) {
          time.textContent = `${formatAudioTime(audio.currentTime)} / ${formatAudioTime(audio.duration)}`;
        }
      });
      audio.addEventListener("error", () => {
        button.disabled = true;
        time.textContent = "ဖွင့်မရပါ";
        setCassettePlaying(false);
      });

      entry.addEventListener("click", (event) => {
        if (!event.target.closest("button") && !event.target.closest("input")) {
          updateMemorySongSelection(song);
        }
      });

      fragment.append(entry);
    });

    elements.musicSongList.replaceChildren(fragment);
    updateMemorySongSelection(content.musicMemories[0]);
  }

  function transitionMusicView(showExperience) {
    if (musicViewTransitioning || (showExperience && !musicGiftUnlocked)) {
      return;
    }

    musicViewTransitioning = true;
    const incoming = showExperience ? elements.musicExperience : elements.musicGiftScreen;
    const outgoing = showExperience ? elements.musicGiftScreen : elements.musicExperience;
    elements.musicMemoriesSection.setAttribute(
      "aria-labelledby",
      showExperience ? "music-memories-heading" : "music-gift-heading",
    );
    incoming.hidden = false;
    incoming.inert = false;
    incoming.setAttribute("aria-hidden", "false");
    incoming.classList.add("is-inactive");

    window.requestAnimationFrame(() => {
      incoming.classList.remove("is-inactive");
      outgoing.classList.add("is-inactive");
      outgoing.inert = true;
      outgoing.setAttribute("aria-hidden", "true");

      window.setTimeout(() => {
        outgoing.hidden = true;
        outgoing.classList.remove("is-inactive");
        musicViewTransitioning = false;
        const focusTarget = showExperience
          ? elements.musicMemoriesHeading
          : elements.musicGiftPassword;
        focusTarget.focus({ preventScroll: true });
        focusTarget.scrollIntoView({
          block: "center",
          behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        });
      }, prefersReducedMotion.matches ? 0 : 430);
    });
  }

  function setupMusicGift() {
    elements.musicGiftForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!musicGiftUnlocked && elements.musicGiftPassword.value !== content.musicPassword) {
        elements.musicGiftForm.classList.add("has-error");
        elements.musicGiftPassword.setAttribute("aria-invalid", "true");
        elements.musicGiftPassword.setAttribute(
          "aria-describedby",
          "music-gift-instruction music-gift-error",
        );
        elements.musicGiftError.hidden = false;
        elements.musicGiftPassword.focus();
        return;
      }

      musicGiftUnlocked = true;
      elements.musicGiftForm.classList.remove("has-error");
      elements.musicGiftPassword.removeAttribute("aria-invalid");
      elements.musicGiftPassword.setAttribute("aria-describedby", "music-gift-instruction");
      elements.musicGiftError.hidden = true;
      elements.musicGiftPassword.value = "";
      elements.musicGiftPassword.type = "password";
      elements.musicGiftPasswordVisibility.textContent = "ပြရန်";
      elements.musicGiftPasswordVisibility.setAttribute("aria-label", "Password ကို ပြရန်");
      elements.musicGiftPasswordVisibility.setAttribute("aria-pressed", "false");
      transitionMusicView(true);
    });

    elements.musicGiftPassword.addEventListener("input", () => {
      elements.musicGiftForm.classList.remove("has-error");
      elements.musicGiftPassword.removeAttribute("aria-invalid");
      elements.musicGiftPassword.setAttribute("aria-describedby", "music-gift-instruction");
      elements.musicGiftError.hidden = true;
    });

    elements.musicGiftPasswordVisibility.addEventListener("click", () => {
      const isHidden = elements.musicGiftPassword.type === "password";
      elements.musicGiftPassword.type = isHidden ? "text" : "password";
      elements.musicGiftPasswordVisibility.textContent = isHidden ? "ဖျောက်ရန်" : "ပြရန်";
      elements.musicGiftPasswordVisibility.setAttribute(
        "aria-label",
        isHidden ? "Password ကို ဖျောက်ရန်" : "Password ကို ပြရန်",
      );
      elements.musicGiftPasswordVisibility.setAttribute("aria-pressed", String(isHidden));
    });

    elements.musicGiftBack.addEventListener("click", () => {
      document.querySelectorAll("audio[data-memory-song]").forEach((audio) => {
        audio.pause();
      });
      setCassettePlaying(false);
      transitionMusicView(false);
    });
  }

  function announceMusic(message) {
    text(elements.musicStatus, message);
  }

  function setMusicState(state, message) {
    elements.musicControl.dataset.state = state;

    const stateSettings = {
      waiting: { label: "တေးဂီတ", description: "အမှတ်တရတွေ ဖွင့်ပြီးမှ တေးဂီတ စပါမယ်", icon: "♪" },
      playing: { label: "ခဏရပ်ရန်", description: "တေးဂီတကို ခဏရပ်ရန်", icon: "Ⅱ" },
      paused: { label: "ဖွင့်ရန်", description: "တေးဂီတ ဖွင့်ရန်", icon: "▶" },
      unavailable: { label: "တေးဂီတမရှိပါ", description: "တေးဂီတကို ဖွင့်မရပါ", icon: "—" },
    };

    const setting = stateSettings[state] || stateSettings.waiting;
    $(".music-control__label", elements.musicControl).textContent = setting.label;
    $(".music-control__icon", elements.musicControl).textContent = setting.icon;
    elements.musicToggle.setAttribute("aria-label", setting.description);

    if (message) {
      announceMusic(message);
    }
  }

  function markAudioUnavailable() {
    if (audioIsUnavailable) {
      return;
    }

    audioIsUnavailable = true;
    elements.musicToggle.disabled = true;
    elements.musicMute.disabled = true;
    setMusicState("unavailable", "တေးဂီတဖိုင်ကို ဖွင့်မရပါ။ assets/audio/comehere.mp3 ဖိုင်ကို စစ်ဆေးပေးပါနော်။");
  }

  async function playMusic() {
    if (audioIsUnavailable || !content.audio.enabled) {
      return;
    }

    try {
      await elements.audio.play();
    } catch (error) {
      // A missing local file triggers an `error` event; a blocked play is still
      // recoverable through the visible Play control.
      if (elements.audio.error) {
        markAudioUnavailable();
      } else {
        setMusicState("paused", "တေးဂီတ အဆင်သင့်ပါပဲ။ ဖွင့်ရန် ခလုတ်ကို နှိပ်ကြည့်ပါနော်။");
      }
    }
  }

  function setupAudio() {
    if (!content.audio.enabled || !content.audio.src) {
      markAudioUnavailable();
      return;
    }

    elements.audio.src = content.audio.src;
    elements.audio.volume = 0.4;
    elements.audio.loop = true;

    elements.audio.addEventListener("play", () => {
      if (!audioIsUnavailable) {
        setMusicState("playing", `${content.audio.title} ဖွင့်နေပါတယ်။`);
      }
    });

    elements.audio.addEventListener("pause", () => {
      if (!audioIsUnavailable && !elements.audio.ended) {
        setMusicState("paused", "တေးဂီတကို ခဏရပ်ထားပါတယ်။");
      }
    });

    elements.audio.addEventListener("error", markAudioUnavailable);

    elements.musicToggle.addEventListener("click", () => {
      if (audioIsUnavailable || !storyIsOpen) {
        return;
      }

      if (elements.audio.paused) {
        playMusic();
      } else {
        elements.audio.pause();
      }
    });

    elements.musicMute.addEventListener("click", () => {
      if (audioIsUnavailable || !storyIsOpen) {
        return;
      }

      elements.audio.muted = !elements.audio.muted;
      elements.musicMute.setAttribute("aria-pressed", String(elements.audio.muted));
      elements.musicMute.setAttribute("aria-label", elements.audio.muted ? "တေးဂီတ အသံပြန်ဖွင့်ရန်" : "တေးဂီတ အသံပိတ်ရန်");
      elements.musicMute.querySelector("span").textContent = elements.audio.muted ? "×" : "◌";
      announceMusic(elements.audio.muted ? "တေးဂီတ အသံပိတ်ထားပါတယ်။" : "တေးဂီတ အသံပြန်ဖွင့်ထားပါတယ်။");
    });
  }

  function openStory() {
    if (!storyIsOpen) {
      storyIsOpen = true;
      elements.root.classList.add("story-opened");
      elements.main.inert = false;
      elements.main.removeAttribute("aria-hidden");
      elements.musicToggle.disabled = audioIsUnavailable;
      elements.musicMute.disabled = audioIsUnavailable;
      playMusic();
    }
  }

  function enterMemories() {
    if (!storyIsOpen) {
      openStory();
    }
    elements.openStory.setAttribute("aria-expanded", "true");
    elements.root.classList.add("memories-opened");
    elements.main.inert = false;
    elements.main.removeAttribute("aria-hidden");
    window.requestAnimationFrame(() => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? "auto" : "smooth",
      });
      refreshTimelineGrowth();
      window.setTimeout(() => {
        refreshTimelineGrowth();
        elements.story.setAttribute("tabindex", "-1");
        elements.story.focus({ preventScroll: true });
      }, prefersReducedMotion.matches ? 0 : 650);
    });
  }

  function returnToCover() {
    elements.root.classList.remove("memories-opened");
    elements.openStory.setAttribute("aria-expanded", "false");
    elements.welcome.setAttribute("tabindex", "-1");
    window.requestAnimationFrame(() => {
      window.scrollTo({
        top: 0,
        behavior: "auto",
      });
      elements.welcome.focus({ preventScroll: true });
    });
  }

  function setupOpening() {
    elements.openStory.addEventListener("click", enterMemories);
    elements.backToCover.addEventListener("click", returnToCover);
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function createKanDawSprite(variant) {
    const sprite = document.createElement("canvas");
    const context = sprite.getContext("2d");
    const size = 160;
    const center = size / 2;
    const petalPalette = [
      ["#fffefa", "#f7f1e6"],
      ["#fffdf7", "#f4eddf"],
      ["#fffef9", "#f8f2e7"],
      ["#fffdf8", "#f5eee2"],
    ];
    const petals = Array.from({ length: 4 }, (_, index) => petalPalette[(index + variant) % petalPalette.length]);
    const golds = ["#d79b28", "#e7aa32", "#c98720", "#f0bb43"];

    sprite.width = size;
    sprite.height = size;
    context.translate(center, center);

    petals.forEach((colors, index) => {
      const angle = (Math.PI / 2) * index + randomBetween(-0.09, 0.09);
      context.save();
      context.rotate(angle);
      context.scale(randomBetween(0.94, 1.06), randomBetween(0.94, 1.08));
      context.beginPath();
      context.moveTo(-9, 8);
      context.bezierCurveTo(-15, -7, -39, -25, -36, -46);
      context.bezierCurveTo(-35, -59, -23, -64, -12, -57);
      context.bezierCurveTo(4, -48, 9, -23, 8, 1);
      context.bezierCurveTo(4, 6, -2, 9, -9, 8);
      const petalGradient = context.createLinearGradient(0, -62, 0, 9);
      petalGradient.addColorStop(0, colors[0]);
      petalGradient.addColorStop(1, colors[1]);
      context.fillStyle = petalGradient;
      context.strokeStyle = "rgba(190, 172, 142, 0.42)";
      context.lineWidth = 1.15;
      context.fill();
      context.stroke();
      context.beginPath();
      context.moveTo(-1, 4);
      context.quadraticCurveTo(1, -21, -5, -46);
      context.strokeStyle = "rgba(203, 190, 166, 0.34)";
      context.lineWidth = 0.8;
      context.stroke();
      context.restore();
    });

    const centerGlow = context.createRadialGradient(0, 0, 2, 0, 0, 31);
    centerGlow.addColorStop(0, "rgba(255, 222, 119, 0.92)");
    centerGlow.addColorStop(0.55, "rgba(232, 173, 54, 0.8)");
    centerGlow.addColorStop(1, "rgba(208, 143, 32, 0)");
    context.fillStyle = centerGlow;
    context.beginPath();
    context.arc(0, 0, 31, 0, Math.PI * 2);
    context.fill();

    const filamentCount = 72 + (variant % 3) * 8;
    for (let index = 0; index < filamentCount; index += 1) {
      const angle = (Math.PI * 2 * index) / filamentCount + randomBetween(-0.035, 0.035);
      const startRadius = randomBetween(3.5, 8.5);
      const endRadius = randomBetween(20, 34);
      const bend = randomBetween(-4.5, 4.5);
      const startX = Math.cos(angle) * startRadius;
      const startY = Math.sin(angle) * startRadius;
      const endX = Math.cos(angle) * endRadius;
      const endY = Math.sin(angle) * endRadius;
      const controlX = Math.cos(angle) * (startRadius + endRadius) * 0.54 - Math.sin(angle) * bend;
      const controlY = Math.sin(angle) * (startRadius + endRadius) * 0.54 + Math.cos(angle) * bend;
      const gold = golds[index % golds.length];

      context.beginPath();
      context.moveTo(startX, startY);
      context.quadraticCurveTo(controlX, controlY, endX, endY);
      context.strokeStyle = gold;
      context.lineWidth = randomBetween(0.65, 1.35);
      context.lineCap = "round";
      context.stroke();
      context.beginPath();
      context.arc(endX, endY, randomBetween(1.05, 2.05), 0, Math.PI * 2);
      context.fillStyle = index % 3 === 0 ? "#f5c64c" : "#c9841c";
      context.fill();
    }

    for (let index = 0; index < 38; index += 1) {
      const angle = randomBetween(0, Math.PI * 2);
      const radius = Math.sqrt(Math.random()) * 14;
      context.beginPath();
      context.arc(Math.cos(angle) * radius, Math.sin(angle) * radius, randomBetween(0.9, 1.8), 0, Math.PI * 2);
      context.fillStyle = golds[index % golds.length];
      context.fill();
    }

    const core = context.createRadialGradient(-3, -4, 1, 0, 0, 11);
    core.addColorStop(0, "#ffe27b");
    core.addColorStop(0.58, "#edb334");
    core.addColorStop(1, "#c77c19");
    context.fillStyle = core;
    context.beginPath();
    context.arc(0, 0, 10.5, 0, Math.PI * 2);
    context.fill();

    return sprite;
  }

  function createFlowerBurst(reducedMotion) {
    const canvas = elements.flowerCanvas;
    const context = canvas.getContext("2d", { alpha: true, desynchronized: true });

    if (!context) {
      console.error("Kan Daw flower animation could not create a 2D canvas context.");
      return () => {};
    }

    const mobile = window.matchMedia("(max-width: 700px)").matches;
    const area = window.innerWidth * window.innerHeight;
    const referenceArea = mobile ? 390 * 844 : 1280 * 900;
    const targetCount = mobile ? 160 : 240;
    const normalCount = Math.round(
      Math.max(mobile ? 110 : 180, Math.min(mobile ? 160 : 240, targetCount * Math.sqrt(area / referenceArea))),
    );
    const count = reducedMotion ? 36 : normalCount;
    const sizeScale = Math.max(
      mobile ? 0.64 : 0.68,
      Math.min(mobile ? 1.3 : 2.6, Math.sqrt((area / referenceArea) * (targetCount / normalCount))),
    );
    const sizeMultiplier = mobile ? 1.08 : 1.3;
    const sprites = Array.from({ length: 6 }, (_, index) => createKanDawSprite(index));
    const particles = [];
    const startedAt = performance.now();
    const duration = reducedMotion ? 1100 : 6800;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrame = 0;
    let cleanedUp = false;

    function resizeCanvas() {
      const oldWidth = width;
      const oldHeight = height;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      if (particles.length && oldWidth && oldHeight) {
        particles.forEach((particle) => {
          particle.targetX *= width / oldWidth;
          particle.targetY *= height / oldHeight;
        });
      }
    }

    resizeCanvas();
    const columns = Math.ceil(Math.sqrt(count * (width / height)));
    const rows = Math.ceil(count / columns);
    const cellWidth = width / columns;
    const cellHeight = height / rows;
    const originX = width / 2;
    const originY = height / 2;

    for (let index = 0; index < count; index += 1) {
      const column = index % columns;
      const row = Math.floor(index / columns);
      const tier = Math.random();
      let baseSize;

      if (tier < 0.18) {
        baseSize = randomBetween(38, 64);
      } else if (tier < 0.51) {
        baseSize = randomBetween(60, 96);
      } else if (tier < 0.83) {
        baseSize = randomBetween(96, 154);
      } else {
        baseSize = randomBetween(160, 240);
      }

      const targetX = (column + randomBetween(0.2, 0.8)) * cellWidth;
      const targetY = (row + randomBetween(0.2, 0.8)) * cellHeight;
      particles.push({
        sprite: sprites[Math.floor(Math.random() * sprites.length)],
        size: baseSize * sizeMultiplier * sizeScale,
        targetX,
        targetY,
        startX: originX + randomBetween(-18, 18),
        startY: originY + randomBetween(-18, 18),
        delay: reducedMotion ? randomBetween(0, 80) : randomBetween(0, 430),
        burstDuration: reducedMotion ? 0 : randomBetween(850, 1450),
        pause: reducedMotion ? 0 : randomBetween(250, 850),
        fallDuration: reducedMotion ? 0 : randomBetween(2900, 4100),
        arc: randomBetween(-height * 0.13, height * 0.22),
        sweep: randomBetween(-width * 0.065, width * 0.065),
        drift: randomBetween(-width * 0.18, width * 0.18),
        phase: randomBetween(0, Math.PI * 2),
        startRotation: randomBetween(-Math.PI, Math.PI),
        spin: randomBetween(-2.2, 2.2),
        fallSpin: randomBetween(-2.8, 2.8),
      });
    }

    particles.sort((first, second) => first.size - second.size);

    function drawFrame(now) {
      if (cleanedUp) {
        return;
      }

      const elapsed = now - startedAt;
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        const age = elapsed - particle.delay;

        if (age < 0) {
          return;
        }

        let x = particle.targetX;
        let y = particle.targetY;
        let rotation = particle.startRotation;
        let scale = 1;
        let opacity = 1;

        if (reducedMotion) {
          opacity = Math.min(1, age / 100) * Math.max(0, 1 - Math.max(0, age - 650) / 450);
        } else {
          const burstEnd = particle.burstDuration;
          const fallStart = burstEnd + particle.pause;
          const clusterProgress = Math.min(1, age / 240);

          if (age < burstEnd) {
            const progress = Math.max(0, age / burstEnd);
            const eased = 1 - (1 - progress) ** 3;

            if (age < 240) {
              const clusterRadius = 5 + clusterProgress * 27;
              x = particle.startX + Math.cos(particle.phase) * clusterRadius;
              y = particle.startY + Math.sin(particle.phase) * clusterRadius;
              scale = 0.12 + clusterProgress * 0.66;
              opacity = Math.min(1, age / 90);
            } else {
              const burstProgress = Math.max(0, Math.min(1, (age - 240) / Math.max(1, burstEnd - 240)));
              const burstEase = 1 - (1 - burstProgress) ** 3;
              x = particle.startX + (particle.targetX - particle.startX) * burstEase + Math.sin(burstProgress * Math.PI) * particle.sweep;
              y = particle.startY + (particle.targetY - particle.startY) * burstEase - Math.sin(burstProgress * Math.PI) * particle.arc;
              scale = 0.78 + burstEase * 0.22;
              opacity = Math.max(0, Math.min(1, burstProgress * 5));
            }

            rotation = particle.startRotation + eased * particle.spin;
          } else if (age < fallStart) {
            const pauseProgress = (age - burstEnd) / Math.max(1, particle.pause);
            x = particle.targetX + Math.sin(pauseProgress * Math.PI * 2 + particle.phase) * particle.sweep * 0.12;
            y = particle.targetY - Math.sin(pauseProgress * Math.PI) * 7;
            rotation = particle.startRotation + particle.spin;
          } else {
            const fallProgress = Math.min(1, (age - fallStart) / particle.fallDuration);
            const gravity = fallProgress * fallProgress;
            x = particle.targetX + particle.drift * fallProgress + Math.sin(fallProgress * 5 + particle.phase) * 18;
            y = particle.targetY + height * 1.18 * gravity;
            rotation = particle.startRotation + particle.spin + particle.fallSpin * fallProgress;
            scale = 1 - fallProgress * 0.14;
            opacity = Math.max(0, 1 - Math.max(0, fallProgress - 0.72) / 0.28);
          }
        }

        if (opacity <= 0) {
          return;
        }

        const drawSize = particle.size * scale;
        context.globalAlpha = opacity;
        context.translate(x, y);
        context.rotate(rotation);
        context.drawImage(particle.sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      });

      context.globalAlpha = 1;
      if (elapsed < duration) {
        animationFrame = window.requestAnimationFrame(drawFrame);
      }
    }

    window.addEventListener("resize", resizeCanvas, { passive: true });
    animationFrame = window.requestAnimationFrame(drawFrame);

    return () => {
      cleanedUp = true;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      context.clearRect(0, 0, width, height);
    };
  }

  function setupEnvelope() {
    elements.journalSite.inert = true;
    elements.journalSite.setAttribute("aria-hidden", "true");

    elements.envelopeTrigger.addEventListener("click", () => {
      if (envelopeIsOpening) {
        return;
      }

      envelopeIsOpening = true;
      elements.envelopeTrigger.disabled = true;
      elements.envelopeTrigger.setAttribute("aria-expanded", "true");
      elements.envelopeIntro.classList.add("is-opening");

      const reducedMotion = prefersReducedMotion.matches;
      const stopFlowerBurst = createFlowerBurst(reducedMotion);
      openStory();

      window.setTimeout(() => {
        elements.journalSite.inert = false;
        elements.journalSite.removeAttribute("aria-hidden");
        elements.journalSite.classList.add("is-revealing");
        elements.envelopeIntro.classList.add("is-revealing");
        elements.welcome.setAttribute("tabindex", "-1");
        elements.welcome.focus({ preventScroll: true });
      }, reducedMotion ? 40 : 1350);

      window.setTimeout(() => {
        elements.envelopeIntro.classList.add("is-complete");
      }, reducedMotion ? 900 : 6100);

      window.setTimeout(() => {
        stopFlowerBurst();
        elements.envelopeIntro.remove();
      }, reducedMotion ? 1450 : 6900);
    });
  }

  function setupScrollReveals() {
    const revealTargets = document.querySelectorAll(".reveal-on-scroll");

    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      revealTargets.forEach((target) => {
        target.classList.add("is-visible");
      });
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
      { threshold: 0.12, rootMargin: "0px 0px -7%" },
    );

    revealTargets.forEach((target) => observer.observe(target));
  }

  function initialize() {
    elements.main.inert = true;
    elements.main.setAttribute("aria-hidden", "true");
    setupEnvelope();
    setStaticContent();
    renderOpeningFlowerSecrets();
    renderTimeline();
    setupTimelineBotanical();
    renderGallery();
    renderLittleDetails();
    setupLightbox();
    setupFlowerSecrets();
    setupAudio();
    renderMusicMemories();
    setupMusicGift();
    setupOpening();
    setupScrollReveals();
  }

  initialize();
})();
