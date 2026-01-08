#include <Servo.h>

Servo myservo1;
Servo myservo2;
Servo myservo3;
Servo myservo4;

const int dial1 = A0;
const int dial2 = A1;
int dialVal1 = 0;
int servoVal1 = 0;
int dialVal2 = 0;
int servoVal2 = 0;

void setup() {
myservo1. attach(9);
myservo2.attach(10);
myservo3.attach(11);
myservo4.attach(6);
Serial.begin(9600) ;
}


void loop() {

dialVal1 = analogRead(dial1);
Serial.print("Dial 1 val:");
Serial.println(dialVal1);

dialVal2 = analogRead(dial2);
Serial.print("Dial 2 val:");
Serial.println(dialVal2);

servoVal1 = map(dialVal1, 0, 1023, 8, 180);
myservo1.write(servoVal1) ;
myservo2.write(servoVal1) ;

Serial.print("servoVal1: ");
Serial.println(servoVal1);

if (servoVal1 >= 60 && servoVal1 <= 120) {
myservo1.write(90);
myservo2.write(90);
}
else {
myservo1.write(servoVal1);
myservo2.write(servoVal1);
delay(15);
}

servoVal2 = map(dialVal2, 0, 1023, 8, 180);
myservo3.write(servoVal2) ;
myservo4.write(servoVal2) ;

Serial.print("servoVal2: ");
Serial.println(servoVal2);

if (servoVal2 >= 60 && servoVal2 <= 120) {
myservo3.write(90);
myservo4.write(90);
}
else {
myservo3.write(servoVal2);
myservo4.write(servoVal2);
delay(15);
}
}
