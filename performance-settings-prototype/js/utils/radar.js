// 雷达图绘制
class RadarChart {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.centerX = this.canvas.width / 2;
        this.centerY = this.canvas.height * 0.47;
        this.radius = 110;
        this.angleOffset = -Math.PI / 2;

        // 标签顺序: 顶部, 右下, 左下 (匹配设计稿)
        this.labels = ['画面品质', '续航能力', '最大帧率'];
        this.currentValues = { ...AppState.gpu.values[AppState.gpu.mode] };
        this.targetValues = { ...AppState.gpu.values[AppState.gpu.mode] };
        this.animating = false;
        this.animationDuration = 300;
        this.animationStartTime = 0;
        this.startValues = { ...AppState.gpu.values[AppState.gpu.mode] };
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.drawDecoArcs();
        this.drawGrid();
        this.drawAxes();
        this.drawData();
        this.drawLabels();
    }

    drawDecoArcs() {
        const ctx = this.ctx;
        const arcRadius = this.radius * 1.5;

        // 左侧弧 - 实线部分
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, arcRadius, Math.PI * 0.58, Math.PI * 1.42);
        ctx.strokeStyle = 'rgba(93, 171, 255, 0.45)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // 左侧弧 - 虚线延伸(上)
        ctx.save();
        ctx.setLineDash([3, 5]);
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, arcRadius, Math.PI * 0.38, Math.PI * 0.58);
        ctx.strokeStyle = 'rgba(93, 171, 255, 0.2)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // 左侧弧 - 虚线延伸(下)
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, arcRadius, Math.PI * 1.42, Math.PI * 1.62);
        ctx.stroke();
        ctx.restore();

        // 右侧弧 - 实线部分
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, arcRadius, -Math.PI * 0.42, Math.PI * 0.42);
        ctx.strokeStyle = 'rgba(93, 171, 255, 0.45)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // 右侧弧 - 虚线延伸(上)
        ctx.save();
        ctx.setLineDash([3, 5]);
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, arcRadius, -Math.PI * 0.62, -Math.PI * 0.42);
        ctx.strokeStyle = 'rgba(93, 171, 255, 0.2)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // 右侧弧 - 虚线延伸(下)
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, arcRadius, Math.PI * 0.42, Math.PI * 0.62);
        ctx.stroke();
        ctx.restore();
    }

    drawGrid() {
        const numLevels = 4;
        const angleStep = (Math.PI * 2) / 3;

        for (let i = 1; i <= numLevels; i++) {
            const levelRadius = (this.radius * i) / numLevels;
            this.ctx.beginPath();

            for (let j = 0; j < 3; j++) {
                const angle = this.angleOffset + j * angleStep;
                const x = this.centerX + Math.cos(angle) * levelRadius;
                const y = this.centerY + Math.sin(angle) * levelRadius;

                if (j === 0) {
                    this.ctx.moveTo(x, y);
                } else {
                    this.ctx.lineTo(x, y);
                }
            }

            this.ctx.closePath();
            this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
            this.ctx.lineWidth = 1;
            this.ctx.stroke();
        }
    }

    drawAxes() {
        const angleStep = (Math.PI * 2) / 3;

        for (let i = 0; i < 3; i++) {
            const angle = this.angleOffset + i * angleStep;
            const x = this.centerX + Math.cos(angle) * this.radius;
            const y = this.centerY + Math.sin(angle) * this.radius;

            this.ctx.beginPath();
            this.ctx.moveTo(this.centerX, this.centerY);
            this.ctx.lineTo(x, y);
            this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
            this.ctx.lineWidth = 1;
            this.ctx.stroke();
        }
    }

    drawLabels() {
        const angleStep = (Math.PI * 2) / 3;

        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        this.ctx.font = '14px -apple-system, "PingFang SC", sans-serif';

        for (let i = 0; i < 3; i++) {
            const angle = this.angleOffset + i * angleStep;

            if (i === 0) {
                // 画面品质 - 顶部居中
                this.ctx.textAlign = 'center';
                this.ctx.textBaseline = 'bottom';
                this.ctx.fillText(this.labels[i], this.centerX, this.centerY - this.radius - 18);
            } else if (i === 1) {
                // 续航能力 - 右下
                this.ctx.textAlign = 'center';
                this.ctx.textBaseline = 'top';
                const x = this.centerX + Math.cos(angle) * (this.radius + 20);
                const y = this.centerY + Math.sin(angle) * (this.radius + 20) + 10;
                this.ctx.fillText(this.labels[i], x, y);
            } else if (i === 2) {
                // 最大帧率 - 左下
                this.ctx.textAlign = 'center';
                this.ctx.textBaseline = 'top';
                const x = this.centerX + Math.cos(angle) * (this.radius + 20);
                const y = this.centerY + Math.sin(angle) * (this.radius + 20) + 10;
                this.ctx.fillText(this.labels[i], x, y);
            }
        }
    }

    drawData() {
        const angleStep = (Math.PI * 2) / 3;
        // 数据顺序: quality(顶部), battery(右下), fps(左下) - 匹配设计稿
        const values = [
            this.currentValues.quality,
            this.currentValues.battery,
            this.currentValues.fps
        ];

        this.ctx.beginPath();
        for (let i = 0; i < 3; i++) {
            const angle = this.angleOffset + i * angleStep;
            const value = values[i];
            const x = this.centerX + Math.cos(angle) * this.radius * value;
            const y = this.centerY + Math.sin(angle) * this.radius * value;

            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }
        this.ctx.closePath();

        const gradient = this.ctx.createLinearGradient(
            this.centerX, this.centerY - this.radius,
            this.centerX, this.centerY + this.radius
        );
        gradient.addColorStop(0, 'rgba(93, 171, 255, 0.35)');
        gradient.addColorStop(1, 'rgba(93, 171, 255, 0.08)');
        this.ctx.fillStyle = gradient;
        this.ctx.fill();

        this.ctx.strokeStyle = 'rgba(93, 171, 255, 0.7)';
        this.ctx.lineWidth = 1.5;
        this.ctx.stroke();

        // 顶点圆点
        for (let i = 0; i < 3; i++) {
            const angle = this.angleOffset + i * angleStep;
            const value = values[i];
            const x = this.centerX + Math.cos(angle) * this.radius * value;
            const y = this.centerY + Math.sin(angle) * this.radius * value;

            this.ctx.beginPath();
            this.ctx.arc(x, y, 3.5, 0, Math.PI * 2);
            this.ctx.fillStyle = 'rgba(93, 171, 255, 1)';
            this.ctx.fill();

            this.ctx.beginPath();
            this.ctx.arc(x, y, 7, 0, Math.PI * 2);
            this.ctx.fillStyle = 'rgba(93, 171, 255, 0.25)';
            this.ctx.fill();
        }
    }

    setValues(values) {
        this.startValues = { ...this.currentValues };
        this.targetValues = { ...values };
        this.startAnimation();
    }

    startAnimation() {
        this.animating = true;
        this.animationStartTime = performance.now();
        this.animate();
    }

    animate() {
        if (!this.animating) return;

        const elapsed = performance.now() - this.animationStartTime;
        const progress = Math.min(elapsed / this.animationDuration, 1);
        const easedProgress = easeOutCubic(progress);

        this.currentValues.quality = lerp(this.startValues.quality, this.targetValues.quality, easedProgress);
        this.currentValues.fps = lerp(this.startValues.fps, this.targetValues.fps, easedProgress);
        this.currentValues.battery = lerp(this.startValues.battery, this.targetValues.battery, easedProgress);

        this.draw();

        if (progress < 1) {
            requestAnimationFrame(() => this.animate());
        } else {
            this.animating = false;
            this.currentValues = { ...this.targetValues };
        }
    }

    init() {
        this.currentValues = { ...AppState.gpu.values[AppState.gpu.mode] };
        this.draw();
    }
}

let radarChart;

function initRadarChart() {
    const canvas = document.getElementById('radar-canvas');
    if (canvas) {
        radarChart = new RadarChart('radar-canvas');
        radarChart.init();
    }
}

function updateRadarChart(mode) {
    if (radarChart && AppState.gpu.values[mode]) {
        radarChart.setValues(AppState.gpu.values[mode]);
    }
}
