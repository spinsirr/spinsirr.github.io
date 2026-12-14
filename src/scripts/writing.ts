import { matchesWriting } from '../utils/writing-filter';

function initWriting() {
	const controls = document.querySelector<HTMLElement>('[data-writing-controls]');
	const filters = controls?.querySelector<HTMLElement>('[data-writing-topics]');
	const results = document.querySelector<HTMLElement>('[data-writing-results]');
	const input = controls?.querySelector<HTMLInputElement>('[data-writing-query]');
	const summary = controls?.querySelector<HTMLElement>('[data-writing-summary]');
	if (!filters || !results || !input || !summary) return;
	const controller = new AbortController();
	const { signal } = controller;
	const buttons = [...filters.querySelectorAll<HTMLButtonElement>('[data-writing-topic]')];
	const rows = [...results.querySelectorAll<HTMLAnchorElement>('[data-article-link]')];
	const url = new URL(location.href);
	const savedTopic = url.searchParams.get('topic');
	let topic = buttons.find((button) => button.dataset.writingTopic === savedTopic)?.dataset.writingTopic ?? 'all';
	input.value = url.searchParams.get('q') ?? '';
	const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
	let resultsMotion: Animation | undefined;
	let indicatorMotion: Animation | undefined;
	let labelMotion: Animation | undefined;
	const indicator = document.createElement('span');
	indicator.className = 'topic-indicator';
	indicator.setAttribute('aria-hidden', 'true');
	buttons.find((button) => button.dataset.writingTopic === topic)?.prepend(indicator);
	filters.dataset.slidingIndicator = '';
	const settleIndicator = () => {
		indicatorMotion?.cancel();
		labelMotion?.cancel();
	};
	const resize = new ResizeObserver(settleIndicator);
	resize.observe(filters);
	document.addEventListener('astro:before-swap', () => {
		resize.disconnect();
		controller.abort();
	}, { once: true });
	reducedMotion.addEventListener?.('change', () => {
		if (!reducedMotion.matches) return;
		settleIndicator();
		resultsMotion?.cancel();
	}, { signal });

	const update = (writeUrl: boolean) => {
		const query = input.value;
		let count = 0;
		for (const row of rows) {
			row.hidden = !matchesWriting(topic, query, row.dataset.topic ?? '', row.dataset.articleText ?? '');
			if (!row.hidden) count++;
		}
		for (const button of buttons) {
			const selected = button.dataset.writingTopic === topic;
			button.classList.toggle('active', selected);
			button.setAttribute('aria-pressed', String(selected));
		}
		summary.textContent = count ? `${count} ${count === 1 ? 'article' : 'articles'}` : 'No matches. Try another topic or search term.';
		if (writeUrl) {
			if (topic === 'all') url.searchParams.delete('topic'); else url.searchParams.set('topic', topic);
			if (query.trim()) url.searchParams.set('q', query.trim()); else url.searchParams.delete('q');
			history.replaceState(history.state, '', url);
		}
	};

	for (const [index, button] of buttons.entries()) {
		button.addEventListener('click', () => {
			const next = button.dataset.writingTopic ?? 'all';
			if (next === topic) return;
			const previous = buttons.findIndex((item) => item.dataset.writingTopic === topic);
			const start = indicator.getBoundingClientRect();
			settleIndicator();
			resultsMotion?.cancel();
			topic = next;
			update(true);
			button.prepend(indicator);
			if (reducedMotion.matches || !indicator.animate) return;
			const end = indicator.getBoundingClientRect();
			const timing = { duration: 320, easing: 'cubic-bezier(.25, .1, .25, 1)' };
			indicatorMotion = indicator.animate([
				{ transform: `translate(${start.x - end.x}px, ${start.y - end.y}px) scale(${start.width / end.width}, ${start.height / end.height})` },
				{ transform: 'none' },
			], timing);
			labelMotion = button.animate([{ color: 'var(--ink)' }, { color: 'var(--ink)', offset: .55 }, { color: 'white' }], { duration: timing.duration });
			const offset = index > previous ? -14 : 14;
			resultsMotion = results.animate([{ opacity: .58, translate: `${offset}px 0` }, { opacity: 1, translate: 'none' }], timing);
		});
	}
	input.addEventListener('input', () => {
		resultsMotion?.cancel();
		update(true);
	});
	update(false);

	document.addEventListener('click', (event) => {
		if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
		const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]');
		if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
		const article = link.matches('[data-article-link]');
		const writingKeyboardRow = event.detail === 0 && article ? link.id : null;
		// A pointer click can keep the keyboard ring when the link already has focus.
		if (event.detail > 0 && link.matches('[data-article-link]:focus-visible')) link.blur();
		// WebKit follows a stale fragment instead of restoring the list position.
		if (writingKeyboardRow || history.state?.writingKeyboardRow || (article && location.hash)) {
			history.replaceState({ ...history.state, writingKeyboardRow }, '', location.pathname + location.search);
		}
	}, { signal });

	window.addEventListener('pageshow', (event) => {
		const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
		if (!event.persisted && navigation?.type !== 'back_forward') return;
		requestAnimationFrame(() => {
			const rowId: unknown = history.state?.writingKeyboardRow;
			rows.find((row) => row.id === rowId && !row.hidden)?.focus({ preventScroll: true });
		});
	}, { signal });
}

initWriting();
document.addEventListener('astro:after-swap', initWriting);
