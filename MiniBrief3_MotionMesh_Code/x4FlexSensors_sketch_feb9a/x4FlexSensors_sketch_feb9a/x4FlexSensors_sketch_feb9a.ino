// Flex sensor pins
const int flexPin1 = A0; //Flex Sensor 1
const int flexPin2 = A1; //Flex Sensor 2
const int flexPin3 = A2; //Flex Sensor 3
const int flexPin4 = A3; //Flex Sensor 4 

const int BAUD_RATE = 9600;
const int DELAY_MS = 50;

// Adjust these per sensor 
const int FLEX_MIN = 200;
const int FLEX_MAX = 400;

void setup() {
  Serial.begin(BAUD_RATE);
  while (!Serial);   // wait for serial

  Serial.println("Serial Bridge - Flex Sensors");
  Serial.println("Ready to send data!");
}

void loop() {

  int rawFlex1 = analogRead(flexPin1);
  int rawFlex2 = analogRead(flexPin2);
  int rawFlex3 = analogRead(flexPin3);
  int rawFlex4 = analogRead(flexPin4);

  int flex1 = map(rawFlex1, FLEX_MIN, FLEX_MAX, 0, 100);
  int flex2 = map(rawFlex2, FLEX_MIN, FLEX_MAX, 0, 100);
  int flex3 = map(rawFlex3, FLEX_MIN, FLEX_MAX, 0, 100);
  int flex4 = map(rawFlex4, FLEX_MIN, FLEX_MAX, 0, 100);

  // Clamp values to 0–100
  flex1 = constrain(flex1, 0, 100);
  flex2 = constrain(flex2, 0, 100);
  flex3 = constrain(flex3, 0, 100);
  flex4 = constrain(flex4, 0, 100);

  //invert values
  flex1 = 100 - flex1;
  flex2 = 100 - flex2;
  flex3 = 100 - flex3;
  flex4 = 100 - flex4;

  // Print all values on one line 
  Serial.print("F1: "); Serial.print(flex1); Serial.print("% | ");
  Serial.print("F2: "); Serial.print(flex2); Serial.print("% | ");
  Serial.print("F3: "); Serial.print(flex3); Serial.print("% | ");
  Serial.print("F4: "); Serial.print(flex4); Serial.println("%");

  delay(DELAY_MS);
}

