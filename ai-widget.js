(() => {
  const style = document.createElement("style");

  style.textContent = `
    #vx-ai-launcher {
      position: fixed;
      right: 25px;
      bottom: 25px;
      z-index: 9998;
      width: 58px;
      height: 58px;
      border: none;
      border-radius: 15px;
      background: #C7F36B;
      color: #101113;
      font: 800 17px Manrope, sans-serif;
      cursor: pointer;
      box-shadow: 0 8px 35px #0008;
    }

    #vx-ai-panel {
      position: fixed;
      right: 25px;
      bottom: 95px;
      z-index: 9999;
      width: min(420px, calc(100vw - 30px));
      height: min(650px, calc(100dvh - 120px));
      background: #101113;
      border: 1px solid #C7F36B55;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 20px 70px #000b;
      display: none;
    }

    #vx-ai-panel.open {
      display: block;
    }

    #vx-ai-panel iframe {
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
    }

    @media(max-width: 500px) {
      #vx-ai-launcher {
        right: 15px;
        bottom: 15px;
      }

      #vx-ai-panel {
        right: 10px;
        bottom: 85px;
        width: calc(100vw - 20px);
        height: calc(100dvh - 110px);
      }
    }
  `;

  document.head.appendChild(style);

  const launcher = document.createElement("button");
  launcher.id = "vx-ai-launcher";
  launcher.textContent = "VX";
  launcher.setAttribute("aria-label", "Open VEXORA AI");
  launcher.setAttribute("aria-expanded", "false");

  const panel = document.createElement("div");
  panel.id = "vx-ai-panel";

  const iframe = document.createElement("iframe");
  iframe.src = "ai.html";
  iframe.title = "VEXORA AI assistant";
  iframe.loading = "lazy";

  panel.appendChild(iframe);
  document.body.append(launcher, panel);

  launcher.addEventListener("click", () => {
    const open = panel.classList.toggle("open");

    launcher.setAttribute("aria-expanded", String(open));
    launcher.textContent = open ? "×" : "VX";
  });
})();
