# Universal Web Serial + p5.js Bridge

A zero-dependency browser bridge that connects **Arduino Uno R3**, **Arduino Uno R4**, and **ESP32** microcontrollers directly to **p5.js** creative coding sketches using the **Web Serial API**—no local Node.js server, Osc/Serial proxy app, or extra libraries required.

---

## Features

* **Board & Baud Rate Presets:** One-click presets for **ESP32** (`115200`), **Arduino Uno R3** (`9600`), and **Arduino Uno R4** (`115200`), plus custom baud rates.
* **Dynamic CSV-to-Variable Mapping:** Turns comma-separated serial lines (e.g., `512,840,120`) into named, exponentially smoothed JavaScript variables (`bridge.vars.<name>` and `bridge.smooth.<name>`).
* **`.ino` Sketch Uploader:** Upload an Arduino or ESP32 `.ino` file to automatically detect `Serial.begin(...)` baud rates, board hints, and `// @serial vars:` annotations.
* **JSON Preset Import & Export:** Save your board, baud rate, and variable names with **Save JSON** and reload them anytime with **Load JSON**.
* **Built-In Multi-Sensor Demo:** Includes an interactive p5.js particle and Web Audio generative synth demo with a **Demo Sim** mode so you can test visuals and sound even without hardware attached.

---

## Repository Structure

```text
├── index.html        # UI toolbar, .ino parser, and JSON config import/export
├── serialBridge.js   # Reusable Web Serial + CSV + smoothing class
├── sketch.js         # Multi-sensor p5.js & Web Audio generative demo
└── README.md         # Setup and deployment guide