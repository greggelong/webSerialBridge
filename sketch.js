let bridge;
let simEnabled = true;

function setup() {
  createCanvas(windowWidth, windowHeight);

  bridge = new SerialBridge({
    board: "ESP32",
    baudRate: 115200,
    names: ["sensor0", "sensor1", "sensor2"],
    smoothing: 0.14,
  });

  window.initSerialUI(bridge, {
    toggleSim: () => {
      simEnabled = !simEnabled;
      return simEnabled;
    },
  });
}

function draw() {
  background(255);

  // Run a gentle demo wave when disconnected and Demo Sim is ON
  if (!bridge.isConnected && simEnabled) {
    const t = millis() * 0.001;
    const d0 = 512 + sin(t * 1.1) * 420;
    const d1 = 512 + cos(t * 0.8) * 450;
    const d2 = 512 + sin(t * 1.7 + 0.7) * 460;
    bridge.setSimulatedValues([Math.round(d0), Math.round(d1), Math.round(d2)]);
  } else {
    bridge.updateSmoothing();
  }

  // Grab the first three configured variable names
  const name0 = bridge.names[0];
  const name1 = bridge.names[1];
  const name2 = bridge.names[2];

  const val0 =
    name0 && typeof bridge.smooth[name0] === "number"
      ? bridge.smooth[name0]
      : 0;
  const val1 =
    name1 && typeof bridge.smooth[name1] === "number"
      ? bridge.smooth[name1]
      : 0;
  const val2 =
    name2 && typeof bridge.smooth[name2] === "number"
      ? bridge.smooth[name2]
      : 0;

  // Normalize values (assuming 0–1023 range; adjust max if your sensor uses another scale)
  const n0 = constrain(map(val0, 0, 1023, 0, 1), 0, 1);
  const n1 = constrain(map(val1, 0, 1023, 0, 1), 0, 1);
  const n2 = constrain(map(val2, 0, 1023, 0, 1), 0, 1);

  const thirdW = width / 3;
  const midY = height * 0.56;

  // 1. VARIABLE 0 -> Growing Circle
  const circleDiameter = map(n0, 0, 1, 24, min(thirdW, height) * 0.55);
  push();
  translate(thirdW * 0.5, midY);
  fill(224, 148, 62, 70);
  stroke(224, 148, 62);
  strokeWeight(2);
  circle(0, 0, circleDiameter);
  pop();

  // 2. VARIABLE 1 -> Rotating & Scaling Square
  const squareSize = map(n1, 0, 1, 26, min(thirdW, height) * 0.42);
  const angle = map(n1, 0, 1, 0, TWO_PI);
  push();
  translate(thirdW * 1.5, midY);
  rotate(angle);
  rectMode(CENTER);
  fill(125, 178, 168, 70);
  stroke(125, 178, 168);
  strokeWeight(2);
  square(0, 0, squareSize);
  pop();

  // 3. VARIABLE 2 -> Wave Height on a Line
  const waveAmp = map(n2, 0, 1, 4, height * 0.22);
  const waveSpan = thirdW * 0.72;
  push();
  translate(thirdW * 2.5 - waveSpan * 0.5, midY);
  noFill();
  stroke(235, 206, 142);
  strokeWeight(2.5);
  beginShape();
  for (let x = 0; x <= waveSpan; x += 8) {
    const phase = (x / waveSpan) * TWO_PI * 2 + frameCount * 0.06;
    const y = sin(phase) * waveAmp;
    vertex(x, y);
  }
  endShape();
  pop();

  // Labels under each zone
  drawZoneLabels(thirdW, midY, name0, val0, name1, val1, name2, val2);
}

function drawZoneLabels(thirdW, midY, name0, val0, name1, val1, name2, val2) {
  const labelY = min(height - 36, midY + height * 0.32);
  noStroke();
  fill(235, 226, 208);
  textFont("monospace");
  textSize(12);
  textAlign(CENTER, TOP);

  text(`${name0 || "var0"}: ${val0.toFixed(0)} (Circle)`, thirdW * 0.5, labelY);
  text(`${name1 || "var1"}: ${val1.toFixed(0)} (Square)`, thirdW * 1.5, labelY);
  text(`${name2 || "var2"}: ${val2.toFixed(0)} (Wave)`, thirdW * 2.5, labelY);
  textAlign(LEFT, BASELINE);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
