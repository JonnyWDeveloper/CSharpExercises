import { TYPES, DETAIL_LABELS, newGarage, park, remove, search, sampleGarage, readGarage } from "./garage.mjs";

const $ = selector => document.querySelector(selector);
const storageKey = "wacky-garage-v1";
let garage = newGarage();
let storageAvailable = true;

function message(text, isError = false) {
  const element = $("#message");
  element.textContent = text;
  element.classList.toggle("error", isError);
}

try {
  const saved = localStorage.getItem(storageKey);
  if (saved !== null) garage = readGarage(saved);
} catch (error) {
  storageAvailable = false;
  message(`Could not load saved garage: ${error.message}. Changes will not be saved; check browser storage.`, true);
}

function update(next, notice) {
  if (!storageAvailable) {
    message("Changes cannot be saved. Check browser storage and reload the page.", true);
    return false;
  }
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch (error) {
    message(`Could not save your garage: ${error.message}`, true);
    return false;
  }
  garage = next;
  render();
  message(notice);
  return true;
}

function run(action) {
  try { action(); } catch (error) { message(error.message, true); }
}

function vehicleIcon(type, className) {
  const wrapper = document.createElement("span");
  wrapper.className = className;
  wrapper.setAttribute("aria-hidden", "true");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", `#icon-${type.toLowerCase()}`);
  svg.append(use);
  wrapper.append(svg);
  return wrapper;
}

function render() {
  const count = garage.vehicles.length;
  $("#parked-count").textContent = count;
  $("#capacity-count").textContent = garage.capacity;
  $("#spaces-left").textContent = `${garage.capacity - count} spaces available`;
  $("#capacity-progress").style.width = `${count / garage.capacity * 100}%`;
  const stats = $("#stats");
  stats.replaceChildren();
  for (const type of TYPES) {
    const item = document.createElement("div");
    item.className = "stat";
    const icon = vehicleIcon(type, "stat-icon");
    const label = document.createElement("span");
    label.className = "stat-label";
    label.textContent = type === "Bus" ? "BUSES" : `${type.toUpperCase()}S`;
    const total = document.createElement("strong");
    total.textContent = garage.vehicles.filter(v => v.type === type).length;
    item.append(icon, label, total);
    stats.append(item);
  }
  const results = search(garage.vehicles, $("#type-filter").value, $("#search").value);
  $("#result-count").textContent = results.length;
  const list = $("#vehicle-list");
  list.replaceChildren();
  if (!results.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = count ? "No vehicles match your search." : "Your garage is empty. Park a vehicle or load the sample inventory to get started.";
    list.append(empty);
    return;
  }
  for (const vehicle of results) {
    const row = document.createElement("article");
    row.className = "vehicle";
    const icon = vehicleIcon(vehicle.type, "vehicle-icon");
    const details = document.createElement("div");
    details.className = "vehicle-details";
    const name = document.createElement("strong");
    name.textContent = vehicle.registration;
    const description = document.createElement("span");
    description.textContent = `${vehicle.type} · ${vehicle.color} · ${vehicle.wheels} wheels · ${DETAIL_LABELS[vehicle.type]}: ${vehicle.detail}${vehicle.fuel ? ` · ${vehicle.fuel}` : ""}`;
    details.append(name, description);
    const button = document.createElement("button");
    button.className = "remove-button";
    button.type = "button";
    button.textContent = "Remove";
    button.setAttribute("aria-label", `Remove ${vehicle.registration}`);
    button.addEventListener("click", () => run(() => update(remove(garage, vehicle.registration), `${vehicle.registration} left the garage.`)));
    row.append(icon, details, button);
    list.append(row);
  }
}

function updateDetail() {
  const type = $("#vehicle-type").value;
  const input = $("#vehicle-detail");
  $("#detail-label").firstChild.textContent = DETAIL_LABELS[type];
  input.value = "";
  input.type = type === "Car" ? "text" : "number";
  input.placeholder = type === "Car" ? "e.g. Volvo" : "0";
  if (type !== "Car") { input.min = "0"; input.max = "2147483647"; input.step = "1"; }
  $("#fuel-label").hidden = type !== "Car";
}

$("#vehicle-type").addEventListener("change", updateDetail);
$("#vehicle-form").addEventListener("submit", event => {
  event.preventDefault();
  run(() => {
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (update(park(garage, data), `${data.registration.toUpperCase()} parked successfully.`)) {
      form.reset();
      updateDetail();
    }
  });
});
$("#search").addEventListener("input", render);
$("#type-filter").addEventListener("change", render);
$("#seed-button").addEventListener("click", () => run(() => {
  const next = sampleGarage(garage);
  if (garage.vehicles.length && !confirm("Replace all parked vehicles with the sample inventory?")) return;
  update(next, "Sample vehicles loaded.");
}));
$("#configure-button").addEventListener("click", () => {
  $("#capacity-form").elements.capacity.value = garage.capacity;
  $("#capacity-dialog").showModal();
});
$("#cancel-capacity").addEventListener("click", () => $("#capacity-dialog").close());
$("#capacity-form").addEventListener("submit", event => {
  event.preventDefault();
  run(() => {
    const next = newGarage(Number(event.currentTarget.elements.capacity.value));
    if (garage.vehicles.length && !confirm("Creating a garage will remove all parked vehicles. Continue?")) return;
    if (update(next, "New garage created.")) $("#capacity-dialog").close();
  });
});
render();
