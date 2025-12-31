/**
 * GameEngine.js
 * Manages game states, timing precision, and statistics.
 */
export class GameEngine {
    constructor() {
        this.state = 'IDLE'; // IDLE, WAITING, READY, RESULT
        this.startTime = 0;
        this.timeoutId = null;

        this.stats = {
            best: Infinity,
            attempts: [],
            count: 0
        };

        this.colors = {
            waiting: 0xF59E0B,
            ready: 0x10B981,
            error: 0xEF4444,
            result: 0x3B82F6
        };
    }

    startWaiting() {
        this.state = 'WAITING';
        const delay = 1000 + Math.random() * 4000; // 1-5 seconds

        this.timeoutId = setTimeout(() => {
            this.triggerReady();
        }, delay);
    }

    triggerReady() {
        this.state = 'READY';
        this.startTime = performance.now();
    }

    handleInteraction() {
        if (this.state === 'IDLE' || this.state === 'RESULT') {
            this.startWaiting();
            return { action: 'START' };
        }

        if (this.state === 'WAITING') {
            clearTimeout(this.timeoutId);
            this.state = 'ERROR';
            return { action: 'FALSE_START' };
        }

        if (this.state === 'READY') {
            const reactionTime = Math.round(performance.now() - this.startTime);
            this.recordResult(reactionTime);
            this.state = 'RESULT';
            return { action: 'SUCCESS', value: reactionTime };
        }

        return { action: 'NONE' };
    }

    recordResult(time) {
        this.stats.count++;
        this.stats.attempts.push(time);
        if (time < this.stats.best) this.stats.best = time;
    }

    getAverage() {
        if (this.stats.attempts.length === 0) return 0;
        const sum = this.stats.attempts.reduce((a, b) => a + b, 0);
        return Math.round(sum / this.stats.attempts.length);
    }
}