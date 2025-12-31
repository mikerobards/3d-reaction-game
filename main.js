import { ThreeScene } from './ThreeScene.js';
import { GameEngine } from './GameEngine.js';

document.addEventListener('DOMContentLoaded', () => {
    const scene = new ThreeScene('canvas-container');
    const engine = new GameEngine();

    // DOM Elements
    const statusText = document.getElementById('status-text');
    const bestTimeEl = document.getElementById('best-time');
    const avgTimeEl = document.getElementById('avg-time');
    const attemptCountEl = document.getElementById('attempt-count');
    const feedbackEl = document.getElementById('feedback-display');
    const lastResultEl = document.getElementById('last-result');
    const feedbackMsgEl = document.getElementById('feedback-message');
    const trigger = document.getElementById('interaction-trigger');

    function updateUI(result) {
        // Sync 3D Scene
        scene.updateState(engine.state, engine.colors);

        // Text Updates
        switch (engine.state) {
            case 'WAITING':
                statusText.innerText = "WAIT...";
                statusText.style.color = "var(--color-waiting)";
                feedbackEl.classList.add('hidden');
                break;
            case 'READY':
                statusText.innerText = "CLICK!";
                statusText.style.color = "var(--color-ready)";
                break;
            case 'ERROR':
                statusText.innerText = "TOO FAST!";
                statusText.style.color = "var(--color-error)";
                break;
            case 'RESULT':
                statusText.innerText = "DONE";
                statusText.style.color = "var(--color-result)";
                showFeedback(result.value);
                break;
        }

        // Stats Update
        bestTimeEl.innerText = engine.stats.best === Infinity ? '-- ms' : `${engine.stats.best}ms`;
        avgTimeEl.innerText = engine.getAverage() ? `${engine.getAverage()}ms` : '-- ms';
        attemptCountEl.innerText = engine.stats.count;
    }

    function showFeedback(time) {
        lastResultEl.innerText = `${time}ms`;

        let msg = "Not bad!";
        if (time < 200) msg = "Godlike Reflexes!";
        else if (time < 250) msg = "Impressive speed!";
        else if (time > 400) msg = "Keep practicing!";

        feedbackMsgEl.innerText = msg;
        feedbackEl.classList.remove('hidden');
    }

    trigger.addEventListener('mousedown', (e) => {
        const result = engine.handleInteraction();
        updateUI(result);
    });

    // Handle touch separately for faster mobile response
    trigger.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const result = engine.handleInteraction();
        updateUI(result);
    }, { passive: false });
});