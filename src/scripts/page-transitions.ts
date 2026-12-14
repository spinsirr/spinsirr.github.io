const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function markSearchTarget() {
	const target = document.querySelector<HTMLElement>('[data-shared-search]');
	if (!target) return;
	const rect = target.getBoundingClientRect();
	target.toggleAttribute('data-search-visible', rect.width > 0 && rect.height > 0 &&
		rect.top >= 0 && rect.bottom <= innerHeight && rect.left >= 0 && rect.right <= innerWidth);
}

document.addEventListener('astro:before-preparation', ({ from, to }) => {
	const paths = [from, to].map(url => url.pathname.replace(/\/$/, ''));
	const sharedSearch = paths.includes('/blog') && paths.includes('/search');
	document.documentElement.toggleAttribute('data-search-transition', sharedSearch);
	if (sharedSearch) markSearchTarget();
});

document.addEventListener('astro:before-swap', ({ newDocument, navigationType }) => {
	const root = newDocument.documentElement;
	root.classList.add('anim');
	const { theme, searchTransition } = document.documentElement.dataset;
	if (theme) root.dataset.theme = theme;
	if (searchTransition !== undefined) root.dataset.searchTransition = '';
	if (!reducedMotion.matches) root.dataset.pageIn = '';

	const back = newDocument.querySelector<HTMLAnchorElement>('[data-return-to-writing]');
	if (back && navigationType !== 'traverse' && location.pathname.replace(/\/$/, '') === '/blog') {
		back.href = location.href;
	}
});

function initWritingReturn() {
	const back = document.querySelector<HTMLAnchorElement>('[data-return-to-writing]');
	if (!back) return;
	const navigation = window.navigation;
	// Section anchors create entries within the article. Return to the list that opened it.
	const previous = navigation?.entries().slice(0, navigation.currentEntry?.index ?? 0)
		.findLast(entry => entry.url && new URL(entry.url).pathname !== location.pathname);
	if (!previous?.url || new URL(previous.url).pathname.replace(/\/$/, '') !== '/blog') return;
	back.href = previous.url;
	back.addEventListener('click', event => {
		if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
		event.preventDefault();
		navigation.traverseTo(previous.key);
	});
}

initWritingReturn();
document.addEventListener('astro:after-swap', () => {
	if (document.documentElement.hasAttribute('data-search-transition')) markSearchTarget();
	initWritingReturn();
});
