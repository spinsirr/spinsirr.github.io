import { NAV } from '../consts';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const navigation = (window as Window & { navigation?: { activation: NavigationActivation | null } }).navigation;
let clearSharedElements: (() => void) | undefined;

function nameSharedElements(otherUrl: string | null | undefined, transition: ViewTransition, entering: boolean) {
	clearSharedElements?.();
	if (reducedMotion.matches || !otherUrl) return;
	const other = new URL(otherUrl);
	if (other.origin !== location.origin) return;
	const here = location.pathname.replace(/\/$/, '') || '/';
	const there = other.pathname.replace(/\/$/, '') || '/';
	const switchingTabs = here !== there && NAV.some(({ href }) => href === here) && NAV.some(({ href }) => href === there);
	const named: HTMLElement[] = [];
	const name = (element: HTMLElement | null, value: string) => {
		if (!element) return;
		const rect = element.getBoundingClientRect();
		if (!rect.width || !rect.height || rect.top < 0 || rect.bottom > innerHeight || rect.left < 0 || rect.right > innerWidth) return;
		element.style.viewTransitionName = value;
		named.push(element);
	};

	if (switchingTabs) {
		document.documentElement.dataset.portfolioSwitch = entering ? 'entering' : 'leaving';
		name(document.querySelector('.nav-indicator'), 'nav-indicator');
	}
	if ((here === '/blog' && there === '/search') || (here === '/search' && there === '/blog')) {
		name(document.querySelector('[data-shared-search]'), 'writing-search');
	}
	if (here === '/blog' || here === '/') {
		const slug = there.match(/^\/blog\/([^/]+)$/)?.[1];
		if (slug) {
			const row = document.querySelector<HTMLElement>(`[data-article-link="${CSS.escape(slug)}"]:not([hidden])`);
			if (row) {
				if (entering && here === '/blog' && location.hash === `#${row.id}` && navigation?.activation?.navigationType !== 'traverse') {
					row.scrollIntoView({ behavior: 'instant' });
				}
				name(row.querySelector('[data-shared-title]'), 'article-title');
			}
		}
	} else if (there === '/blog' || there === '/') {
		name(document.querySelector('[data-article-heading]'), 'article-title');
	}

	const clear = () => {
		named.forEach((element) => element.style.removeProperty('view-transition-name'));
		if (switchingTabs) delete document.documentElement.dataset.portfolioSwitch;
		clearSharedElements = undefined;
	};
	clearSharedElements = clear;
	const clearIfCurrent = () => {
		if (clearSharedElements === clear) clear();
	};
	void transition.finished.then(clearIfCurrent, clearIfCurrent);
}

window.addEventListener('pageswap', ({ activation, viewTransition }) => {
	if (viewTransition) nameSharedElements(activation?.entry.url, viewTransition, false);
});

window.addEventListener('pagereveal', ({ viewTransition }) => {
	if (viewTransition) nameSharedElements(navigation?.activation?.from?.url, viewTransition, true);
	else clearSharedElements?.();
});

const writingLink = document.querySelector<HTMLAnchorElement>('[data-return-to-writing]');
if (writingLink && document.referrer) {
	const previous = new URL(document.referrer);
	if (previous.origin === location.origin && previous.pathname.replace(/\/$/, '') === '/blog') {
		previous.hash = `writing-${writingLink.dataset.returnToWriting}`;
		writingLink.href = previous.href;
	}
}
