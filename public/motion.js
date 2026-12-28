// Small, one-time entrances. Content remains readable without JavaScript or animation support.
(() => {
  const header = document.querySelector(".site-header");
  if (header) {
    let scrolled;
    const updateHeader = () => {
      const next = window.scrollY > 16;
      if (next === scrolled) return;
      scrolled = next;
      header.classList.toggle("is-scrolled", next);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("pageshow", updateHeader);
  }
  const revealCollection = () => {
    const collection = document.getElementById(location.hash.slice(1));
    if (collection?.matches("details.shop-collection")) collection.open = true;
  };
  revealCollection();
  window.addEventListener("hashchange", revealCollection);
  const menu = document.querySelector(".site-menu");
  if (menu) {
    const summary = menu.querySelector("summary");
    document.addEventListener("pointerdown", event => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        summary.focus();
      }
    });
    menu.addEventListener("click", event => {
      if (event.target.closest("a")) menu.open = false;
    });
    menu.addEventListener("focusout", event => {
      if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
    });
  }
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches || !window.IntersectionObserver || !Element.prototype.animate) return;

  const active = new Map();
  const seen = new WeakSet();
  const targets = [".hero-art", ".field-updates .section-heading", ".story-aside", ".statement-emphasis", ".vision-photo"].join(",");

  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (seen.has(target)) continue;
      seen.add(target);
      // Never hide a keyboard user's current destination or a fragment-link destination.
      const fragment = document.getElementById(location.hash.slice(1));
      if (target.contains(document.activeElement) || (fragment && target.contains(fragment))) continue;
      // A card's expanding content must keep its own height animation, without a nested entrance.
      if (target.closest("details")) continue;
      const hero = target.closest(".hero");
      const index = hero && target.matches(".hero-copy > *")
        ? [...target.parentElement.children].indexOf(target) : 0;
      const animation = target.animate([
        { opacity: target.matches(".statement-emphasis") ? .6 : 0, transform: `translateY(${target.matches(".statement-emphasis") ? 0 : hero ? 16 : 20}px)` },
        { opacity: 1, transform: "translateY(0)" },
      ], {
        duration: target.matches(".statement-emphasis") ? 900 : 560,
        delay: hero ? Math.min(index * 55, 220) : 0,
        easing: "cubic-bezier(.22, 1, .36, 1)",
        fill: "backwards",
      });
      active.set(target, animation);
      animation.finished.then(() => {
        if (active.get(target) === animation) active.delete(target);
      }).catch(() => {});
    }
  }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });

  document.querySelectorAll(targets).forEach(target => observer.observe(target));
  // Focus and in-page navigation should always reveal their destination immediately.
  const finishAll = () => {
    for (const animation of active.values()) animation.cancel();
    active.clear();
  };
  document.addEventListener("focusin", event => {
    for (const [target, animation] of active) {
      if (target.contains(event.target)) {
        animation.cancel();
        active.delete(target);
      }
    }
  });
  window.addEventListener("hashchange", finishAll);
  reducedMotion.addEventListener("change", event => {
    if (event.matches) {
      observer.disconnect();
      finishAll();
    }
  });
})();

// Full-screen mobile navigation, progressively enhancing the existing details menu.
(() => {
 const legacy=document.querySelector('.site-menu'), trigger=legacy?.querySelector('summary');
 if(!trigger || !window.HTMLDialogElement?.prototype.showModal) return;
 const template=document.createElement('template');
 template.innerHTML="<dialog id=\"mission-menu\" class=\"mission-menu\" aria-label=\"Website menu\">\n  <div class=\"menu-content\">\n    <header class=\"menu-header\"><form method=\"dialog\"><button class=\"close-menu\" aria-label=\"Close menu\" autofocus>Close <span aria-hidden=\"true\">×</span></button></form></header>\n    <div class=\"menu-layout\">\n      <section class=\"contact\" aria-label=\"Contact and social links\">\n        \n        <div class=\"contact-copy\"><h2>Let’s talk</h2><a class=\"phone\" href=\"tel:+12086400244\">+1 (208) 640-0244</a><a class=\"email\" href=\"mailto:Logan.missions@icloud.com\"><strong>Send me an email</strong><span>Logan.missions@icloud.com</span></a><h2>Get connected</h2>\n          <div class=\"social-links\">\n            <a href=\"https://www.instagram.com/logan_25_doyle/\" target=\"_blank\" rel=\"noopener\" aria-label=\"Instagram\" title=\"Instagram\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"17.5\" cy=\"6.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/></svg></a>\n            <a href=\"https://www.facebook.com/logan.doyle.436445\" target=\"_blank\" rel=\"noopener\" aria-label=\"Facebook\" title=\"Facebook\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"currentColor\"><path d=\"M14.1 22v-8.7H17l.4-3.4h-3.3V7.7c0-1 .3-1.7 1.7-1.7h1.8V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5v2.5H8v3.4h2.7V22z\"/></svg></a>\n          </div>\n        </div>\n      </section>\r\n      <nav class=\"primary-nav\" aria-label=\"Main navigation\">\n        <a href=\"/#story\" style=\"--link-accent:#315dcc\">My Story</a>\n        <a href=\"/vision\" style=\"--link-accent:#e6bc46\">My Vision</a>\n        <a href=\"/newsletters\" style=\"--link-accent:#e9773f\">Updates</a>\n        <a href=\"/shop\" style=\"--link-accent:#ff7070\">Shop</a>\n        <a class=\"give\" href=\"/giving\">Give</a>\n      </nav>\n    </div>\n  </div>\n</dialog>";
 const dialog=template.content.firstElementChild;
 document.body.append(dialog);
 trigger.setAttribute('aria-haspopup','dialog');
 trigger.setAttribute('aria-controls','mission-menu');
 trigger.setAttribute('aria-expanded','false');
 trigger.addEventListener('click',event=>{
  event.preventDefault();
  if(document.querySelector('dialog[open]')) return;
  legacy.open=false;
  dialog.showModal();
  trigger.setAttribute('aria-expanded','true');
 });
 dialog.addEventListener('close',()=>{
  trigger.setAttribute('aria-expanded','false');
  if(trigger.getClientRects().length) trigger.focus({preventScroll:true});
 });
 dialog.addEventListener('keydown',event=>{
  if(event.key!=='Tab') return;
  const controls=[...dialog.querySelectorAll('a[href],button')];
  const first=controls[0],last=controls.at(-1);
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
 });
 dialog.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(!link) return;
  const url=new URL(link.href,location.origin);
  if(link.closest('.primary-nav')&&url.origin===location.origin){
   window.loganAnalytics?.('navigation_click',{destination:url.pathname.replace(/\.html$/,'')+url.hash});
  }
  dialog.close();
 });
 window.matchMedia('(min-width:900px)').addEventListener('change',event=>{
  if(event.matches&&dialog.open) dialog.close();
 });
})();
