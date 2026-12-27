// A first-visit shop announcement. The seen preference stays in this browser.
(() => {
  const key = "loganMissions.merchWelcome.v1";
  const pathname = location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
  if (["/shop", "/giving", "/privacy", "/school-admin"].includes(pathname)) return;
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;

  const preview = ["localhost", "127.0.0.1"].includes(location.hostname)
    && new URLSearchParams(location.search).get("review") === "tshirts";
  function hasSeen() {
    for (const name of ["localStorage", "sessionStorage"]) {
      try { if (window[name].getItem(key) === "seen") return true; } catch {}
    }
    return false;
  }
  function remember() {
    for (const name of ["localStorage", "sessionStorage"]) {
      try { window[name].setItem(key, "seen"); return; } catch {}
    }
  }
  if (!preview && hasSeen()) return;

  let elapsed = false, pending = false, finished = false;
  const consent = document.querySelector(".analytics-consent");
  const observer = consent ? new MutationObserver(tryShow) : null;
  observer?.observe(consent, { attributes: true, attributeFilter: ["hidden"] });

  async function tryShow() {
    if (!elapsed || pending || finished || document.hidden) return;
    // Keep preference controls and other active tasks usable before showing the announcement.
    if (consent && !consent.hidden) return;
    if (document.querySelector("dialog[open], .site-menu[open]")) return;
    if (document.activeElement?.matches("input, textarea, select")) return;
    if (!preview && hasSeen()) { finished = true; observer?.disconnect(); return; }
    pending = true;
    try {
      const response = await fetch("/merch-feature.json");
      if (!response.ok) throw new Error("Unavailable announcement");
      const feature = await response.json();
      const product = new URL(feature.url), image = new URL(feature.image);
      if (product.protocol !== "https:" || product.hostname !== "logans-mission-shop.fourthwall.com"
        || image.protocol !== "https:" || image.hostname !== "imgproxy.fourthwall.dev") return;
      if (document.querySelector("dialog[open], .site-menu[open]") || document.hidden) return;

      const previousFocus = document.activeElement;
      const dialog = document.createElement("dialog");
      dialog.id = "merch-announcement";
      dialog.className = "merch-announcement";
      dialog.setAttribute("aria-labelledby", "merch-announcement-title");
      dialog.setAttribute("aria-describedby", "merch-announcement-description");
      dialog.innerHTML = `<div class="merch-announcement-header"><button type="button" class="merch-announcement-close" aria-label="Close T-shirt announcement" autofocus>Close</button></div><div class="merch-announcement-layout"><div class="merch-announcement-visual"><img width="480" height="560" alt=""></div><div class="merch-announcement-copy"><h2 id="merch-announcement-title">My T-shirts help support my missionary work</h2><p id="merch-announcement-description">The profits from my T-shirts, after product and platform costs, help support my ministry.</p><p class="merch-announcement-product"></p><div class="merch-announcement-actions"><a class="button button-dark" target="_blank" rel="noopener noreferrer">Shop T-shirts</a><button type="button" class="merch-announcement-continue">Continue to the website</button></div><p class="merch-announcement-note">Orders and shipping are handled by Fourthwall.</p></div></div>`;
      const photo = dialog.querySelector("img"), shop = dialog.querySelector("a");
      photo.alt = feature.imageAlt || feature.title;
      photo.decoding = "async";
      photo.addEventListener("error", () => {
        dialog.querySelector(".merch-announcement-visual").hidden = true;
        dialog.classList.add("is-text-only");
      }, { once: true });
      photo.src = image.href;
      shop.href = product.href;
      dialog.querySelector(".merch-announcement-product").textContent = feature.title;
      for (const button of dialog.querySelectorAll("button")) button.addEventListener("click", () => dialog.close());
      shop.addEventListener("click", () => dialog.close());
      dialog.addEventListener("keydown", event => {
        if (event.key !== "Tab") return;
        const controls = [...dialog.querySelectorAll("button, a[href]")];
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      });
      dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
      });
      dialog.addEventListener("close", () => {
        document.documentElement.classList.remove("merch-announcement-open");
        dialog.remove();
        if (previousFocus?.isConnected && previousFocus !== document.body) previousFocus.focus({ preventScroll: true });
      }, { once: true });
      document.body.append(dialog);
      try { dialog.showModal(); } catch { dialog.remove(); return; }
      document.documentElement.classList.add("merch-announcement-open");
      if (!preview) remember();
      finished = true;
      observer?.disconnect();
      document.removeEventListener("visibilitychange", tryShow);
    } catch {
      // A failed promotional asset must never interrupt the website itself.
      finished = true;
      observer?.disconnect();
    } finally { pending = false; }
  }
  document.addEventListener("visibilitychange", tryShow);
  // Give visitors time to read first; the explicit local preview opens promptly.
  setTimeout(() => { elapsed = true; tryShow(); }, preview ? 1200 : 25000);
})();
