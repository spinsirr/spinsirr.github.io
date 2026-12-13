const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const navigation = (window as Window & { navigation?: { activation: NavigationActivation | null } }).navigation;

function nameSharedElements(otherUrl: string | null | undefined, transition: ViewTransition) {
	if (reducedMotion.matches || !otherUrl) return;
	const other = new URL(otherUrl);
	if (other.origin !== location.origin) return;
	const here = location.pathname.replace(/\/$/, '') || '/';
	const there = other.pathname.replace(/\/$/, '') || '/';
	const named: HTMLElement[] = [];
	const name = (element: HTMLElement | null, value: string) => {
		if (!element) return;
		element.style.viewTransitionName = value;
		named.push(element);
	};

	if ((here === '/' && there === '/projects') || (here === '/projects' && there === '/')) {
		for (const card of document.querySelectorAll<HTMLElement>('[data-shared-project]')) {
			name(card, `project-${card.dataset.sharedProject}`);
		}
	}
	if ((here === '/blog' && there === '/search') || (here === '/search' && there === '/blog')) {
		name(document.querySelector('[data-shared-search]'), 'writing-search');
	}
	if (here === '/blog' || here === '/') {
		const slug = there.match(/^\/blog\/([^/]+)$/)?.[1];
		if (slug) name(document.querySelector(`[data-article-link="${CSS.escape(slug)}"]:not([hidden]) [data-shared-title]`), 'article-title');
	} else if (there === '/blog' || there === '/') {
		name(document.querySelector('[data-article-heading]'), 'article-title');
	}

	const clearNames = () => named.forEach((element) => element.style.removeProperty('view-transition-name'));
	void transition.finished.then(clearNames, clearNames);
}

window.addEventListener('pageswap', ({ activation, viewTransition }) => {
	if (viewTransition) nameSharedElements(activation?.entry.url, viewTransition);
});

window.addEventListener('pagereveal', ({ viewTransition }) => {
	if (viewTransition) nameSharedElements(navigation?.activation?.from?.url, viewTransition);
});

const writingLink = document.querySelector<HTMLAnchorElement>('[data-return-to-writing]');
if (writingLink && document.referrer) {
	const previous = new URL(document.referrer);
	if (previous.origin === location.origin && previous.pathname.replace(/\/$/, '') === '/blog') {
		previous.hash = `writing-${writingLink.dataset.returnToWriting}`;
		writingLink.href = previous.href;
	}
}
