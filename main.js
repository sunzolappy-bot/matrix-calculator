const CX = 460;
const CY = 460;

function reduceTo22(num) {
    while (num > 22) {
        num = String(num)
            .split('')
            .reduce((sum, digit) => sum + Number(digit), 0);
    }
    return num === 0 ? 22 : num;
}

function sum22(...nums) {
    const total = nums.reduce((acc, n) => acc + Number(n || 0), 0);
    return reduceTo22(total);
}

function createSvgLine(parent, x1, y1, x2, y2, className = 'line-main') {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('class', className);
    parent.appendChild(line);
}

// Внешнее кольцо — без цифр, оставлены точки и возрастные отметки
function drawOuterRing(ringLayer, seedStr) {
    if (!ringLayer) return;
    ringLayer.innerHTML = '';

    const ringRadius = 355;

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', CX);
    circle.setAttribute('cy', CY);
    circle.setAttribute('r', ringRadius);
    circle.setAttribute('class', 'ring-line');
    ringLayer.appendChild(circle);

    const milestones = [
        { deg: 180, label: '0 лет' },
        { deg: -135, label: '10 лет' },
        { deg: -90, label: '20 лет' },
        { deg: -45, label: '30 лет' },
        { deg: 0, label: '40 лет' },
        { deg: 45, label: '50 лет' },
        { deg: 90, label: '60 лет' },
        { deg: 135, label: '70 лет' }
    ];

    milestones.forEach((m) => {
        const rad = (m.deg * Math.PI) / 180;
        const lx = CX + (ringRadius + 38) * Math.cos(rad);
        const ly = CY + (ringRadius + 38) * Math.sin(rad);

        const labelEl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        labelEl.setAttribute('x', lx);
        labelEl.setAttribute('y', ly);
        labelEl.setAttribute('class', 'ring-age-label');
        labelEl.textContent = m.label;
        ringLayer.appendChild(labelEl);
    });

    const totalSteps = 72;

    for (let i = 0; i < totalSteps; i++) {
        const deg = -180 + i * (360 / totalSteps);

        const isNearMainNode = [180, -135, -90, -45, 0, 45, 90, 135].some(
            (d) => Math.abs(((deg - d + 540) % 360) - 180) < 11
        );

        if (isNearMainNode) continue;

        const rad = (deg * Math.PI) / 180;
        const dx = CX + ringRadius * Math.cos(rad);
        const dy = CY + ringRadius * Math.sin(rad);

        const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('cx', dx);
        dot.setAttribute('cy', dy);
        dot.setAttribute('r', i % 2 === 0 ? 4 : 3.5);
        dot.setAttribute('class', i % 3 === 0 ? 'ring-dot-hollow' : 'ring-dot-solid');

        ringLayer.appendChild(dot);
    }
}

function drawLineageLabels(lineageLayer) {
    if (!lineageLayer) return;
    lineageLayer.innerHTML = '';

    const femaleText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    femaleText.setAttribute('x', 322);
    femaleText.setAttribute('y', 584);
    femaleText.setAttribute('transform', 'rotate(-45 322 584)');
    femaleText.setAttribute('class', 'lineage-label');
    femaleText.textContent = 'Линия женского рода';
    lineageLayer.appendChild(femaleText);

    const maleText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    maleText.setAttribute('x', 534);
    maleText.setAttribute('y', 494);
    maleText.setAttribute('transform', 'rotate(45 534 494)');
    maleText.setAttribute('class', 'lineage-label');
    maleText.textContent = 'Линия мужского рода';
    lineageLayer.appendChild(maleText);
}

function drawLines(linesLayer) {
    linesLayer.innerHTML = '';

    createSvgLine(linesLayer, 460, 160, 760, 460, 'line-main');
    createSvgLine(linesLayer, 760, 460, 460, 760, 'line-main');
    createSvgLine(linesLayer, 460, 760, 160, 460, 'line-main');
    createSvgLine(linesLayer, 160, 460, 460, 160, 'line-main');

    createSvgLine(linesLayer, 247.5, 247.5, 672.5, 247.5, 'line-main');
    createSvgLine(linesLayer, 672.5, 247.5, 672.5, 672.5, 'line-main');
    createSvgLine(linesLayer, 672.5, 672.5, 247.5, 672.5, 'line-main');
    createSvgLine(linesLayer, 247.5, 672.5, 247.5, 247.5, 'line-main');

    createSvgLine(linesLayer, 160, 460, 760, 460, 'line-main');
    createSvgLine(linesLayer, 460, 160, 460, 760, 'line-main');

    createSvgLine(linesLayer, 460, 460, 247.5, 247.5, 'line-main');
    createSvgLine(linesLayer, 460, 460, 672.5, 247.5, 'line-main');
    createSvgLine(linesLayer, 460, 460, 247.5, 672.5, 'line-dash');
    createSvgLine(linesLayer, 460, 460, 672.5, 672.5, 'line-dash');

    createSvgLine(linesLayer, 287.5, 460, 460, 287.5, 'line-main');
    createSvgLine(linesLayer, 232.5, 460, 460, 232.5, 'line-main');
    createSvgLine(linesLayer, 460, 632.5, 632.5, 460, 'line-main');
    createSvgLine(linesLayer, 460, 687.5, 687.5, 460, 'line-main');
}

function calculateMatrix() {
    const dateInput = document.getElementById('birthDate').value;
    if (!dateInput) return;

    const [yearStr, monthStr, dayStr] = dateInput.split('-');

    const left = reduceTo22(Number(dayStr));
    const top = reduceTo22(Number(monthStr));
    const right = sum22(...yearStr.split(''));
    const bottom = sum22(left, top, right);
    const center = sum22(left, top, right, bottom);

    const topLeft = sum22(left, top);
    const topRight = sum22(top, right);
    const bottomRight = sum22(right, bottom);
    const bottomLeft = sum22(bottom, left);

    const leftEdgeInner = sum22(left, center);
    const leftCenterInner = sum22(left, leftEdgeInner);
    const topEdgeInner = sum22(top, center);
    const topCenterInner = sum22(top, topEdgeInner);
    const rightEdgeInner = sum22(right, center);
    const rightCenterInner = sum22(right, rightEdgeInner);
    const bottomEdgeInner = sum22(bottom, center);
    const bottomCenterInner = sum22(bottom, bottomEdgeInner);

    const centerRight1 = sum22(center, center);
    const centerRight2 = sum22(centerRight1, center);

    const diagTL = sum22(leftEdgeInner, topEdgeInner);
    const diagTR = sum22(topEdgeInner, rightEdgeInner);
    const diagBR = sum22(rightEdgeInner, bottomEdgeInner);
    const diagBL = sum22(bottomEdgeInner, leftEdgeInner);

    const diagOuterTL = sum22(topLeft, diagTL);
    const diagOuterTR = sum22(topRight, diagTR);
    const diagOuterBR = sum22(bottomRight, diagBR);
    const diagOuterBL = sum22(bottomLeft, diagBL);

    const blueOuter = sum22(leftCenterInner, topCenterInner);
    const blueCenter = sum22(leftEdgeInner, topEdgeInner);

    // Порядок в правом нижнем луче к bottom: сначала 6, затем 5, затем bottom
    const firstInBR = sum22(rightCenterInner, bottomCenterInner);
    const secondInBR = sum22(rightEdgeInner, bottomEdgeInner);

    const resultEl = document.getElementById('resultString');
    if (resultEl) {
        resultEl.innerText = `${left} / ${top} / ${right} / ${bottom} / ${center}`;
    }

    drawOuterRing(document.getElementById('outerRingLayer'), dateInput);
    drawLines(document.getElementById('linesLayer'));
    drawLineageLabels(document.getElementById('lineageLayer'));

    const layer = document.getElementById('numbersLayer');
    if (!layer) return;
    layer.innerHTML = '';

    function addText(x, y, value, className) {
        const textNode = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        textNode.setAttribute('x', x);
        textNode.setAttribute('y', y);
        textNode.setAttribute('class', className);
        textNode.textContent = value;
        layer.appendChild(textNode);
    }

    // Центр и 4 вершины ромба
    addText(460, 460, center, 'main-text');
    addText(460, 160, top, 'main-text');
    addText(760, 460, right, 'main-text');
    addText(460, 760, bottom, 'main-text');
    addText(160, 460, left, 'main-text');

    // 4 угла квадрата
    addText(247.5, 247.5, topLeft, 'small-text');
    addText(672.5, 247.5, topRight, 'small-text');
    addText(672.5, 672.5, bottomRight, 'small-text');
    addText(247.5, 672.5, bottomLeft, 'small-text');

    // Внутренние точки по горизонтали и вертикали
    addText(232.5, 460, leftEdgeInner, 'inner-text');
    addText(287.5, 460, leftCenterInner, 'inner-text');
    addText(460, 232.5, topEdgeInner, 'inner-text');
    addText(460, 287.5, topCenterInner, 'inner-text');
    addText(687.5, 460, rightEdgeInner, 'inner-text');
    addText(632.5, 460, rightCenterInner, 'inner-text');

    // Нижняя вертикаль сверху вниз к bottom: сначала bottomEdgeInner (21), затем bottomCenterInner (7)
    addText(460, 632.5, bottomEdgeInner, 'inner-text');
    addText(460, 687.5, bottomCenterInner, 'inner-text');

    // Узлы строго на диагоналях
    addText(285, 285, diagOuterTL, 'inner-text');
    addText(315, 315, diagTL, 'inner-text');
    addText(635, 285, diagOuterTR, 'inner-text');
    addText(605, 315, diagTR, 'inner-text');
    addText(285, 635, diagOuterBL, 'inner-text');
    addText(315, 605, diagBL, 'inner-text');
    addText(635, 635, diagOuterBR, 'inner-text');
    addText(605, 605, diagBR, 'inner-text');

    // Два зеленых кружка справа от центра
    addText(532.5, 460, centerRight1, 'inner-text');
    addText(572.5, 460, centerRight2, 'inner-text');

    // Узлы на пересечениях диагоналей с поперечными линиями
    addText(346.25, 346.25, blueOuter, 'inner-text');
    addText(373.75, 373.75, blueCenter, 'inner-text');
    addText(546.25, 546.25, firstInBR, 'inner-text');
    addText(573.75, 573.75, secondInBR, 'inner-text');
}

window.addEventListener('DOMContentLoaded', calculateMatrix);