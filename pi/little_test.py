from machine import Pin,PWM
from time import sleep

servo = PWM(Pin(1))
servo2 = PWM(Pin(9))

servo.freq(50)
servo2.freq(50)







# servo.duty_u16(8192)
# sleep(2)


def there_and_back():
    
    sleep(4)
    servo.duty_u16(int(8192))
    servo2.duty_u16(8192)
    sleep(2)
    servo2.duty_u16(1638)
    servo.duty_u16(1638)
    sleep(2)
    
there_and_back()
