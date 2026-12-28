(() => {
  const $ = (s) => document.querySelector(s),
    all = (s) => Array.from(document.querySelectorAll(s)),
    nav = $("#nav"),
    hamb = $("#hamb");
  function close(except) {
    all("nav details").forEach((d) => {
      if (d !== except) d.open = false;
    });
  }
  function mobile(on) {
    hamb.setAttribute("aria-expanded", on);
    nav.classList.toggle("visible", on);
  }
  hamb.onclick = () => mobile(!nav.classList.contains("visible"));
  all("nav summary").forEach((s) => (s.onclick = () => close(s.parentElement)));
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target)) close();
    if (!e.target.closest("header")) mobile(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const open = $("nav details[open]");
      if (open) {
        open.querySelector("summary").focus();
        close();
      } else if (nav.classList.contains("visible")) {
        mobile(false);
        hamb.focus();
      }
    }
  });
  document.addEventListener("focusin", (e) => {
    if (!e.target.closest("nav details[open]")) close();
    if (!e.target.closest("header")) mobile(false);
  });
  const head = $("header");
  function onScroll() {
    head.classList.toggle("compact", scrollY > 70);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  all("[data-tabs]").forEach((group) => {
    const buttons = [...group.firstElementChild.querySelectorAll("button")],
      panels = group.classList.contains("eco")
        ? group.lastElementChild.children
        : [...group.children].slice(1);
    buttons.forEach(
      (b, i) =>
        (b.onclick = () => {
          buttons.forEach((o, j) => {
            o.setAttribute("aria-pressed", i === j);
            panels[j].hidden = i !== j;
          });
        }),
    );
  });
  if ($("#status"))
    $("#status").onchange = (e) =>
      all(".stat").forEach(
        (r) =>
          (r.hidden =
            e.target.selectedIndex > 0 && r.dataset.status !== e.target.value),
      );
  if ($("#filters")) {
    const [q, cat, type, deployment] = all("#filters input,#filters select");
    $("#filters").oninput = () => {
      let count = 0;
      all("[data-cat]").forEach((r) => {
        const m = r.querySelector("small").textContent.toLowerCase();
        r.hidden = !(
          r.textContent.toLowerCase().includes(q.value.toLowerCase()) &&
          (!cat.value || cat.value === r.dataset.cat) &&
          (!type.selectedIndex ||
            (type.value === "Software"
              ? m !== "manufacturer"
              : m.includes(type.value.toLowerCase()))) &&
          (!deployment.selectedIndex ||
            m.includes(deployment.value.toLowerCase()))
        );
        if (!r.hidden) count++;
      });
      $("#results").textContent = count
        ? count + " matching entries"
        : "No matches. Try another filter or reset your search.";
    };
    $("#filters").oninput();
    $("#filters").onreset = () => setTimeout($("#filters").oninput, 0);
    $("#filters").onsubmit = (e) => e.preventDefault();
  }
  const cost = $("#tco");
  if (cost) {
    cost.onsubmit = (e) => e.preventDefault();
    cost.onreset = () => setTimeout(cost.oninput, 0);
    cost.oninput = () => {
      const format = (n) =>
        n.toLocaleString("en-AU", { maximumFractionDigits: 2 });
      const totals = all("#tco fieldset").map((f) => {
        let t = Array.from(f.querySelectorAll("input")).reduce(
          (sum, v) =>
            sum +
            +v.value *
              (v.dataset.recurring !== "true"
                ? 1
                : +cost.querySelector("input").value),
          0,
        );
        f.querySelector("output").textContent = cost.checkValidity()
          ? format(t)
          : "—";
        return t;
      });
      cost.querySelector("p").textContent = cost.checkValidity()
        ? "Difference over the period · " +
          format(Math.abs(totals[0] - totals[1]))
        : "Enter non-negative amounts and a valid comparison period.";
    };
  }
  const find = $("#finder");
  if (find) {
    find.onchange = find.onreset = () => ($("#matches").hidden = true);
    find.onsubmit = (e) => {
      e.preventDefault();
      const data = new FormData(find),
        reasons = new Map();
      const include = (id, why) =>
        reasons.set(id, [...(reasons.get(id) || []), why]);
      const goal = data.get("challenge");
      include(goal, find.elements.challenge.selectedOptions[0].textContent);
      const spaces = {
        Office: "integrated-workplace",
        "Training facility": "meeting-rooms",
        Venue: "enterprise-broadcast",
        Studio: "enterprise-broadcast",
        "Distributed estate": "unified-management",
      };
      include(
        spaces[data.get("Environment")],
        data.get("Environment") + " environment",
      );
      if (data.get("Locations") !== "One")
        include("unified-management", "multiple sites need a common view");
      all("#finder input:checked").forEach((el) =>
        include(el.dataset.target, el.value),
      );
      if (data.get("Deployment") !== "Flexible")
        include(
          data.get("Deployment") === "Cloud"
            ? "it-network-cloud"
            : "software-platforms",
          data.get("Deployment") + " delivery",
        );
      const results = all("#matches article");
      results.forEach((r) => {
        const list = reasons.get(r.dataset.solution);
        r.hidden = !list;
        if (list)
          r.querySelector("p").textContent =
            "Matched on " + list.join(", ") + ".";
      });
      const primary = results.find((r) => r.dataset.solution === goal);
      $("#matches h3").after(primary);
      const link = $("#matches .btn");
      const subject = primary.querySelector("a").textContent.trim();
      const details = [
        "Business challenge: " +
          find.elements.challenge.selectedOptions[0].textContent,
        ...[
          "Environment",
          "Technology",
          "Service",
          "Locations",
          "Deployment",
        ].map(
          (key) => key + ": " + (data.getAll(key).join(", ") || "To discuss"),
        ),
      ];
      link.href =
        link.href.split("?")[0] +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(details.join("\r\n"));
      $("#matches").hidden = false;
      $("#matches").focus();
    };
  }
  for (const clock of all("[data-zone]")) {
    const localTime = new Intl.DateTimeFormat("en-AU", {
      timeZone: clock.dataset.zone,
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
    });
    const update = () => (clock.textContent = localTime.format(new Date()));
    update();
    clock.parentElement.hidden = false;
    setInterval(update, 10000);
  }
})();
