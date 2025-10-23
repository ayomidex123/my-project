/**
 * Main conversion function called by the button on each page.
 * @param {string} type - 'length', 'weight', or 'temperature'
 */
function convert(type) {
    const inputElement = document.getElementById(`${type}-input`);
    const fromUnitElement = document.getElementById(`${type}-from`);
    const toUnitElement = document.getElementById(`${type}-to`);
    const resultElement = document.getElementById(`${type}-result`);

    const value = parseFloat(inputElement.value);
    const fromUnit = fromUnitElement.value;
    const toUnit = toUnitElement.value;

    if (isNaN(value)) {
        resultElement.textContent = "Please enter a valid number.";
        return;
    }

    let resultValue;
    let resultUnitDisplay = toUnit;

    // --- Conversion Logic based on Type ---
    switch (type) {
        case 'length':
            resultValue = convertLength(value, fromUnit, toUnit);
            resultUnitDisplay = getLengthUnitDisplay(toUnit, resultValue);
            break;
        case 'weight':
            resultValue = convertWeight(value, fromUnit, toUnit);
            resultUnitDisplay = getWeightUnitDisplay(toUnit, resultValue);
            break;
        case 'temperature':
            resultValue = convertTemperature(value, fromUnit, toUnit);
            resultUnitDisplay = getTempUnitDisplay(toUnit, resultValue);
            break;
        default:
            resultValue = 0;
            break;
    }
    
    // Display the result, rounded to 4 decimal places
    resultElement.textContent = `${resultValue.toFixed(4)} ${resultUnitDisplay}`;
}

// --- LENGTH CONVERTER FUNCTIONS ---

// Base unit for length is METERS (m)
const lengthConversionFactors = {
    meters: 1,
    kilometers: 1000,      // 1 km = 1000 m
    miles: 1609.34,        // 1 mi = 1609.34 m
    feet: 0.3048           // 1 ft = 0.3048 m
};

function convertLength(value, fromUnit, toUnit) {
    // 1. Convert initial value to the base unit (meters)
    const valueInMeters = value * lengthConversionFactors[fromUnit];
    
    // 2. Convert meters to the target unit
    return valueInMeters / lengthConversionFactors[toUnit];
}

function getLengthUnitDisplay(unit) {
    const units = {
        meters: 'meters',
        kilometers: 'kilometers',
        miles: 'miles',
        feet: 'feet'
    };
    return units[unit] || unit;
}


// --- WEIGHT CONVERTER FUNCTIONS ---

// Base unit for weight is KILOGRAMS (kg)
const weightConversionFactors = {
    kilograms: 1,
    grams: 0.001,          // 1 g = 0.001 kg
    pounds: 0.453592,      // 1 lb = 0.453592 kg
    ounces: 0.0283495      // 1 oz = 0.0283495 kg
};

function convertWeight(value, fromUnit, toUnit) {
    // 1. Convert initial value to the base unit (kilograms)
    const valueInKilograms = value * weightConversionFactors[fromUnit];
    
    // 2. Convert kilograms to the target unit
    return valueInKilograms / weightConversionFactors[toUnit];
}

function getWeightUnitDisplay(unit) {
    const units = {
        kilograms: 'kilograms',
        grams: 'grams',
        pounds: 'pounds',
        ounces: 'ounces'
    };
    return units[unit] || unit;
}


// --- TEMPERATURE CONVERTER FUNCTIONS ---

/**
 * Note: Temperature requires a different conversion approach
 * It must be done in steps, typically converting to a base (Kelvin or Celsius) first.
 * Base unit for temperature is CELSIUS.
 */

function toCelsius(value, unit) {
    switch (unit) {
        case 'celsius': return value;
        case 'fahrenheit': return (value - 32) * (5 / 9);
        case 'kelvin': return value - 273.15;
        default: return 0;
    }
}

function fromCelsius(valueInC, toUnit) {
    switch (toUnit) {
        case 'celsius': return valueInC;
        case 'fahrenheit': return (valueInC * (9 / 5)) + 32;
        case 'kelvin': return valueInC + 273.15;
        default: return 0;
    }
}

function convertTemperature(value, fromUnit, toUnit) {
    // 1. Convert initial value to the base unit (Celsius)
    const valueInCelsius = toCelsius(value, fromUnit);
    
    // 2. Convert Celsius to the target unit
    return fromCelsius(valueInCelsius, toUnit);
}

function getTempUnitDisplay(unit) {
    const units = {
        celsius: 'Celsius',
        fahrenheit: 'Fahrenheit',
        kelvin: 'Kelvin'
    };
    return units[unit] || unit;
}