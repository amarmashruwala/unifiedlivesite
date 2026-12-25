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
      const params = new URLSearchParams();
      params.set("interest", primary.querySelector("a").textContent.trim());
      params.set(
        "Business challenge",
        find.elements.challenge.selectedOptions[0].textContent,
      );
      for (const key of [
        "Environment",
        "Technology",
        "Service",
        "Locations",
        "Deployment",
      ])
        params.set(key, data.getAll(key).join(", ") || "To discuss");
      $("#matches .btn").href =
        (location.protocol === "file:" ? "contact.html?" : "/contact?") +
        params;
      $("#matches").hidden = false;
      $("#matches").focus();
    };
  }
  const form = $("#enquiry");
  if (form) {
    const q = new URLSearchParams(location.search);
    if (q.get("interest")) form.elements.interest.value = q.get("interest");
    if (q.has("Business challenge")) {
      form.elements.project.value = (q.get("Service") || "").split(", ")[0];
      if (!form.elements.project.value)
        form.elements.project.value = "Help me decide";
      form.elements.locations.value = q.get("Locations");
      form.elements.message.value = [
        "Business challenge",
        "Environment",
        "Technology",
        "Service",
        "Deployment",
      ]
        .map((k) => k + " — " + q.get(k))
        .join("\n");
    }
    const btn = form.querySelector("button"),
      msg = form.querySelector("[role=status]");
    if (location.protocol === "file:")
      msg.textContent = "Offline preview. Delivery disabled.";
    else
      fetch("/api/enquiry", { cache: "no-store" })
        .then((r) => r.json())
        .then(({ enabled }) => {
          btn.disabled = false;
          btn.firstChild.textContent = enabled
            ? "Send enquiry "
            : "Check enquiry ";
          msg.textContent = enabled
            ? ""
            : "Preview mode. You can check the form without sending your details.";
          form.dataset.live = String(enabled);
        })
        .catch(
          () =>
            (msg.textContent = "Delivery unavailable. Please try again later."),
        );
    const controls = Array.from(form.elements).filter(
      (x) => x.name && x.name !== "website",
    );
    const check = (field, message) => {
      let error = document.getElementById(field.name + "Error");
      if (!error) {
        error = document.createElement("span");
        error.className = "fieldError";
        error.id = field.name + "Error";
        field.closest("label").append(error);
        field.setAttribute("aria-describedby", error.id);
      }
      error.textContent =
        message ||
        field.validationMessage ||
        (field.required && !field.value.trim() ? "Please enter a value." : "");
      field.setAttribute("aria-invalid", String(!!error.textContent));
      return !error.textContent;
    };
    controls.forEach((el) => (el.oninput = () => check(el)));
    form.noValidate = true;
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (btn.disabled) return;
      const invalid = controls.filter((el) => !check(el));
      if (invalid.length) {
        invalid[0].focus();
        msg.textContent = "Check the highlighted fields.";
        return;
      }
      if (form.dataset.live !== "true") {
        msg.textContent = "Form checked. Preview only. No details were sent.";
        return;
      }
      btn.disabled = true;
      msg.textContent = "Sending…";
      try {
        const response = await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });
        const reply = await response.json();
        msg.textContent = reply.message;
        if (reply.errors) {
          const invalid = controls.filter(
            (el) => !check(el, reply.errors[el.name]?.[0]),
          );
          invalid[0]?.focus();
        }
        if (response.ok) {
          form.reset();
          return;
        }
      } catch {
        msg.textContent =
          "Delivery could not be confirmed. Check your connection.";
      }
      btn.disabled = false;
    };
  }
})();
