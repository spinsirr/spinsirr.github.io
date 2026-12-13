import { NAV } from '../consts';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const navigation = window.navigation;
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

	const fromArticle = (here === '/blog' || here === '/') && /^\/blog\/(?!archive$)[^/]+$/.test(there);
	if (entering && (switchingTabs || fromArticle || document.querySelector('[data-article-heading]'))) {
		document.documentElement.dataset.pageIn = '';
	}
	if (switchingTabs) name(document.querySelector('.nav-indicator'), 'nav-indicator');
	if ((here === '/blog' && there === '/search') || (here === '/search' && there === '/blog')) {
		name(document.querySelector('[data-shared-search]'), 'writing-search');
	}

	const clear = () => {
		named.forEach((element) => element.style.removeProperty('view-transition-name'));
		clearSharedElements = undefined;
	};
	clearSharedElements = clear;
	const clearIfCurrent = () => {
		if (clearSharedElements === clear) clear();
	};
	void transition.finished.then(clearIfCurrent, clearIfCurrent);
}

function clearPageFade() {
	delete document.documentElement.dataset.pageIn;
}

reducedMotion.addEventListener('change', clearPageFade);
window.addEventListener('pageswap', ({ activation, viewTransition }) => {
	clearPageFade();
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
		writingLink.href = previous.href;
		// Skip article section links so the browser restores the original list and scroll position.
		const entry = navigation?.entries().slice(0, navigation.currentEntry?.index ?? 0).findLast(item => !item.sameDocument);
		if (entry?.url === previous.href) {
			writingLink.addEventListener('click', event => {
				if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
				event.preventDefault();
				navigation.traverseTo(entry.key);
			});
		}
	}
}
