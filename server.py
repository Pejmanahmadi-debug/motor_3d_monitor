from fastapi import FastAPI


app = FastAPI()

motors = {
    "motor_1": 56,
    "motor_2": 12,
    "motor_3": 23,
    "motor_4": 6
}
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

    for motor, current in motors.items():

        status = check_motor(current)

        result[motor] = {
            "current": current,
            "status": status
        }

    return result