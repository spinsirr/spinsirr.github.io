function drawSource(id: number) {
	const source = document.createElement('canvas');
	source.width = 600;
	source.height = 288;
	const g = source.getContext('2d', { willReadFrequently: true });
	if (!g) throw new Error('Project art requires a 2D canvas context');
	const ctx = g;
	ctx.scale(2, 2);
	const W = '#fff',
		N = '#000',
		O = '#f00',
		M = '#888',
		L = '#ddd',
		T = '#444';
	const grad = (a: string, b: string, x: number, y: number, endX: number, endY: number) => {
		const r = ctx.createLinearGradient(x, y, endX, endY);
		r.addColorStop(0, a);
		r.addColorStop(1, b);
		return r;
	};
	function fill(path: Path2D, color: string | CanvasGradient = N) {
		ctx.fillStyle = color;
		ctx.fill(path);
	}
	function box(x: number, y: number, w: number, h: number, color: string | CanvasGradient = N, r = 0) {
		const p = new Path2D();
		p.roundRect(x, y, w, h, r);
		fill(p, color);
	}
	function oval(x: number, y: number, a: number, b: number, c: string | CanvasGradient = N) {
		const p = new Path2D();
		p.ellipse(x, y, a, b, 0, 0, Math.PI * 2);
		fill(p, c);
	}
	function path(d: string, c: string | CanvasGradient = N) {
		fill(new Path2D(d), c);
	}
	function stroke(d: string, c = N, w = 3) {
		ctx.strokeStyle = c;
		ctx.lineWidth = w;
		ctx.stroke(new Path2D(d));
	}
	function shadow(x: number, y: number, w: number, h: number) {
		ctx.save();
		ctx.translate(x, y);
		ctx.scale(w, h);
		const r = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
		r.addColorStop(0, '#969696');
		r.addColorStop(1, W);
		oval(0, 0, 1, 1, r);
		ctx.restore();
	}
	function plane(x: number, y: number, draw: () => void) {
		ctx.save();
		ctx.transform(1, -0.32, 0.9, 0.44, x, y);
		draw();
		ctx.restore();
	}
	function sheet(y: number, active: boolean) {
		path('M66 ' + y + 'l97 -31 71 35v4l-97 31 -71 -35Z', active ? O : N);
		path('M66 ' + y + 'l97 -31 71 35 -97 31Z', active ? O : grad('#aaa', W, 110, y - 8, 173, y + 22));
		stroke('M66 ' + y + 'l97 -31 71 35 -97 31Z', active ? O : N, 2);
	}
	function windowBox(x: number, y: number, w: number, h: number) {
		box(x, y, w, h, N, 5);
		box(x + 4, y + 14, w - 8, h - 18, W);
		for (let i = 0; i < 3; i++) oval(x + 9 + i * 7, y + 7, 1.9, 1.9, W);
	}
	function lines(x: number, y: number, widths: number[], spacing = 9) {
		widths.forEach((w, i) => box(x, y + spacing * i, w, 3, i === 1 ? T : N));
	}
	function node(x: number, y: number, c = N) {
		oval(x, y, 8, 8, c);
		oval(x, y, 3, 3, W);
	}
	function tick(x: number, y: number) {
		oval(x, y, 23, 23, W);
		oval(x, y, 20, 20, O);
		stroke('M' + (x - 10) + ' ' + y + 'l7 7 14 -15', W, 4.5);
	}
	box(0, 0, 300, 144, W);
	if (id === 0) {
		shadow(158, 115, 103, 21);
		for (let j = 4; j >= 0; j--) sheet(44 + j * 11, j === 2);
		plane(66, 44, () => {
			box(13, 13, 31, 6, N);
			lines(13, 27, [66, 59, 70, 44], 10);
			box(13, 45, 62, 8, O);
		});
	} else if (id === 11) {
		shadow(151, 128, 67, 10);
		ctx.save();
		ctx.translate(150, 72);
		ctx.rotate(0.19);
		ctx.transform(1, -0.05, 0, 1, 0, 0);
		box(-36, -61, 67, 122, T, 12);
		box(-35, -59, 65, 118, grad(M, N, 0, -35, 0, 39), 11);
		box(-32, -62, 67, 122, N, 12);
		box(-28, -58, 59, 114, W, 9);
		box(-8, -55, 20, 5, N, 3);
		box(-22, -39, 34, 14, M, 6);
		box(-22, -22, 24, 9, M, 5);
		box(-5, -7, 34, 17, O, 8);
		path('M22 7l7 5 -1 -11Z', O);
		box(-22, 16, 31, 12, T, 6);
		[-15, -7, 1].forEach((x) => oval(x, 22, 1.6, 1.6, W));
		box(-21, 36, 49, 9, M, 5);
		box(-18, 38, 35, 5, W, 3);
		box(-8, 51, 21, 2, N, 1);
		ctx.restore();
	} else if (id === 3) {
		shadow(155, 117, 116, 18);
		function coin(x: number, y: number, hot: boolean) {
			box(x - 35, y, 70, 7, grad(T, N, x - 35, y, x + 35, y));
			oval(x, y + 7, 35, 10, N);
			for (let k = -31; k < 34; k += 5) box(x + k, y + Math.sqrt(1 - (k / 35) ** 2) * 10, 1.5, 6, M);
			oval(x, y, 35, 11, hot ? O : N);
			oval(x, y, 32, 9, hot ? O : grad('#777', W, x - 25, y, x + 25, y));
			oval(x, y, 24, 6, hot ? W : M);
			oval(x, y, 20, 5, hot ? O : L);
		}
		for (let j = 0; j < 8; j++) coin(191, 96 - 10 * j, j === 7);
		for (let j = 0; j < 5; j++) coin(123, 100 - 10 * j, false);
		for (let j = 0; j < 2; j++) coin(83, 107 - 10 * j, false);
	} else if (id === 6) {
		shadow(145, 110, 124, 13);
		path(
			'M40 95L44 76 60 70 84 48Q91 41 105 40L157 40Q168 40 181 51L203 69 241 76Q255 79 257 91L255 99 232 104 61 104Z',
			grad('#333', '#a6a6a6', 140, 53, 140, 98),
		);
		path('M55 72L86 49Q93 42 106 42L157 42Q170 42 181 53L201 69Z', N);
		path('M74 67L95 47 125 47 122 67Z', M);
		path('M132 47H156Q162 47 178 59L188 67H131Z', L);
		path('M45 75L206 70 250 81 194 79 120 84 44 80Z', L);
		path('M41 92L74 94 210 94 258 88 256 100 238 103 58 102Z', N);
		path('M43 76H66L60 84H42Z', O);
		path('M228 78L249 81 254 86H238Z', W);
		box(114, 76, 10, 3, N);
		box(138, 76, 10, 3, N);
		stroke('M127 68V92H179L187 69', T, 1.8);
		for (const x of [84, 215]) {
			oval(x, 97, 21, 21, W);
			oval(x, 97, 19, 19, N);
			oval(x, 97, 12, 12, L);
			oval(x, 97, 8, 8, N);
			oval(x, 97, 3, 3, W);
		}
	} else if (id === 1) {
		shadow(152, 120, 92, 10);
		ctx.translate(145, 70);
		ctx.rotate(-0.24);
		box(-68, -42, 132, 75, M);
		ctx.rotate(0.12);
		box(-62, -39, 132, 75, W);
		box(-60, -37, 128, 71, N);
		ctx.rotate(0.12);
		box(-56, -36, 130, 77, W);
		box(-52, -32, 122, 69, T);
		box(-47, -27, 112, 59, W);
		lines(-38, -16, [40, 28, 33]);
		path('M-38 24L-10 5 3 15 30 -7 57 24Z', N);
		oval(45, -13, 9, 9, O);
	} else if (id === 2) {
		shadow(151, 122, 71, 10);
		stroke('M120 68V49a30 30 0 0 1 60 0v17', N, 12);
		stroke('M117 64V49a33 33 0 0 1 62 -15', M, 3);
		box(101, 57, 98, 62, grad(M, N, 100, 58, 175, 103), 5);
		oval(150, 82, 10, 10, W);
		path('M146 86h8l3 17h-14Z', W);
		oval(150, 82, 6, 6, O);
	} else if (id === 4) {
		for (const y of [28, 72, 116]) {
			stroke('M151 72Q180 72 185 ' + (36 + y / 2) + 'T232 ' + y, N, 3);
			node(232, y, y === 28 ? O : N);
		}
		for (let y = 36; y <= 108; y += 12) stroke('M53 ' + y + 'C103 ' + y + ' 113 72 152 72', M, 2.4);
		path('M113 72L150 35 187 72 150 109Z', N);
		path('M129 72L150 51 171 72 150 93Z', W);
		oval(150, 72, 9, 9, O);
	} else if (id === 5) {
		windowBox(65, 22, 158, 99);
		box(70, 38, 43, 77, L);
		lines(77, 46, [27, 18, 24, 16, 29], 12);
		box(120, 45, 90, 5, O);
		lines(120, 58, [46, 68, 38, 58, 52], 10);
		path('M183 77L228 100 209 104 220 122 207 129 197 110 185 123Z', W);
		path('M186 82L220 99 204 102 216 121 209 124 197 105 188 115Z', N);
	} else if (id === 7) {
		stroke('M89 20V124M89 100C89 65 148 96 148 49V20', N, 4);
		for (const y of [27, 67, 114]) node(89, y);
		node(148, 30, O);
		lines(109, 109, [97, 57], 8);
		lines(172, 25, [54, 36, 48]);
		lines(166, 67, [68, 40]);
	} else if (id === 8) {
		shadow(150, 117, 90, 17);
		windowBox(70, 22, 160, 95);
		box(74, 37, 152, 76, N);
		stroke('M99 55l22 20 -22 19', W, 7);
		box(134, 89, 38, 6, O);
	} else if (id === 9) {
		shadow(150, 122, 82, 12);
		path('M85 45L151 16 215 45V98L151 129 85 98Z', N);
		path('M85 45L151 16 215 45 151 74Z', L);
		path('M85 45L151 74V129L85 98Z', M);
		path('M111 33L124 28 189 56V78L177 84V62Z', O);
		ctx.transform(1, 0.45, 0, 1, 97, 64);
		box(0, 0, 32, 23, W);
		[4, 7, 12, 18, 20, 25].forEach((x, i) => box(x, 4, (i % 3) + 1, 15, N));
	} else if (id === 10) {
		shadow(150, 116, 107, 8);
		box(73, 22, 154, 92, N, 6);
		box(79, 28, 142, 79, L);
		box(59, 109, 182, 6, T, 2);
		box(135, 109, 30, 3, M);
		box(92, 49, 116, 34, N, 6);
		box(95, 52, 110, 28, W, 4);
		oval(109, 65, 7, 7, N);
		oval(109, 65, 4, 4, W);
		stroke('M113 69l6 6', N, 3);
		box(126, 63, 38, 4, T);
		box(182, 57, 16, 17, O, 2);
		stroke('M194 61v6h-8', W, 2.5);
	} else if (id === 12) {
		windowBox(71, 20, 147, 100);
		for (let k = 0; k < 3; k++) {
			const y = 49 + 26 * k;
			box(85, y - 5, 12, 12, N);
			stroke('M87 ' + y + 'l3 3 5 -7', W, 2);
			box(105, y - 3, 73 - 10 * k, 5, T);
			box(105, y + 5, 42, 2, M);
		}
		tick(209, 96);
	}
	return ctx.getImageData(0, 0, 600, 288).data;
}

const sources = new Map<number, Uint8ClampedArray>();
const finished = new WeakMap<HTMLCanvasElement, string>();
const compactArt = new Set([11, 2, 8, 9, 10, 12]);

export function printDots(canvas: HTMLCanvasElement) {
	const w = canvas.clientWidth;
	const h = canvas.clientHeight;
	if (!w || !h) return;
	const ratio = window.devicePixelRatio;
	const size = `${w}:${h}:${ratio}`;
	if (finished.get(canvas) === size) return;

	const id = Number(canvas.dataset.projectArt);
	let data = sources.get(id);
	if (!data) {
		data = drawSource(id);
		sources.set(id, data);
	}
	const pitch = Math.max(2, Math.round((Math.min(w, (h * 300) / 144) * ratio) / 109));
	const scale = Math.min(w / (w < 200 && compactArt.has(id) ? 215 : 300), h / 144) * ratio;
	canvas.width = Math.round(w * ratio);
	canvas.height = Math.round(h * ratio);
	const c = canvas.getContext('2d');
	if (!c) throw new Error('Project art requires a 2D canvas context');
	const sample = Math.max(1, Math.round((pitch * 0.67) / scale));
	for (let dy = Math.floor(pitch / 2); dy < canvas.height; dy += pitch)
		for (let dx = Math.floor(pitch / 2); dx < canvas.width; dx += pitch) {
			const x = Math.floor(300 + (2 * (dx - canvas.width / 2)) / scale),
				y = Math.floor(144 + (2 * (dy - canvas.height / 2)) / scale);
			let l = 0,
				r = 0;
			if (x >= sample && y >= sample && x < 600 - sample && y < 288 - sample)
				for (let u = -sample; u <= sample; u++)
					for (let v = -sample; v <= sample; v++) {
						let i = 4 * ((y + u) * 600 + x + v);
						l += 255 - data[i + 1];
						r += data[i] - data[i + 1];
					}
			const a = l / (255 * (2 * sample + 1) ** 2);
			c.fillStyle =
				r > l * 0.42 ? '#ff5023' : a === 0 ? '#234caa52' : a > 0.72 ? '#122f66' : a > 0.35 ? '#1d4595' : '#365fb3';
			const rad = a === 0 ? 0.095 * pitch : (0.12 + 0.365 * Math.pow(a, 0.65)) * pitch;
			c.beginPath();
			c.arc(dx + (pitch % 2) / 2, dy + (pitch % 2) / 2, rad, 0, Math.PI * 2);
			c.fill();
		}
	finished.set(canvas, size);
}
