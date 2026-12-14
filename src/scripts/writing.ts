import { matchesWriting } from '../utils/writing-filter';

function initWriting(url: URL) {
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
	const savedTopic = url.searchParams.get('topic');
	let topic = buttons.find((button) => button.dataset.writingTopic === savedTopic)?.dataset.writingTopic ?? 'all';
	input.value = url.searchParams.get('q') ?? '';
	document.addEventListener('astro:before-swap', () => controller.abort(), { once: true });

	const update = (writeUrl: boolean) => {
		const query = input.value;
		let count = 0;
		for (const row of rows) {
			row.hidden = !matchesWriting(topic, query, row.dataset.topic ?? '', row.dataset.articleText ?? '');
			if (!row.hidden) count++;
		}
		for (const button of buttons) {
			button.setAttribute('aria-pressed', String(button.dataset.writingTopic === topic));
		}
		summary.textContent = count ? `${count} ${count === 1 ? 'article' : 'articles'}` : 'No matches. Try another topic or search term.';
		if (writeUrl) {
			if (topic === 'all') url.searchParams.delete('topic'); else url.searchParams.set('topic', topic);
			if (query.trim()) url.searchParams.set('q', query.trim()); else url.searchParams.delete('q');
			history.replaceState(history.state, '', url);
		}
	};

	for (const button of buttons) {
		button.addEventListener('click', () => {
			const next = button.dataset.writingTopic ?? 'all';
			if (next === topic) return;
			topic = next;
			update(true);
		});
	}
	input.addEventListener('input', () => update(true));
	update(false);

	results.addEventListener('click', (event) => {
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

	const rowId: unknown = history.state?.writingKeyboardRow;
	rows.find((row) => row.id === rowId && !row.hidden)?.focus({ preventScroll: true });
}

initWriting(new URL(location.href));
document.addEventListener('astro:before-swap', (event) => {
	// WebKit must see the filtered list before Astro restores the scroll position.
	const swap = event.swap;
	event.swap = () => {
		swap();
		initWriting(event.to);
	};
});
