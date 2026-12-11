import * as THREE from 'three';

import { OrbitControls } from
'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x070b16);

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(8, 7, 12);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

document.getElementById('app').appendChild(
    renderer.domElement
);

// Camera controls
const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;

// Lights
const light = new THREE.DirectionalLight(
    0xffffff,
    3
);

light.position.set(5, 10, 5);

scene.add(light);

scene.add(
    new THREE.AmbientLight(0xffffff, 1)
);

// Floor
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshStandardMaterial({
        color: 0x101827,
        metalness: 0.5,
        roughness: 0.7
    })
);

floor.rotation.x = -Math.PI / 2;

scene.add(floor);

// Grid
const grid = new THREE.GridHelper(
    30,
    30,
    0x00e5ff,
    0x23334d
);

scene.add(grid);
// Motor models

function createMotor(name, positionX) {

    const motor = new THREE.Group();

    // Motor body
    const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.8, 0.8, 2.2, 32),
        new THREE.MeshStandardMaterial({
            color: 0x00cc88,
            metalness: 0.7,
            roughness: 0.3
        })
    );

    body.rotation.z = Math.PI / 2;
    motor.add(body);

    // Motor shaft
    const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.8, 24),
        new THREE.MeshStandardMaterial({
            color: 0xaaaaaa,
            metalness: 0.9,
            roughness: 0.2
        })
    );

    shaft.rotation.z = Math.PI / 2;
    shaft.position.x = 1.4;
    motor.add(shaft);

    // Motor base
    const base = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 0.25, 1.4),
        new THREE.MeshStandardMaterial({
            color: 0x34445c,
            metalness: 0.6,
            roughness: 0.4
        })
    );

    base.position.y = -0.9;
    motor.add(base);

    motor.position.set(positionX, 1, 0);

    scene.add(motor);

    return motor;
}

// Create four motors

const motors = [];

motors.push(createMotor('Motor 1', -6));
motors.push(createMotor('Motor 2', -2));
motors.push(createMotor('Motor 3', 2));
motors.push(createMotor('Motor 4', 6));
// Change motor color

function setMotorColor(motor, color) {

    motor.children[0].material.color.set(color);

}

// Test motor colors

setMotorColor(motors[0], 0x00ff00);
setMotorColor(motors[1], 0xff0000);
setMotorColor(motors[2], 0x888888);
setMotorColor(motors[3], 0x00ff00);

// Connect to Python API

async function updateMotors() {

    try {

        const response = await fetch(
            'http://127.0.0.1:8000/motors'
        );

        const data = await response.json();

        const motorNames = [
            'motor_1',
            'motor_2',
            'motor_3',
            'motor_4'
        ];

        motorNames.forEach((name, index) => {

            const status = data[name].status;

            if (status === 'normal') {
                setMotorColor(motors[index], 0x00ff00);
            }

            else if (status === 'overload') {
                setMotorColor(motors[index], 0xff0000);
            }

            else {
                setMotorColor(motors[index], 0x888888);
            }

            console.log(
                name,
                data[name].current,
                status
            );

        });

    }

    catch (error) {
        console.log('Python connection error:', error);
    }

}

updateMotors();

setInterval(updateMotors, 2000);

// Motor information

function showMotorInfo(name, current, status) {

    console.log(
        name,
        current + ' A',
        status
    );

}

showMotorInfo('Motor 1', 8.5, 'Normal');
showMotorInfo('Motor 2', 12.5, 'Overload');
showMotorInfo('Motor 3', 0, 'Stopped');
showMotorInfo('Motor 4', 6.3, 'Normal');
// Animation
function animate() {

    requestAnimationFrame(animate);

    controls.update();

    renderer.render(scene, camera);
}

animate();

// Responsive
window.addEventListener('resize', () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

});