from fastapi import FastAPI


app = FastAPI()

motors = {
    "motor_1": {
    "current": 5,
    "temperature": 50,
    "running": True,
    "rpm": 1430,
 },
 "motor_2": {
    "current": 80,
    "temperature": 40,
    "running": True,
    "rpm": 1450,
 },
 
    "motor_3": {
    "current": 9,
    "temperature": 640,
    "running": True,
    "rpm": 1450,
 },
 "motor_4": {
    "current": 8.5,
    "temperature": 90,
    "running": True,
    "rpm": 1450,
 }
}
for motor, data in motors.items():
    temperature = data["temperature"]
    print(motor, temperature)

    if temperature < 70:
        print("normal")
    elif temperature >= 70 and temperature <= 90:
        print("warning")
    elif temperature > 90:
        print("overheat")
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def check_motor(current):

    if current == 0:
        return "stopped"

    elif current > 10:
        return "overload"

    else:
        return "normal"


@app.get("/motors")
def get_motors():

    result = {}

    for motor, data in motors.items():

        current = data["current"]
        temperature = data["temperature"]
        running = data["running"]
        rpm=data['rpm']

        status = check_motor(current)

        if temperature < 70:
            temp_status = "normal"
        elif temperature <= 90:
            temp_status = "warning"
        else:
            temp_status = "overheat"

        result[motor] = {
            "current": current,
            "temperature": temperature,
            "running": running,
            "status": status,
            "temp_status": temp_status,
             'rpm':rpm
        }

    return result