# Volume Calculator

A program that calculates the volume of different geometric objects based on their dimensions.

## Supported Objects

- **Block (b)**: Rectangular block with three dimensions (length, width, height)
- **Elliptical Cylinder (c)**: Cylinder with elliptical cross-section (height, short diameter, long diameter)
- **Ellipsoid (e)**: Three-dimensional ellipse (three diameters)

## Usage

Run the program with Node.js and provide input via stdin:

```bash
echo "b 3 4 5" | node calculate_volume.js
```

### Input Format

```
<letter> <num1> <num2> <num3>
```

- `letter`: One of 'b', 'c', or 'e'
- `num1`, `num2`, `num3`: Three positive real numbers

### Output

- For recognized objects: The volume as a decimal number with 7 decimal places
- For unrecognized letters: "unknown object"

## Examples

```bash
# Block volume
$ echo "b 3 4 5" | node calculate_volume.js
60.0000000

# Elliptical cylinder volume
$ echo "c 3 4 5" | node calculate_volume.js
47.1000000

$ echo "c 12 13 14" | node calculate_volume.js
1714.4400000

# Ellipsoid volume
$ echo "e 6 6 6" | node calculate_volume.js
113.0400000

# Unknown object
$ echo "x 3 4 5" | node calculate_volume.js
unknown object
```

## Formulas

- **Block**: V = length × width × height
- **Elliptical Cylinder**: V = (π × height × diameter₁ × diameter₂) / 4
- **Ellipsoid**: V = (π × diameter₁ × diameter₂ × diameter₃) / 6

Note: π = 3.14 is used in calculations.
