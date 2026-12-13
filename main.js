
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';


// ======================================
// 1. SCENE
// ======================================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111827);


// ======================================
// 2. CAMERA
// ======================================

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0, 5, 19);
camera.lookAt(0, 0, 0);


// ======================================
// 3. RENDERER
// ======================================

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.domElement.style.position = "fixed";
renderer.domElement.style.top = "0";
renderer.domElement.style.left = "0";
renderer.domElement.style.zIndex = "1";

document.body.appendChild(renderer.domElement);


// ======================================
// 4. MOUSE CONTROLS
// ======================================

const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

controls.enableZoom = true;
controls.zoomSpeed = 1.2;

controls.enableRotate = true;
controls.rotateSpeed = 0.8;

controls.enablePan = true;

controls.minDistance = 4;
controls.maxDistance = 35;

controls.maxPolarAngle = Math.PI / 2;


// ======================================
// 5. LIGHTING
// ======================================

const light = new THREE.DirectionalLight(0xffffff, 3);
light.position.set(5, 8, 10);
scene.add(light);

scene.add(new THREE.AmbientLight(0xffffff, 1));


// ======================================
// 6. MOTOR DEFINITIONS
// ======================================

const motorNames = [
    "motor_1",
    "motor_2",
    "motor_3",
    "motor_4"
];

const motorObjects = {};


// ======================================
// 7. CREATE MOTOR
// ======================================

function createDetailedMotor() {

    const group = new THREE.Group();


    // Main motor body

    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0x2563a6,
        metalness: 0.8,
        roughness: 0.3
    });

    const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.68, 1.7, 48),
        bodyMaterial
    );

    body.rotation.z = Math.PI / 2;
    group.add(body);


    // Cooling fins

    const finMaterial = new THREE.MeshStandardMaterial({
        color: 0x64748b,
        metalness: 0.85,
        roughness: 0.35
    });

    for (let i = 0; i < 13; i++) {

        const fin = new THREE.Mesh(
            new THREE.CylinderGeometry(0.75, 0.75, 0.055, 48),
            finMaterial
        );

        fin.rotation.z = Math.PI / 2;
        fin.position.x = -0.72 + i * 0.12;

        group.add(fin);
    }


    // Front and rear covers

    const capMaterial = new THREE.MeshStandardMaterial({
        color: 0x334155,
        metalness: 0.9,
        roughness: 0.25
    });

    for (const x of [-0.9, 0.9]) {

        const cap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.69, 0.69, 0.16, 48),
            capMaterial
        );

        cap.rotation.z = Math.PI / 2;
        cap.position.x = x;

        group.add(cap);
    }


    // Motor shaft

    const shaftMaterial = new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        metalness: 1,
        roughness: 0.15
    });

    const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.7, 32),
        shaftMaterial
    );

    shaft.rotation.z = Math.PI / 2;
    shaft.position.x = -1.3;

    group.add(shaft);


    // Terminal box

    const terminalMaterial = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.7,
        roughness: 0.4
    });

    const terminalBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, 0.38, 0.65),
        terminalMaterial
    );

    terminalBox.position.y = 0.83;
    group.add(terminalBox);


    // Terminal cover

    const terminalCover = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.08, 0.7),
        capMaterial
    );

    terminalCover.position.y = 1.06;
    group.add(terminalCover);


    // Motor feet

    const footMaterial = new THREE.MeshStandardMaterial({
        color: 0x475569,
        metalness: 0.8,
        roughness: 0.4
    });

    for (const x of [-0.55, 0.55]) {

        const foot = new THREE.Mesh(
            new THREE.BoxGeometry(0.55, 0.16, 0.7),
            footMaterial
        );

        foot.position.set(x, -0.72, 0);
        group.add(foot);
    }


    // ==================================
    // THREE BLADE PROPELLER
    // ==================================

    const rotor = new THREE.Group();

    // Propeller hub

    const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.17, 0.2, 32),
        new THREE.MeshStandardMaterial({
            color: 0xe2e8f0,
            metalness: 1,
            roughness: 0.2
        })
    );

    hub.rotation.x = Math.PI / 2;
    rotor.add(hub);


    // Three blades

    const bladeMaterial = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        metalness: 0.65,
        roughness: 0.3
    });

    for (let i = 0; i < 3; i++) {

        const blade = new THREE.Mesh(
            new THREE.BoxGeometry(0.18, 0.68, 0.09),
            bladeMaterial
        );

        blade.position.y = 0.38;

        blade.rotation.z = i * (Math.PI * 2 / 3);

        rotor.add(blade);
    }


    // Position propeller in front of motor

    rotor.position.set(0, 0, 0.82);

    group.add(rotor);


    // Save important parts

    group.userData.body = body;
    group.userData.shaft = shaft;
    group.userData.rotor = rotor;

    return group;
}


// ======================================
// 8. CREATE FOUR SEPARATE MOTORS
// ======================================

motorNames.forEach((name, index) => {

    const motor = createDetailedMotor();

    // More distance between motors

    motor.position.x = (index - 1.5) * 4.2;

    scene.add(motor);

    motorObjects[name] = {
        group: motor,
        body: motor.userData.body,
        shaft: motor.userData.shaft,
        rotor: motor.userData.rotor,
        running: true
    };

});


// ======================================
// 9. INDUSTRIAL FLOOR
// ======================================

const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({
        color: 0x111827,
        roughness: 0.8,
        metalness: 0.3
    })
);

floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.82;

scene.add(floor);


// Floor grid

const grid = new THREE.GridHelper(
    200,
    80,
    0x2563a6,
    0x263449
);

grid.position.y = -0.81;
scene.add(grid);



// ======================================
// 10. INDUSTRIAL CONTROL PANEL
// ======================================

// Panel body
const panelGeometry = new THREE.BoxGeometry(3, 2.5, 0.5);

const panelMaterial = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.7,
    roughness: 0.3
});

const controlPanel = new THREE.Mesh(
    panelGeometry,
    panelMaterial
);

controlPanel.position.set(9, 1.25, 0);
scene.add(controlPanel);


// ======================================
// 11. MONITOR SCREEN
// ======================================

// Create screen canvas
const screenCanvas = document.createElement("canvas");
screenCanvas.width = 1024;
screenCanvas.height = 600;

const screenContext = screenCanvas.getContext("2d");

// Create screen texture
const screenTexture = new THREE.CanvasTexture(screenCanvas);

const screenMaterial = new THREE.MeshBasicMaterial({
    map: screenTexture
});

// Create screen surface
const screenGeometry = new THREE.PlaneGeometry(2.6, 1.5);

const monitorScreen = new THREE.Mesh(
    screenGeometry,
    screenMaterial
);

monitorScreen.position.set(9, 1.65, 0.26);
scene.add(monitorScreen);


// ======================================
// 12. DRAW MOTOR DATA ON SCREEN
// ======================================

function drawMonitor(data) {

    const ctx = screenContext;

    // Screen background
    ctx.fillStyle = "#071525";
    ctx.fillRect(0, 0, 1024, 600);

    // Title
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 42px Arial";
    ctx.fillText("INDUSTRIAL MOTOR MONITOR", 35, 65);

    // Table headings
    ctx.font = "bold 27px Arial";
    ctx.fillStyle = "#ffffff";

    ctx.fillText("MOTOR", 40, 145);
    ctx.fillText("RPM", 380, 145);
    ctx.fillText("TEMP", 580, 145);
    ctx.fillText("STATUS", 790, 145);

    // Motor information
    motorNames.forEach((name, index) => {

        const motorData = data[name];

        if (!motorData) return;

        const y = 225 + index * 90;

        ctx.fillStyle = "#cbd5e1";
        ctx.font = "28px Arial";

        ctx.fillText(name.toUpperCase(), 40, y);

        ctx.fillText(
            String(motorData.rpm ?? "--"),
            380,
            y
        );

        ctx.fillText(
            String(motorData.temperature ?? "--") + " C",
            580,
            y
        );

        ctx.fillStyle =
            motorData.status === "overload" ||
            motorData.temp_status === "overheat"
                ? "#ef4444"
                : motorData.status === "stopped"
                    ? "#94a3b8"
                    : motorData.temp_status === "warning"
                        ? "#f59e0b"
                        : "#22c55e";

        ctx.fillText(
            String(motorData.status ?? "UNKNOWN").toUpperCase(),
            790,
            y
        );

        // Separator line
        ctx.fillStyle = "#334155";
        ctx.fillRect(35, y + 25, 950, 2);
    });

    // Update screen texture
    screenTexture.needsUpdate = true;
}

async function updateMotors() {

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/motors"
        );

        if (!response.ok) {
            throw new Error("API error: " + response.status);
        }

        const data = await response.json();
        drawMonitor(data);

        motorNames.forEach(name => {

            const motorData = data[name];
            const motor = motorObjects[name];

            if (!motorData || !motor) return;


            // Motor stopped

            if (motorData.status === "stopped") {

                motor.body.material.color.set(0x64748b);
                motor.running = false;

            }

            // Overload or overheating

            else if (
                motorData.status === "overload" ||
                motorData.temp_status === "overheat"
            ) {

                motor.body.material.color.set(0xef4444);
                motor.running = true;

            }

            // Temperature warning

            else if (motorData.temp_status === "warning") {

                motor.body.material.color.set(0xf59e0b);
                motor.running = true;

            }

            // Normal operation

            else {

                motor.body.material.color.set(0x22c55e);
                motor.running = true;

            }


            console.log(
                name,
                "Current:", motorData.current,
                "Temperature:", motorData.temperature,
                "Status:", motorData.status
            );

        });

    }

    catch (error) {

        console.error("API connection error:", error);

    }

}


// ======================================
// 11. UPDATE EVERY TWO SECONDS
// ======================================

updateMotors();

setInterval(updateMotors, 2000);


// ======================================
// 12. ANIMATION
// ======================================

function animate() {

    requestAnimationFrame(animate);

    motorNames.forEach(name => {

        const motor = motorObjects[name];

        // Rotate propeller only when motor is running

        if (motor.running) {

            motor.rotor.rotation.z += 0.70;

            motor.shaft.rotation.x += 0.08;

        }

    });

    controls.update();

    renderer.render(scene, camera);

}

animate();


// ======================================
// 13. RESPONSIVE SCREEN
// ======================================

window.addEventListener("resize", () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

});
