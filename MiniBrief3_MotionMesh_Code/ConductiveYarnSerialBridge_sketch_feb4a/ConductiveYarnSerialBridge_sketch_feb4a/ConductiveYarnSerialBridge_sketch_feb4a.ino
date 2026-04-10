//Stretching Conductive Yarn creating established values, when yarn is relaxed and when it is fully pulled 
const int stretchPin = A0;
int minStretch = 400;   // relaxed value 320
int maxStretch = 800;   // stretched value 680

const int BAUD_RATE = 9600;
const int DELAY_MS = 50;  // Send data every 50ms (20 times per second)

void setup() {
   Serial.begin(BAUD_RATE);

  // Wait for serial port to connect 
  while (!Serial) {
}

Serial.println("Serial Bridge - Basic Sensor");
  Serial.println("Ready to send data!");

}

void loop() {
  //Read stretch Pin A0
  int data = analogRead(stretchPin);

  int stretchPercent = map(data, minStretch, maxStretch, 0, 100); //mapping data values to max and min stretch
  stretchPercent = constrain(stretchPercent, 0, 100); //makes the values smoother to read 
  stretchPercent = 100 - stretchPercent; //so it reads 0% when relaxed and 100% when taught 

  Serial.print("Data: ");
  Serial.print(data);
  Serial.print(" | Stretch (%): ");
  Serial.println(stretchPercent);

   // Send the value to serial (Serial Bridge will capture this)
  

 
  delay(DELAY_MS);

}
