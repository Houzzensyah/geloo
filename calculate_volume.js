// Volume Calculation Program
// This program calculates the volume of different objects based on the input letter and dimensions

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// PI constant
const PI = 3.14;

// Read input from stdin
let input = '';

rl.on('line', (line) => {
    input += line + ' ';
});

rl.on('close', () => {
    // Parse input
    const parts = input.trim().split(/\s+/);
    
    if (parts.length < 4) {
        console.log("unknown object");
        return;
    }
    
    const letter = parts[0];
    const num1 = parseFloat(parts[1]);
    const num2 = parseFloat(parts[2]);
    const num3 = parseFloat(parts[3]);
    
    let volume;
    
    if (letter === 'b') {
        // Block volume: length * width * height
        volume = num1 * num2 * num3;
        console.log(volume.toFixed(7));
    } else if (letter === 'c') {
        // Elliptical cylinder volume: (PI * height * diameter1 * diameter2) / 4
        volume = (PI * num1 * num2 * num3) / 4;
        console.log(volume.toFixed(7));
    } else if (letter === 'e') {
        // Ellipsoid volume: (PI * diameter1 * diameter2 * diameter3) / 6
        volume = (PI * num1 * num2 * num3) / 6;
        console.log(volume.toFixed(7));
    } else {
        console.log("unknown object");
    }
});
