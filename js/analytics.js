/**
 * Vercel Web Analytics initialization
 * This script injects the Vercel analytics tracking code
 */

(function () {
  "use strict";

  // Initialize Vercel Analytics queue
  window.va =
    window.va ||
    function () {
      (window.vaq = window.vaq || []).push(arguments);
    };

  // Create and inject the analytics script
  const script = document.createElement("script");
  script.defer = true;
  script.src = "/_vercel/insights/script.js";

  // Add the script to the document head
  if (document.head) {
    document.head.appendChild(script);
  }
})();
