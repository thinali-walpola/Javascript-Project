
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

    // Check containerId
    if (manifest.containerId === undefined) {
        errors.containerId = "Missing";
    } else if (
        !Number.isInteger(manifest.containerId) ||
        manifest.containerId <= 0
    ) {
        errors.containerId = "Invalid";
    }

    // Check destination
    if (manifest.destination === undefined) {
        errors.destination = "Missing";
    } else if (
        typeof manifest.destination !== "string" ||
        manifest.destination.trim() === ""
    ) {
        errors.destination = "Invalid";
    }

    // Check weight
    if (manifest.weight === undefined) {
        errors.weight = "Missing";
    } else if (
        typeof manifest.weight !== "number" ||
        Number.isNaN(manifest.weight) ||
        manifest.weight <= 0
    ) {
        errors.weight = "Invalid";
    }

    // Check unit
    if (manifest.unit === undefined) {
        errors.unit = "Missing";
    } else if (
        manifest.unit !== "kg" &&
        manifest.unit !== "lb"
    ) {
        errors.unit = "Invalid";
    }

    // Check hazmat
    if (manifest.hazmat === undefined) {
        errors.hazmat = "Missing";
    } else if (typeof manifest.hazmat !== "boolean") {
        errors.hazmat = "Invalid";
    }

    return errors;
};
console.log(validateManifest({
    containerId: 1,
    destination: "Santa Cruz",
    weight: 304,
    unit: "kg",
    hazmat: false
}));
console.log(validateManifest({}));


function processManifest(manifest) {
    const errors = validateManifest(manifest);
    Object.keys({}).length
    // 0

    Object.keys({ weight: "Invalid" }).length
    // 1
    if (Object.keys(errors).length === 0) {
        // Manifest is valid
    } else {
        // Manifest has errors
    }
    console.log(`Validation success: ${manifest.containerId}`);
};
const normalized = normalizeUnits(manifest);

console.log(`Total weight: ${normalized.weight} kg`);