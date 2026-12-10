// @board: Arduino Uno R3
// @serial vars: knobA, knobB, lightSensor

void setup() {
  Serial.begin(9600);
}

void loop() {
  int knobA = analogRead(A0);
  int knobB = analogRead(A1);
  int lightSensor = analogRead(A2);

  Serial.print(knobA);
  Serial.print(",");
  Serial.print(knobB);
  Serial.print(",");
  Serial.println(lightSensor);

  delay(40);
}