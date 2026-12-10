// @board: uno r4
// @serial vars: tvoc, eco2, lux

void setup() {
  Serial.begin(9600);
}

void loop() {
  int tvoc = random(50, 900);
  int eco2 = random(400, 1000);
  int lux  = random(100, 950);

  Serial.print(tvoc);
  Serial.print(",");
  Serial.print(eco2);
  Serial.print(",");
  Serial.println(lux);

  delay(50);
 
}
