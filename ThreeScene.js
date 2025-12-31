/**
 * ThreeScene.js
 * Encapsulates all 3D rendering logic.
 */
export class ThreeScene {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

        this.init();
    }

    init() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);

        this.camera.position.z = 5;

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0x3B82F6, 1);
        pointLight.position.set(5, 5, 5);
        this.scene.add(pointLight);

        // Core Stimulus Object
        const geometry = new THREE.IcosahedronGeometry(1, 0);
        this.material = new THREE.MeshPhongMaterial({
            color: 0x1E293B,
            wireframe: false,
            flatShading: true
        });

        this.stimulus = new THREE.Mesh(geometry, this.material);
        this.scene.add(this.stimulus);

        // Resize handler
        window.addEventListener('resize', () => this.onWindowResize());

        this.animate();
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    updateState(state, colors) {
        switch (state) {
            case 'IDLE':
                this.material.color.set(0x1E293B);
                this.stimulus.scale.set(1, 1, 1);
                break;
            case 'WAITING':
                this.material.color.set(colors.waiting);
                break;
            case 'READY':
                this.material.color.set(colors.ready);
                this.stimulus.scale.set(1.2, 1.2, 1.2);
                break;
            case 'ERROR':
                this.material.color.set(colors.error);
                this.stimulus.scale.set(0.8, 0.8, 0.8);
                break;
        }
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        this.stimulus.rotation.x += 0.005;
        this.stimulus.rotation.y += 0.01;

        // Subtle floating animation
        this.stimulus.position.y = Math.sin(Date.now() * 0.002) * 0.1;

        this.renderer.render(this.scene, this.camera);
    }
}