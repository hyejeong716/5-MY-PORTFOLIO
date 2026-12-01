
window.addEventListener("load", () => {

    const section = document.querySelector(".journey");
    const svg = document.querySelector(".journey-path");
    const path = document.querySelector("#footPath");
    const container = document.querySelector("#footprints");

    if (!section || !svg || !path || !container) return;
    const totalLength = path.getTotalLength();
    const step = 22;
    const trailLength = 220;
    let prints = [];
    let currentLength = 0;

    // 발자국 생성
    function createPrints() {
        container.innerHTML = "";
        prints = [];
        for (let i = 0; i < totalLength; i += step) {
            const foot = document.createElement("span");
            foot.className = "footprint";
            container.appendChild(foot);
            prints.push({
                element: foot,
                length: i
            });
        }
        updatePosition();
    }

    // SVG 경로에 발자국 배치
    function updatePosition() {

        const matrix = path.getScreenCTM();
        const rect = container.getBoundingClientRect();
        prints.forEach((print, index) => {
            const point = path.getPointAtLength(print.length);
            const next = path.getPointAtLength(
                Math.min(print.length + 2, totalLength)
            );

            const screenPoint = new DOMPoint(
                point.x, point.y
            ).matrixTransform(matrix);
            const nextPoint = new DOMPoint(
                next.x, next.y
            ).matrixTransform(matrix);
            const x = screenPoint.x - rect.left;
            const y = screenPoint.y - rect.top;
            const angle = Math.atan2(
                nextPoint.y - screenPoint.y,
                nextPoint.x - screenPoint.x
            ) * 180 / Math.PI;

            // 좌우 발자국 번갈아 배치
            const side = index % 2 === 0 ? -1 : 1;
            const offset = 6 * side;
            const radian = angle * Math.PI / 180;
            const finalX = x - Math.sin(radian) * offset;
            const finalY = y + Math.cos(radian) * offset;
            print.element.style.left = finalX + "px";
            print.element.style.top = finalY + "px";
            print.element.style.transform =
                `translate(-50%, -50%) rotate(${angle - 90}deg)`;
            // 기본적으로 희미하게 보이기
            print.element.style.opacity = ".25";
        });
    }

    // 마우스와 가장 가까운 경로 찾기
    function findNearest(x, y) {
        const matrix = path.getScreenCTM();
        let nearest = 0;
        let min = Infinity;
        for (let i = 0; i <= totalLength; i += 3) {
            const point = path.getPointAtLength(i);
            const screen = new DOMPoint(
                point.x, point.y
            ).matrixTransform(matrix);
            const distance = Math.hypot(
                x - screen.x,
                y - screen.y
            );
            if (distance < min) {
                min = distance;
                nearest = i;
            }
        }
        return nearest;
    }

    // 발자국 움직임
    function showTrail() {
        prints.forEach(print => {
            const distance = currentLength - print.length;
            let opacity = .18;
            if (distance >= 0 && distance <= trailLength) {
                opacity = .8 * (
                    1 - distance / trailLength
                );
            }
            print.element.style.opacity = opacity;
        });
    }

    // 마우스 이동
    section.addEventListener("pointermove", (e) => {
        currentLength = findNearest(e.clientX, e.clientY);
        showTrail();
    });
    // 화면 밖으로 나가면 희미해지기
    section.addEventListener("pointerleave", () => {
        prints.forEach(print => {
            print.element.style.opacity = ".12";
        });
    });
    createPrints();
    window.addEventListener("resize", updatePosition);
});
