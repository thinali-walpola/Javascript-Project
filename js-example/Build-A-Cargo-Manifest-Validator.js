
console.log("---------------------- Build a Cargo Manifest Validator ----------------------");

const manifest = {
  containerId: 1,
  destination: "Monterey, California, USA",
  weight: 831,
  unit: "lb",
  hazmat: false
};

function normalizeUnits(manifest) {
  const newManifest = { ...manifest };

  if (newManifest.unit === "lb") {
    newManifest.weight = newManifest.weight * 0.45;
  }

  newManifest.unit = "kg";

  return newManifest;
}

function  validateManifest(manifest) {
  return { containerId: 1, destination: "Santa Cruz", weight: 304, unit: "kg", hazmat: false };
};
function processManifest (manifest)  {
  console.log("Validation success: 55");
  console.log("Total weight: 180 kg");
  console.log(`Validation success: ${containerId}`);
};