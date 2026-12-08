(function (root) {
  "use strict";

  const MAX_EVENTS = 20;
  let sent = 0;

  function scrub(value, maxLength) {
    return String(value == null ? "" : value)
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[email]")
      .replace(/(?:\+?\d[\d .()-]{7,}\d)/g, "[telefone]")
      .slice(0, maxLength || 4000);
  }

  function reportarErro(err, contexto) {
    const error =
      err instanceof Error ? err : new Error(scrub(err || "Erro desconhecido"));
    const event = {
      timestamp: new Date().toISOString(),
      context: scrub(contexto || "app", 120),
      message: scrub(error.message || error, 1000),
      stack: scrub(error.stack || "", 4000),
      url: String(
        root.location && root.location.href ? root.location.href : "",
      ).split(/[?#]/)[0],
    };

    root.dispatchEvent(new CustomEvent("app:error", { detail: event }));
    try {
      console.error("[app:error]", event);
    } catch (_) {}

    const endpoint = root.MONITORING_ENDPOINT;
    if (!endpoint || sent >= MAX_EVENTS) return;
    try {
      const parsed = new URL(endpoint, root.location && root.location.href);
      if (parsed.protocol !== "https:") return;
      sent++;
      const payload = JSON.stringify(event);
      if (root.navigator && typeof root.navigator.sendBeacon === "function")
        root.navigator.sendBeacon(endpoint, payload);
      else if (typeof root.fetch === "function")
        root
          .fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: payload,
            keepalive: true,
          })
          .catch(() => {});
    } catch (_) {}
  }

  root.reportarErro = reportarErro;
  root.addEventListener("error", (event) => {
    reportarErro(event.error || event.message, "window.error");
  });
  root.addEventListener("unhandledrejection", (event) => {
    reportarErro(event.reason, "unhandledrejection");
  });
})(typeof window !== "undefined" ? window : globalThis);
