from machine import Pin, PWM
from time import sleep
import sys
import uselect

# Initialize servo on Pin 1
servo = PWM(Pin(1))
servo.freq(50)

def there_and_back():
    """Move servo back and forth (180 degree movement)"""
    print("  -> Moving to position 1...")
    sleep(4)
    servo.duty_u16(int(8192))
    print("  -> At position 1, waiting 2s...")
    sleep(2)
    servo.duty_u16(1638)
    print("  -> Moving to position 2, waiting 2s...")
    sleep(2)
    print("  -> Pump cycle complete")

def execute_mode(num_pumps=10):
    """Execute the movement sequence: wait 5 seconds, then pump specified number of times"""
    # Wait 5 seconds before starting
    print("Waiting 5 seconds before starting...")
    sleep(5)
    
    # Execute pumps
    print(f"Starting {num_pumps} pumps...")
    
    for i in range(num_pumps):
        print(f"Pump {i+1}/{num_pumps} starting...")
        there_and_back()
        print(f"Pump {i+1}/{num_pumps} complete!")
    
    # Stop and return to neutral position
    servo.duty_u16(int(8192))
    print(f"All {num_pumps} pumps completed!")

# Main loop: listen for serial commands
print("Pico ready. Waiting for commands...")
print("Send 'RESISTIVE' or 'ASSISTIVE' to start")

# Buffer for incoming serial data
command_buffer = ""

while True:
    try:
        # Use uselect for non-blocking serial input
        poll = uselect.poll()
        poll.register(sys.stdin, uselect.POLLIN)
        
        # Check if data is available (non-blocking)
        if poll.poll(0):
            # Data available, read one character at a time
            char = sys.stdin.read(1)
            if char:
                if char == '\n' or char == '\r':
                    # End of line - process command
                    if command_buffer:
                        command = command_buffer.strip().upper()
                        command_buffer = ""  # Clear buffer
                        
                        print(f">>> DEBUG: Got complete command: '{command}'")
                        
                        if command == "RESISTIVE" or command == "ASSISTIVE":
                            print(f">>> MATCH! Received command: {command}")
                            print(">>> About to call execute_mode...")
                            print(">>> EXECUTING NOW - DO NOT CLOSE PORT!")
                            # Test with just 1 pump first to check if it's a power/mechanical issue
                            try:
                                execute_mode(1)  # 1 pump for testing
                                print(">>> COMPLETE - All done!")
                            except Exception as exec_error:
                                print(f">>> ERROR in execute_mode: {exec_error}")
                                try:
                                    sys.print_exception(exec_error)
                                except:
                                    pass
                            print(">>> Ready for next command")
                        elif command:  # Only print if command is not empty
                            print(f">>> Unknown command: '{command}'")
                else:
                    # Add character to buffer
                    command_buffer += char
        else:
            # No data available, small delay
            sleep(0.01)
            
    except KeyboardInterrupt:
        print("Stopped by user")
        break
    except EOFError as e:
        # Handle end of input gracefully (port closed)
        print(f">>> EOFError: Port closed, but continuing to wait...")
        sleep(0.1)
    except Exception as e:
        print(f">>> ERROR: {type(e).__name__}: {e}")
        try:
            sys.print_exception(e)
        except:
            pass
        sleep(0.1)  # Small delay to prevent tight loop
