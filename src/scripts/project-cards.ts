import { printDots } from './project-print-dots';

function initProjects() {
	const drawings = document.querySelectorAll<HTMLCanvasElement>('canvas[data-project-art]');
	if (!drawings.length) return;
	const visible = new Set<HTMLCanvasElement>();
	const pending = new Set<HTMLCanvasElement>();
	let frame = 0;

	function drawNext() {
		frame = 0;
		const canvas = pending.values().next().value;
		if (!canvas) return;
		pending.delete(canvas);
		printDots(canvas);
		if (pending.size) frame = requestAnimationFrame(drawNext);
	}

	function queue(canvas: HTMLCanvasElement) {
		if (!visible.has(canvas)) return;
		pending.add(canvas);
		if (!frame) frame = requestAnimationFrame(drawNext);
	}

	const resize = new ResizeObserver((entries) => {
		for (const { target } of entries) if (target instanceof HTMLCanvasElement) queue(target);
	});

	function watch(canvas: HTMLCanvasElement, show: boolean) {
		if (show) {
			visible.add(canvas);
			resize.observe(canvas);
			queue(canvas);
		} else {
			visible.delete(canvas);
			pending.delete(canvas);
			resize.unobserve(canvas);
		}
	}

	const cards = new IntersectionObserver((entries) => {
		for (const { target, isIntersecting } of entries) {
			if (target instanceof HTMLCanvasElement) watch(target, isIntersecting);
		}
	}, { rootMargin: '120px' });
	drawings.forEach((canvas) => cards.observe(canvas));
	const redraw = () => visible.forEach(queue);
	window.addEventListener('resize', redraw);
	document.addEventListener('astro:before-swap', () => {
		cancelAnimationFrame(frame);
		cards.disconnect();
		resize.disconnect();
		window.removeEventListener('resize', redraw);
	}, { once: true });
}

initProjects();
document.addEventListener('astro:after-swap', initProjects);
