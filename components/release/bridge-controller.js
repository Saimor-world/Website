export function mountBridge() {
  const root = document.getElementById("workstation");
  if (!root) return;
  const controller = new AbortController();
  const on = (target, event, handler) =>
    target.addEventListener(event, handler, { signal: controller.signal });
  const desk = document.getElementById("desktop"),
    windows = [...desk.querySelectorAll("[data-window]")],
    apps = [...root.querySelectorAll("[data-app]")],
    command = document.getElementById("mora-command"),
    toggle = document.getElementById("mora-toggle"),
    feedback = document.getElementById("desktop-feedback"),
    narrow = matchMedia("(max-width:650px)");
  const views = document.querySelectorAll("[data-bridge-mode]");
  const reset = document.getElementById("reset-desktop");
  const arrange = document.getElementById("arrange-desktop");
  const taskLists = [...root.querySelectorAll("[data-task-list]")];
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let handover;
  let z = 4,
    visible = new Set(["post", "today"]),
    active = "post";
  const names = {
    post: "Post",
    today: "Heute",
    core: "CORE",
    work: "Werkstatt",
    money: "Finanzen",
    team: "Team",
    files: "Dateien",
  };
  function announce(t) {
    feedback.textContent = t;
  }
  function layout() {
    views.forEach((view) =>
      view.setAttribute(
        "aria-pressed",
        String(view.dataset.bridgeMode === root.dataset.mode),
      ),
    );
    windows.forEach((w) => {
      const id = w.dataset.window;
      w.hidden = !visible.has(id) || (narrow.matches && id !== active);
      w.classList.toggle("active-window", id === active);
    });
    apps.forEach((b) =>
      b.classList.toggle(
        "running",
        b.dataset.app === "mora" ? !command.hidden : visible.has(b.dataset.app),
      ),
    );
  }
  function front(id) {
    const w = windows.find((x) => x.dataset.window === id);
    if (!w) return;
    active = id;
    visible.add(id);
    w.style.zIndex = String(++z);
    layout();
    announce(names[id] + " geöffnet.");
  }
  function close(id) {
    visible.delete(id);
    const w = windows.find((x) => x.dataset.window === id);
    w.classList.remove("maximized");
    if (active === id) active = [...visible].at(-1) || "";
    layout();
    announce(names[id] + " geschlossen.");
  }
  function showMora(show) {
    command.hidden = !show;
    toggle.setAttribute("aria-expanded", String(show));
    layout();
    if (show) announce("MÔRA bereit.");
  }
  on(toggle, "click", () => showMora(command.hidden));
  on(document.getElementById("mora-dismiss"), "click", () => showMora(false));
  apps.forEach((b) =>
    on(b, "click", () =>
      b.dataset.app === "mora"
        ? showMora(command.hidden)
        : front(b.dataset.app),
    ),
  );
  windows.forEach((w) => {
    const id = w.dataset.window;
    on(w, "pointerdown", () => {
      active = id;
      w.style.zIndex = String(++z);
      layout();
    });
    on(w.querySelector("[data-close]"), "click", () => close(id));
    on(w.querySelector("[data-min]"), "click", () => close(id));
    on(w.querySelector("[data-max]"), "click", () => {
      front(id);
      if (desk.dataset.layout === "tiles") setArrangement(false);
      w.classList.toggle("maximized");
      announce(
        w.classList.contains("maximized")
          ? "Fenster maximiert."
          : "Fenster wiederhergestellt.",
      );
    });
    const bar = w.querySelector(".win-bar");
    let drag = null;
    on(bar, "pointerdown", (e) => {
      if (
        e.pointerType !== "mouse" ||
        e.target.closest("button") ||
        narrow.matches ||
        desk.dataset.layout === "tiles" ||
        w.classList.contains("maximized")
      )
        return;
      const r = w.getBoundingClientRect(),
        d = desk.getBoundingClientRect();
      drag = {
        x: e.clientX,
        y: e.clientY,
        l: r.left - d.left,
        t: r.top - d.top,
      };
      bar.setPointerCapture(e.pointerId);
    });
    on(bar, "pointermove", (e) => {
      if (!drag) return;
      w.style.left =
        Math.max(
          0,
          Math.min(
            desk.clientWidth - w.offsetWidth,
            drag.l + e.clientX - drag.x,
          ),
        ) + "px";
      w.style.top =
        Math.max(
          0,
          Math.min(
            Math.max(0, desk.clientHeight - w.offsetHeight - 85),
            drag.t + e.clientY - drag.y,
          ),
        ) + "px";
      w.style.right = "auto";
      w.style.bottom = "auto";
    });
    on(bar, "pointerup", () => (drag = null));
    on(bar, "pointercancel", () => (drag = null));
  });
  const mail = document.getElementById("mail-open");
  const mailPreview = document.getElementById("mail-preview");
  function expandMail(open) {
    mailPreview.hidden = !open;
    mail.setAttribute("aria-expanded", String(open));
  }
  on(mail, "click", () => expandMail(mailPreview.hidden));
  on(root.querySelector("[data-open-request]"), "click", () => {
    front("post");
    expandMail(true);
    mail.focus({ preventScroll: true });
  });
  function clearPositions() {
    windows.forEach((w) => {
      w.classList.remove("maximized");
      for (const k of ["left", "right", "top", "bottom", "zIndex"])
        w.style[k] = "";
    });
  }
  function setArrangement(tiled) {
    clearPositions();
    desk.dataset.layout = tiled ? "tiles" : "free";
    arrange.setAttribute("aria-pressed", String(tiled));
  }
  on(arrange, "click", () => {
    const tiled = desk.dataset.layout !== "tiles";
    setArrangement(tiled);
    announce(
      tiled ? "Offene Fenster sind angeordnet." : "Freie Fensteranordnung.",
    );
  });
  function context(mode) {
    clearPositions();
    root.dataset.mode = mode;
    const event = mode === "event";
    visible = new Set(
      event ? ["post", "core", "work"] : ["today", "team", "work"],
    );
    active = event ? "work" : "today";
    taskLists.forEach((list) => {
      list.hidden = list.dataset.taskList !== mode;
    });
    const name = event ? "Sommerfest" : "Tagesplanung";
    document.getElementById("workspace-name").textContent = name;
    desk.querySelector(".desktop-caption strong").textContent = name;
    desk.querySelector(".desktop-caption small").textContent = event
      ? "Anfrage · Kontext · nächste Schritte"
      : "Termine · Team · Aufgaben";
    document.getElementById("work-title").textContent = event
      ? "Sommerfest vorbereiten"
      : "Tagesablauf abstimmen";
    document.getElementById("mora-response").textContent = event
      ? "Post, Kundenkontext und Werkstatt sind jetzt zusammen geöffnet."
      : "Heute, Team und Werkstatt sind jetzt zusammen geöffnet.";
    layout();
    announce(
      event
        ? "MÔRA hat Post, CORE und Werkstatt geöffnet."
        : "MÔRA hat Heute, Team und Werkstatt geöffnet.",
    );
    handover?.cancel();
    if (!motion.matches) {
      const shown = windows.filter((window) => !window.hidden);
      handover = shown
        .find((window) => window.dataset.window === active)
        ?.animate([{ opacity: 0.68 }, { opacity: 1 }], {
          duration: 180,
          easing: "ease-out",
        });
    }
  }
  root.querySelectorAll("[data-context]").forEach((b) =>
    on(b, "click", () => {
      context(b.dataset.context);
      showMora(false);
      windows
        .find((window) => window.dataset.window === active)
        ?.focus({ preventScroll: true });
    }),
  );
  on(reset, "click", () => {
    handover?.cancel();
    clearPositions();
    setArrangement(false);
    root.classList.remove("focused");
    focus.setAttribute("aria-pressed", "false");
    root.dataset.mode = "bridge";
    taskLists.forEach((list) => {
      list.hidden = list.dataset.taskList !== "event";
    });
    visible = new Set(["post", "today"]);
    active = "post";
    document.getElementById("workspace-name").textContent = "Arbeitsfläche";
    desk.querySelector(".desktop-caption strong").textContent = "Arbeitsfläche";
    desk.querySelector(".desktop-caption small").textContent =
      "Wähle eine Aufgabe oder ein Programm.";
    document.getElementById("work-title").textContent =
      "Veranstaltung vorbereiten";
    document.getElementById("mora-response").textContent =
      "Ich kann die Arbeitsumgebung für deine nächste Aufgabe zusammenstellen.";
    showMora(false);
    layout();
    announce("Arbeitsfläche zurückgesetzt.");
  });
  const focus = document.getElementById("focus-mode");
  on(focus, "click", () => {
    const on = root.classList.toggle("focused");
    focus.setAttribute("aria-pressed", String(on));
    if (on)
      document.getElementById("os").scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
  });
  on(narrow, "change", () => {
    clearPositions();
    layout();
  });
  views.forEach((view) =>
    on(view, "click", () => {
      context(view.dataset.bridgeMode);
      showMora(false);
    }),
  );
  const demo = new URLSearchParams(location.search).get("demo");
  if (demo === "tag") context("day");
  else if (demo === "mora") showMora(true);
  else layout();
  return () => {
    handover?.cancel();
    controller.abort();
  };
}
