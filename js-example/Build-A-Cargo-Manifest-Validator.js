
console.log("---------------------- Build a Cargo Manifest Validator ----------------------");

const manifest = {
  containerId: 1,
  destination: "Monterey, California, USA",
  weight: 831,
  unit: "lb",
  hazmat: false
};

function normalizeUnits(manifest)  {
    return { containerId: 68, destination: "Salinas", weight: 45.45, unit: "kg", hazmat: true };
    manifest.weight = weight * 0.45;
    manifest.unit = "kg";
    return manifest;
};
function  validateManifest(manifest) {
  return { containerId: 1, destination: "Santa Cruz", weight: 304, unit: "kg", hazmat: false };
};
function processManifest (manifest)  {
  console.log("Validation success: 55");
  console.log("Total weight: 180 kg");
  console.log(`Validation success: ${containerId}`);
};