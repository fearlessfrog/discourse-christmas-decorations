import { apiInitializer } from "discourse/lib/api";

const aircraft = [
  ["tomcat", "F-14 Tomcat"],
  ["spitfire", "Spitfire"],
  ["mirage", "Mirage 2000"],
  ["warthog", "A-10 Thunderbolt II"],
];
const storageKey = "mudspike.christmas.garland.v1." + new Date().getFullYear();
let broken = new Set();

function readDamage() {
  try {
    const ids = JSON.parse(sessionStorage.getItem(storageKey));
    if (Array.isArray(ids)) {
      broken = new Set(ids.filter((id) => typeof id === "string"));
    }
  } catch {
    // Keep playing in memory if tab storage is unavailable.
  }
}

function saveDamage() {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify([...broken]));
  } catch {
    // The in-memory state survives Discourse page navigation.
  }
}

function span(className) {
  const item = document.createElement("span");
  item.className = className;
  item.setAttribute("aria-hidden", "true");
  return item;
}

class FlightGarland extends HTMLElement {
  connectedCallback() {
    readDamage();
    this.setAttribute("role", "group");
    this.setAttribute("aria-label", "Smashable Christmas aircraft ornaments");
    this.replaceChildren();
    this.bays = [];
    this.status = document.createElement("span");
    this.status.className = "mf-status";
    this.status.setAttribute("role", "status");
    this.tag = document.createElement("button");
    this.tag.type = "button";
    this.tag.className = "mf-tag";
    this.tag.textContent = "FOD walk required";
    this.tag.title = "Rehang the aircraft";
    this.tag.setAttribute("aria-label", "FOD walk required. Rehang the aircraft.");
    this.tag.addEventListener("click", () => {
      broken.clear();
      saveDamage();
      for (const button of this.querySelectorAll(".mf-ornament")) {
        button.disabled = false;
        button.classList.remove("mf-just-hit");
        button.querySelectorAll(".mf-shard").forEach((shard) => shard.remove());
      }
      this.updateTag();
      this.querySelector(".mf-ornament").focus({ preventScroll: true });
      this.status.textContent = "Aircraft rehung.";
    });
    this.append(this.tag, this.status);
    this.fitOrnaments(this.clientWidth);
    this.observer = new ResizeObserver(([entry]) => this.fitOrnaments(entry.contentRect.width));
    this.observer.observe(this);
  }

  disconnectedCallback() {
    this.observer?.disconnect();
  }

  fitOrnaments(width) {
    const count = Math.max(0, Math.round(width / 60));
    while (this.bays.length < count) {
      const bay = this.makeBay(this.bays.length);
      this.insertBefore(bay, this.tag);
      this.bays.push(bay);
    }
    while (this.bays.length > count) {
      this.bays.pop().remove();
    }
    this.updateTag();
  }

  makeBay(index) {
    const [id, name] = aircraft[index % aircraft.length];
    // Original single-set sessions stored the first four positions by aircraft name.
    const slot = index < aircraft.length ? id : id + "-" + index;
    const bay = span("mf-bay");
    bay.removeAttribute("aria-hidden");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "mf-ornament";
    button.dataset.plane = id;
    button.title = "Smash the " + name + " (ornament " + (index + 1) + ")";
    button.setAttribute("aria-label", button.title);
    button.disabled = broken.has(slot);
    button.append(span("mf-cap"), span("mf-glass"));
    button.addEventListener("click", () => {
      if (button.disabled) {
        return;
      }
      broken.add(slot);
      saveDamage();
      button.disabled = true;
      button.classList.add("mf-just-hit");
      for (let i = 0; i < 6; i++) {
        button.append(span("mf-shard mf-s" + i));
      }
      this.status.textContent = name + " smashed.";
      this.updateTag();
      if (!this.tag.hidden) {
        this.tag.focus({ preventScroll: true });
      }
    });
    bay.append(span("mf-lamp"), button);
    return bay;
  }

  updateTag() {
    this.tag.hidden = !this.bays.length || Boolean(this.querySelector(".mf-ornament:enabled"));
  }
}

export default apiInitializer(() => {
  if (!customElements.get("mudspike-flight-garland")) {
    customElements.define("mudspike-flight-garland", FlightGarland);
  }
});
