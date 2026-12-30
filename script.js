
(() => {
  const $ = (id) => document.getElementById(id);

  const setText = (id, value) => {
    const element = $(id);

    if (element && value !== undefined && value !== null) {
      element.textContent = value;
    }
  };

  const setMap = (id, url) => {
    const element = $(id);

    if (!element) return;

    if (url) {
      element.href = url;
      element.hidden = false;
    } else {
      element.hidden = true;
    }
  };

  // =====================================================
  // COUPLE INFORMATION
  // =====================================================

  setText("heroNameOne", WEDDING.couple.firstNameOne);
  setText("heroNameTwo", WEDDING.couple.firstNameTwo);
  setText("heroDate", WEDDING.displayDate);
  setText("footerDate", WEDDING.displayDate);

  setText("weddingHashtag", WEDDING.hashtag);

  // =====================================================
  // PARENTS
  // =====================================================

  function renderParentNames(elementId, parentData) {
    const container = $(elementId);

    if (!container || !parentData) return;

    const names = Array.isArray(parentData.names)
      ? parentData.names
      : parentData.names
        ? [parentData.names]
        : [];

    container.innerHTML = names
      .map(name => `<p>${escapeHtml(name)}</p>`)
      .join("");
  }

  if (WEDDING.parents) {
    renderParentNames("groomParents", WEDDING.parents.groom);
    renderParentNames("brideParents", WEDDING.parents.bride);
  }

  // =====================================================
  // LOVE STORY
  // =====================================================

  if (WEDDING.story) {
    renderStory("storyText", WEDDING.story.text);

    const storyImage = $("storyImage");

    if (storyImage && WEDDING.story.image) {
      storyImage.src = WEDDING.story.image;
    }
  }

  // =====================================================
  // WEDDING DETAILS
  // =====================================================

  setText("churchName", WEDDING.ceremony.name);
  setText("churchAddress", WEDDING.ceremony.address);
  setText("ceremonyTime", WEDDING.ceremony.time);

  setText("receptionName", WEDDING.reception.name);
  setText("receptionAddress", WEDDING.reception.address);
  setText("receptionTime", WEDDING.reception.time);

  setText("dressCodeTitle", WEDDING.dressCode.title);
  setText("dressCodeText", WEDDING.dressCode.text);

  setText("giftMessage", WEDDING.gifts.message);
  setText("giftDetails", WEDDING.gifts.details);

  setMap("churchMap", WEDDING.ceremony.mapUrl);
  setMap("receptionMap", WEDDING.reception.mapUrl);

  // =====================================================
  // COUNTDOWN
  // =====================================================

  const target = new Date(WEDDING.date).getTime();

  function updateCountdown() {
    let diff = Math.max(0, target - Date.now());

    const units = {
      days: 86400000,
      hours: 3600000,
      minutes: 60000,
      seconds: 1000
    };

    for (const [id, size] of Object.entries(units)) {
      const value = Math.floor(diff / size);

      setText(id, String(value).padStart(2, "0"));

      diff %= size;
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // =====================================================
  // MOBILE NAVIGATION
  // =====================================================

  const menuToggle = $("menuToggle");
  const mainNav = $("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation"
      );
    });

    document.querySelectorAll("#mainNav a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // =====================================================
  // ENTOURAGE
  // =====================================================

  const groups = $("entourageGroups");

  if (groups && Array.isArray(WEDDING.entourage)) {
    const roleGroups = [
      "MAID OF HONOR & BEST MAN",
      "SECONDARY SPONSORS",
      "RING, COIN & BIBLE BEARERS"
    ];

    groups.innerHTML = WEDDING.entourage.map(group => `
      <div class="entourage-group">

        <h3>${escapeHtml(group.title)}</h3>

        ${group.names.map(name => {
          const lines = name.split("\n");
          const hasRoleLabel = roleGroups.includes(group.title);
          const isFlowerGirl = group.title === "FLOWER GIRLS";

          const roleLabel = hasRoleLabel ? lines.shift() : "";
          const names = lines.length ? lines : [name];

          return `
            <p style="
              font-weight: 700;
              text-transform: uppercase;
              line-height: 1.5;
              margin: 0 0 ${isFlowerGirl ? "0.25em" : "1.2em"} 0;
            ">

              ${hasRoleLabel ? `
                <span style="
                  display: block;
                  color: #7894AA;
                  font-size: 0.78em;
                  font-weight: 700;
                  letter-spacing: 1.5px;
                  margin-bottom: 4px;
                ">${escapeHtml(roleLabel)}</span>
              ` : ""}

              <strong style="
                display: block;
                color: #333333;
                font-weight: 700;
              ">
                ${names.map(line => escapeHtml(line)).join("<br>")}
              </strong>

            </p>
          `;
        }).join("")}

      </div>
    `).join("");

    console.log(
      "Entourage loaded:",
      WEDDING.entourage.length,
      "groups"
    );

  } else {
    console.error("Entourage container or data is missing.");
  }

  // =====================================================
  // GALLERY
  // =====================================================

  const gallery = $("galleryGrid");

  if (
    gallery &&
    Array.isArray(WEDDING.gallery) &&
    WEDDING.gallery.length
  ) {
    gallery.innerHTML = WEDDING.gallery.map((src, i) => `
      <img
        src="${escapeAttr(src)}"
        alt="Mel and Jacky wedding memory ${i + 1}"
        loading="lazy">
    `).join("");
  }

  // =====================================================
  // YOUTUBE VIDEO
  // =====================================================

  if (WEDDING.youtubeUrl) {
    const id = getYouTubeId(WEDDING.youtubeUrl);

    if (id) {
      $("videoContainer").innerHTML = `
        <iframe
          id="weddingYouTubePlayer"
          src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?enablejsapi=1&playsinline=1&origin=${encodeURIComponent(window.location.origin)}"
          title="Mel and Jacky wedding video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
          loading="lazy">
        </iframe>
      `;

      window.onYouTubeIframeAPIReady = initializeWeddingYouTubePlayer;

      const youtubeScript = document.createElement("script");

      youtubeScript.src = "https://www.youtube.com/iframe_api";

      document.head.appendChild(youtubeScript);
    }
  }

  // =====================================================
  // BACKGROUND MUSIC
  // =====================================================

  const audio = $("weddingAudio");
  const musicButton = $("musicToggle");

  let videoIsPlaying = false;
  let resumeMusicAfterVideo = false;
  let userPausedMusic = false;

  function updateMusicButton(label) {
    const buttonLabel = musicButton?.querySelector("span");

    if (buttonLabel) {
      buttonLabel.textContent = label;
    }
  }

  async function playBackgroundMusic() {
    if (!audio || !audio.src || videoIsPlaying) return;

    try {
      await audio.play();
      updateMusicButton("PAUSE MUSIC");
    } catch {
      updateMusicButton("TAP TO PLAY");
    }
  }

  if (audio && musicButton) {
    if (WEDDING.musicFile) {
      audio.src = WEDDING.musicFile;
      audio.loop = true;
      playBackgroundMusic();
    } else {
      musicButton.disabled = true;
    }

    musicButton.addEventListener("click", async () => {
      if (!audio.src) return;

      if (audio.paused) {
        userPausedMusic = false;

        if (!videoIsPlaying) {
          await playBackgroundMusic();
        }

      } else {
        userPausedMusic = true;
        audio.pause();
        updateMusicButton("PLAY MUSIC");
      }
    });
  }

  // =====================================================
  // VIDEO MUSIC CONTROL
  // =====================================================

  function initializeWeddingYouTubePlayer() {
    const videoFrame = $("weddingYouTubePlayer");

    if (!videoFrame || !window.YT || !window.YT.Player) {
      return;
    }

    new YT.Player(videoFrame, {
      events: {
        onStateChange: function(event) {

          // Video started
          if (event.data === YT.PlayerState.PLAYING) {
            videoIsPlaying = true;
            resumeMusicAfterVideo = !audio.paused;

            if (!audio.paused) {
              audio.pause();
              updateMusicButton("PLAY MUSIC");
            }
          }

          // Video paused or finished
          if (
            event.data === YT.PlayerState.PAUSED ||
            event.data === YT.PlayerState.ENDED
          ) {
            videoIsPlaying = false;

            if (resumeMusicAfterVideo && !userPausedMusic) {
              resumeMusicAfterVideo = false;
              playBackgroundMusic();
            } else {
              resumeMusicAfterVideo = false;
            }
          }
        }
      }
    });
  }

  // =====================================================
  // RSVP FORM
  // =====================================================

  const attendance = $("attendance");
  const guestCount = $("guestCount");
  const guestCountWrap = $("guestCountWrap");

  const rsvpForm = $("rsvpForm");
  const rsvpSubmit = $("rsvpSubmit");
  const rsvpMessage = $("rsvpMessage");

  const phone = $("phone");
  const phoneError = $("phoneError");

  if (
    !rsvpForm ||
    !attendance ||
    !guestCount ||
    !guestCountWrap ||
    !rsvpSubmit ||
    !rsvpMessage ||
    !phone
  ) {
    console.error("One or more RSVP form elements are missing.");
    return;
  }

  // Use our own validation messages
  rsvpForm.noValidate = true;

  // Validate mobile number
  function validatePhone() {
    const isComplete = /^[0-9]{11}$/.test(phone.value);

    phone.classList.toggle("invalid", !isComplete);

    if (phoneError) {
      phoneError.hidden = isComplete;
    }

    return isComplete;
  }

  // Allow digits only, maximum 11
  phone.addEventListener("input", () => {
    phone.value = phone.value.replace(/\D/g, "").slice(0, 11);

    if (
      phone.value.length === 11 ||
      phone.classList.contains("invalid")
    ) {
      validatePhone();
    }
  });

  // Show guest count only when the guest accepts
  attendance.addEventListener("change", () => {
    const isAttending = attendance.value === "yes";

    guestCountWrap.classList.toggle("hidden", !isAttending);
    guestCount.required = isAttending;

    if (!isAttending) {
      guestCount.value = "";
    }
  });

  // Submit RSVP
  rsvpForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const generalError = "Your RSVP could not be submitted.";
    const incompleteMessage = "Please complete the necessary details.";

    if (!WEDDING.rsvpEndpoint) {
      alert(generalError);
      rsvpMessage.textContent = generalError;
      return;
    }

    const payload = {
      action: "submit",

      guestName: $("guestName").value.trim(),

      phone: phone.value.trim(),

      attending: attendance.value,

      guestCount: attendance.value === "yes"
        ? Number(guestCount.value)
        : 0,

      message: $("message").value.trim()
    };

    // Check incomplete mobile number first
    if (!validatePhone()) {
      phone.focus();
      return;
    }

    // Check other required details
    if (
      !payload.guestName ||
      !payload.attending ||
      (
        payload.attending === "yes" &&
        (
          !payload.guestCount ||
          payload.guestCount < 1 ||
          payload.guestCount > 5
        )
      )
    ) {
      alert(incompleteMessage);

      rsvpMessage.textContent = incompleteMessage;
      rsvpMessage.classList.remove("success");
      rsvpMessage.classList.add("error");

      return;
    }

    rsvpSubmit.disabled = true;
    rsvpSubmit.textContent = "SENDING...";

    rsvpMessage.textContent = "Submitting your response...";
    rsvpMessage.classList.remove("success", "error");

    try {
      const result = await postData(payload);

      if (result.ok) {
        alert(result.message);

        rsvpMessage.textContent = result.message;
        rsvpMessage.classList.remove("error");
        rsvpMessage.classList.add("success");

        rsvpForm.reset();

        guestCountWrap.classList.add("hidden");
        guestCount.required = false;

        phone.classList.remove("invalid");

        if (phoneError) {
          phoneError.hidden = true;
        }

      } else {
        const errorMessage = result.message || generalError;

        // Handle mobile number validation returned by backend
        if (errorMessage === "Mobile number incomplete.") {
          validatePhone();
          phone.focus();
          return;
        }

        alert(errorMessage);

        rsvpMessage.textContent = errorMessage;
        rsvpMessage.classList.remove("success");
        rsvpMessage.classList.add("error");
      }

    } catch (error) {
      console.error("RSVP submission error:", error);

      alert(generalError);

      rsvpMessage.textContent = generalError;
      rsvpMessage.classList.remove("success");
      rsvpMessage.classList.add("error");

    } finally {
      rsvpSubmit.disabled = false;
      rsvpSubmit.textContent = "SUBMIT RSVP";
    }
  });

  // =====================================================
  // SEND RSVP TO GOOGLE APPS SCRIPT
  // =====================================================

  async function postData(data) {
    const response = await fetch(WEDDING.rsvpEndpoint, {
      method: "POST",
      body: JSON.stringify(data)
    });

    return await response.json();
  }

  // =====================================================
  // YOUTUBE ID EXTRACTOR
  // =====================================================

  function getYouTubeId(url) {
    try {
      const u = new URL(url);

      if (u.hostname.includes("youtu.be")) {
        return u.pathname.slice(1);
      }

      if (u.hostname.includes("youtube.com")) {
        return u.searchParams.get("v") || u.pathname.split("/").pop();
      }

    } catch {
      return "";
    }

    return "";
  }

  // =====================================================
  // SAFE HTML OUTPUT
  // =====================================================

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character]));
  }

  function escapeAttr(value) {
    return escapeHtml(value);
  }

})();

// =======================================================
// LOVE STORY RENDERER
// Supports **bold** and *italic* text
// =======================================================

function renderStory(elementId, storyText) {
  const container = document.getElementById(elementId);

  if (!container || !storyText) return;

  container.innerHTML = "";

  const paragraphs = storyText.trim().split(/\n\s*\n/);

  paragraphs.forEach(paragraph => {
    const p = document.createElement("p");

    const parts = paragraph.split(/(\*\*.*?\*\*|\*.*?\*)/g);

    parts.forEach(part => {

      if (part.startsWith("**") && part.endsWith("**")) {
        const strong = document.createElement("strong");
        strong.textContent = part.slice(2, -2);
        p.appendChild(strong);

      } else if (part.startsWith("*") && part.endsWith("*")) {
        const em = document.createElement("em");
        em.textContent = part.slice(1, -1);
        p.appendChild(em);

      } else {
        p.appendChild(document.createTextNode(part));
      }

    });

    container.appendChild(p);
  });
}
