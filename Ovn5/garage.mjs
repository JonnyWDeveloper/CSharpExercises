export const TYPES = ["Airplane", "Boat", "Bus", "Car", "Motorcycle"];
export const DETAIL_LABELS = { Airplane: "Number of engines", Boat: "Length", Bus: "Seats", Car: "Brand", Motorcycle: "Cylinder volume" };
export const COLORS = ["Black", "Blue", "DarkBlue", "Gray", "Green", "Red", "Yellow", "White"];
export const FUELS = ["Biogas", "Diesel", "Ethanol", "Electricity", "HVO100", "Petrol"];
const MAX_INT = 2147483647;

export function newGarage(capacity = 20) {
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > MAX_INT) throw new Error("Enter a valid capacity of at least 1.");
  return { capacity, vehicles: [] };
}

export function validateVehicle(vehicle) {
  if (!TYPES.includes(vehicle.type)) throw new Error("Choose a valid vehicle type.");
  const registration = String(vehicle.registration ?? "").trim().toUpperCase();
  if (!/^[\p{L}\p{N}]{6}$/u.test(registration)) throw new Error("Registration must contain exactly six letters or numbers.");
  if (!COLORS.includes(vehicle.color)) throw new Error("Choose a valid color.");
  const wheels = Number(vehicle.wheels);
  if (vehicle.wheels === "" || !Number.isInteger(wheels) || wheels < 0 || wheels > MAX_INT) throw new Error("Enter a valid number of wheels.");
  let detail = String(vehicle.detail ?? "").trim();
  if (vehicle.type === "Car") {
    if (!detail) throw new Error("Enter a car brand.");
    if (!FUELS.includes(vehicle.fuel)) throw new Error("Choose a valid fuel.");
  } else {
    if (!/^\d+$/.test(detail) || Number(detail) > MAX_INT) throw new Error(`Enter a valid ${DETAIL_LABELS[vehicle.type].toLowerCase()}.`);
    detail = Number(detail);
  }
  return { type: vehicle.type, registration, color: vehicle.color, wheels, detail, ...(vehicle.type === "Car" ? { fuel: vehicle.fuel } : {}) };
}

export function park(garage, vehicle) {
  const validated = validateVehicle(vehicle);
  if (garage.vehicles.length >= garage.capacity) throw new Error("The garage is full.");
  if (garage.vehicles.some(v => v.registration === validated.registration)) throw new Error("That registration is already parked.");
  return { ...garage, vehicles: [...garage.vehicles, validated] };
}

export function remove(garage, registration) {
  if (!garage.vehicles.some(v => v.registration === registration)) throw new Error("Vehicle not found.");
  return { ...garage, vehicles: garage.vehicles.filter(v => v.registration !== registration) };
}

export function search(vehicles, type, query) {
  const term = query.trim().toLocaleLowerCase();
  return vehicles.filter(v => (!type || v.type === type) &&
    [v.type, v.registration, v.color, v.wheels, v.detail, v.fuel ?? ""].some(value => String(value).toLocaleLowerCase().includes(term)));
}

export function sampleGarage(garage) {
  const samples = [
    ["Airplane", "ABC123", "DarkBlue", 6, 4], ["Airplane", "DEF123", "Red", 4, 8], ["Airplane", "GHI123", "Black", 4, 8],
    ["Boat", "KLM123", "DarkBlue", 0, 80], ["Boat", "NOP123", "DarkBlue", 0, 55], ["Boat", "QRS123", "Blue", 0, 100],
    ["Bus", "TUV123", "Green", 12, 50], ["Bus", "WXY123", "Green", 8, 100], ["Bus", "JKL123", "Blue", 4, 10],
    ["Car", "MNO123", "DarkBlue", 4, "Tesla", "Electricity"], ["Car", "PQR123", "Red", 8, "Volvo", "Electricity"], ["Car", "STU123", "Black", 4, "Subaru", "Electricity"],
    ["Motorcycle", "VWX123", "Black", 4, 900], ["Motorcycle", "YZÅ123", "Black", 4, 900], ["Motorcycle", "ÅÄÖ123", "Black", 6, 900]
  ];
  if (garage.capacity < samples.length) throw new Error("The sample inventory needs at least 15 spaces. Create a larger garage first.");
  return { ...garage, vehicles: samples.map(([type, registration, color, wheels, detail, fuel]) => validateVehicle({ type, registration, color, wheels, detail, fuel })) };
}

export function readGarage(raw) {
  const data = JSON.parse(raw);
  const garage = newGarage(data.capacity);
  if (!Array.isArray(data.vehicles)) throw new Error("Invalid saved inventory.");
  return data.vehicles.reduce(park, garage);
}
