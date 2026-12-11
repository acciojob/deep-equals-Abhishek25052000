
function deepEquals(value1, value2) {

    // Step 1: Check strict equality
    if (value1 === value2) {
        return true;
    }

    // Step 2: Handle NaN
    if (Number.isNaN(value1) && Number.isNaN(value2)) {
        return true;
    }

    // Step 3: Check different types
    if (typeof value1 !== typeof value2) {
        return false;
    }

    // Step 4: Handle null correctly
    if (value1 === null && value2 === null) {
        return true;
    }

    if (value1 === null || value2 === null) {
        return false;
    }

    // Step 5: Compare arrays
    if (Array.isArray(value1) && Array.isArray(value2)) {

        if (value1.length !== value2.length) {
            return false;
        }

        for (let i = 0; i < value1.length; i++) {
            if (!deepEquals(value1[i], value2[i])) {
                return false;
            }
        }

        return true;
    }

    // Step 6: Array and non-array mismatch
    if (Array.isArray(value1) || Array.isArray(value2)) {
        return false;
    }

    // Step 7: Compare objects
    if (typeof value1 === "object" && typeof value2 === "object") {

        const keys1 = Object.keys(value1);
        const keys2 = Object.keys(value2);

        if (keys1.length !== keys2.length) {
            return false;
        }

        for (let key of keys1) {

            if (!Object.hasOwn(value2, key)) {
                return false;
            }

            if (!deepEquals(value1[key], value2[key])) {
                return false;
            }
        }

        return true;
    }

    // Step 8: Return false
    return false;
}
