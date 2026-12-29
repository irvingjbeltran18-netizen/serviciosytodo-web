/* Medición opcional. No se leen campos de contacto ni texto libre. */
(function () {
  "use strict";
  const id = "G-YDHWBKPDHT";
  const key = "syt-analytics-choice-v1";
  const services = ["construccion", "remodelacion", "mantenimiento", "tablaroca", "otro", "desconocido"];
  const paths = ["/", "/servicios", "/construccion", "/remodelacion", "/mantenimiento", "/mantenimiento/tablaroca", "/contacto", "/mision", "/trabajo", "/guias", "/guias/presupuesto-construccion-casa"];
  const path = location.pathname.replace(/\.html$/, "").replace(/\/index$/, "/").replace(/\/$/, "") || "/";
  const page = paths.includes(path) ? path : "/";
  const inferred = page.includes("tablaroca") ? "tablaroca" : services.includes(page.slice(1)) ? page.slice(1) : "desconocido";
  let active = false;
  let choice;
  try { choice = localStorage.getItem(key); } catch (_) {}
  window["ga-disable-" + id] = true;

  function save(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
  }
  function cleanLocation() {
    const url = new URL("https://serviciosytodo.com" + page);
    const input = new URLSearchParams(location.search);
    const allowed = {
      utm_source: ["google", "facebook", "instagram", "bing"],
      utm_medium: ["organic", "social", "referral", "cpc"],
      utm_campaign: ["perfil-negocio"]
    };
    Object.keys(allowed).forEach(function (k) {
      const v = input.get(k);
      if (allowed[k].includes(v)) url.searchParams.set(k, v);
    });
    return url.href;
  }
  function cleanReferrer() {
    try {
      const ref = new URL(document.referrer);
      const allowed = ["serviciosytodo.com", "www.google.com", "www.google.com.mx", "www.bing.com", "www.facebook.com", "l.facebook.com", "www.instagram.com"];
      return /^https?:$/.test(ref.protocol) && allowed.includes(ref.hostname) ? ref.origin + "/" : "";
    } catch (_) { return ""; }
  }
  function activate() {
    if (active) return;
    active = true;
    window["ga-disable-" + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag("js", new Date());
    const config = {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: cleanLocation(),
      page_referrer: cleanReferrer(),
      page_title: "Servicios y Todo " + page
    };
    gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("config", id, config);
    gtag("event", "page_view", { ...config });
    // Las vistas previas nunca envían datos a la propiedad de producción.
    if (location.hostname !== "serviciosytodo.com" || location.protocol !== "https:") return;
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.appendChild(script);
  }
  function emit(name, service, placement) {
    if (!active || choice !== "yes") return;
    gtag("event", name, {
      service_interest: services.includes(service) ? service : "desconocido",
      placement: ["contenido", "pie", "navegacion", "formulario"].includes(placement) ? placement : "contenido",
      page_path: page,
      page_location: cleanLocation(),
      page_referrer: cleanReferrer(),
      page_title: "Servicios y Todo " + page
    });
  }
  window.sytMeasurement = {
    formOpen: function (service) { emit("whatsapp_form_open", service, "formulario"); }
  };
  document.addEventListener("click", function (event) {
    const link = event.target.closest && event.target.closest("a[href]");
    if (!link) return;
    let url;
    try { url = new URL(link.href); } catch (_) { return; }
    const placement = link.closest("footer") ? "pie" : link.closest("nav") ? "navegacion" : "contenido";
    if (url.hostname === "wa.me" || url.hostname === "api.whatsapp.com") emit("whatsapp_direct_click", inferred, placement);
    if (url.protocol === "tel:") emit("phone_click", inferred, placement);
  });
  const style = document.createElement("style");
  style.textContent = ".syt-privacy{position:fixed;bottom:12px;left:12px;right:12px;max-width:560px;z-index:1000;background:#fff;color:#222;border:1px solid #aaa;border-radius:12px;padding:16px;box-shadow:0 4px 18px #0003;font:15px/1.45 system-ui}.syt-privacy button,.syt-privacy-settings{font:inherit;cursor:pointer;border:1px solid #666;border-radius:6px;padding:7px 12px;background:white;color:#222;margin:4px}.syt-privacy button:focus-visible,.syt-privacy-settings:focus-visible{outline:3px solid #b43e19}.syt-privacy p{margin:0 0 8px}";
  document.head.appendChild(style);
  const panel = document.createElement("section");
  panel.className = "syt-privacy";
  panel.setAttribute("aria-label", "Preferencias de analítica");
  panel.innerHTML = '<p><strong>Preferencias de privacidad</strong></p><p>Si acepta, usamos Google Analytics para conocer visitas e interacciones y mejorar el sitio. Puede rechazar la medición o cambiar su elección al pie de página.</p><p><a href="/aviso-de-privacidad">Consultar aviso de privacidad</a></p>';
  const yes = document.createElement("button");
  yes.type = "button"; yes.textContent = "Aceptar analítica";
  const no = document.createElement("button");
  no.type = "button"; no.textContent = "Rechazar";
  panel.append(yes, no);
  function show() { if (!panel.isConnected) document.body.appendChild(panel); }
  yes.onclick = function () { save("yes"); activate(); panel.remove(); };
  no.onclick = function () {
    save("no");
    window["ga-disable-" + id] = true;
    panel.remove();
    if (active) location.reload();
  };
  const settings = document.createElement("button");
  settings.type = "button"; settings.className = "syt-privacy-settings";
  settings.textContent = "Preferencias de privacidad";
  settings.onclick = show;
  (document.querySelector("footer") || document.body).appendChild(settings);
  const notice = document.createElement("a");
  notice.href = "/aviso-de-privacidad";
  notice.textContent = "Aviso de privacidad";
  (document.querySelector("footer") || document.body).appendChild(notice);
  if (choice === "yes") activate();
  else if (choice !== "no") show();
})();
