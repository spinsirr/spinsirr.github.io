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
	const hereIndex = NAV.findIndex(({ href }) => href === here);
	const thereIndex = NAV.findIndex(({ href }) => href === there);
	const switchingTabs = hereIndex >= 0 && thereIndex >= 0 && hereIndex !== thereIndex;
	const named: HTMLElement[] = [];
	const name = (element: HTMLElement | null, value: string) => {
		if (!element) return;
		element.style.viewTransitionName = value;
		named.push(element);
	};

	if (switchingTabs) {
		const direction = Math.sign(thereIndex - hereIndex) * (entering ? -1 : 1);
		document.documentElement.style.setProperty('--portfolio-direction', String(direction));
		document.documentElement.dataset.portfolioSwitch = '';
		name(document.querySelector('.portfolio main'), 'portfolio-page');
	}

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

	const clear = () => {
		named.forEach((element) => element.style.removeProperty('view-transition-name'));
		if (switchingTabs) {
			document.documentElement.style.removeProperty('--portfolio-direction');
			delete document.documentElement.dataset.portfolioSwitch;
		}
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
