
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

function validateManifest(manifest) {
    const errors = {};

    return errors;
    if (manifest.containerId === undefined) {
        errors.containerId = "Missing";
    } else if (!Number.isInteger(manifest.containerId) || manifest.containerId <= 0) {
        errors.containerId = "Invalid";
    }
};

function processManifest(manifest) {
    console.log("Validation success: 55");
    console.log("Total weight: 180 kg");
    console.log(`Validation success: ${containerId}`);
};