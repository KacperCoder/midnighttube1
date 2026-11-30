(() => {
  "use strict";

  // Avoid injecting twice if the page reinitializes.
  if (window.__midnightTubeTestLoaded) return;
  window.__midnightTubeTestLoaded = true;

  const STYLE_ID = "midnighttube-test-style";
  const BADGE_ID = "midnighttube-test-badge";

  const css = `
    /* Conservative test: deliberately avoids guessing YouTube's nav selectors. */
    html, body {
      background-color: #101014 !important;
    }

    /* Give keyboard/remote focus a visible purple outline. */
    :focus-visible {
      outline: 3px solid #A970FF !important;
      outline-offset: 3px !important;
    }

    /* Temporary on-screen proof that the stylesheet was injected. */
    #${BADGE_ID} {
      position: fixed !important;
      z-index: 2147483647 !important;
      top: 16px !important;
      right: 16px !important;
      padding: 9px 14px !important;
      border: 1px solid #A970FF !important;
      border-radius: 9px !important;
      background: #181820 !important;
      color: #FFFFFF !important;
      font: 16px/1.2 Arial, sans-serif !important;
      box-shadow: 0 0 18px rgba(169, 112, 255, .35) !important;
      pointer-events: none !important;
    }
  `;

  function install() {
    if (!document.documentElement) return;

    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = css;
      (document.head || document.documentElement).appendChild(style);
    }

    if (document.body && !document.getElementById(BADGE_ID)) {
      const badge = document.createElement("div");
      badge.id = BADGE_ID;
      badge.textContent = "MIDNIGHT CSS LOADED";
      document.body.appendChild(badge);
    }
  }

  install();
  const observer = new MutationObserver(install);
  observer.observe(document.documentElement, { childList: true, subtree: true });

  // Keep the test reversible from the page console / injected devtools:
  // window.__removeMidnightTubeTest()
  window.__removeMidnightTubeTest = () => {
    observer.disconnect();
    document.getElementById(STYLE_ID)?.remove();
    document.getElementById(BADGE_ID)?.remove();
    delete window.__midnightTubeTestLoaded;
    delete window.__removeMidnightTubeTest;
  };
})();
