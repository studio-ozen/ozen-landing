import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Staggered entrance for elements marked with `data-hero-item`. */
function heroIntro() {
	const items = gsap.utils.toArray<HTMLElement>('[data-hero-item]');
	if (!items.length) return;

	gsap.from(items, {
		autoAlpha: 0,
		y: 24,
		duration: 0.9,
		ease: 'power3.out',
		stagger: 0.08,
		delay: 0.1,
	});
}

/**
 * Scroll parallax for elements marked with `data-parallax="<speed>"`.
 * In the hero the element drifts down as the hero scrolls away; elsewhere it drifts
 * from `-speed * 200px` to `speed * 200px` while its section crosses the viewport.
 */
function parallax() {
	gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
		const speed = Number(el.dataset.parallax || 0);
		if (!speed) return;
		const section = el.closest('section') ?? el;
		const inHero = section.matches('[data-hero]');

		gsap.fromTo(
			el,
			{ y: inHero ? 0 : -speed * 200 },
			{
				y: inHero ? speed * 400 : speed * 200,
				ease: 'none',
				scrollTrigger: {
					trigger: section,
					start: inHero ? 'top top' : 'top bottom',
					end: 'bottom top',
					scrub: true,
				},
			},
		);
	});
}

/**
 * Animates every element marked with `data-reveal` as it scrolls into view.
 * Optional attributes:
 *   data-reveal-y="40"       starting vertical offset in px
 *   data-reveal-delay="0.1"  delay in seconds
 */
function reveal() {
	gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
		gsap.from(el, {
			autoAlpha: 0,
			y: Number(el.dataset.revealY ?? 40),
			delay: Number(el.dataset.revealDelay ?? 0),
			duration: 0.8,
			ease: 'power3.out',
			scrollTrigger: {
				trigger: el,
				start: 'top 85%',
				once: true,
			},
		});
	});
}

/** Staggered reveal for the direct children of elements marked with `data-reveal-group`. */
function revealGroups() {
	gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
		gsap.from(group.children, {
			autoAlpha: 0,
			y: 32,
			duration: 0.7,
			ease: 'power3.out',
			stagger: 0.08,
			scrollTrigger: {
				trigger: group,
				start: 'top 85%',
				once: true,
			},
		});
	});
}

/** Fills the timeline connectors (`data-progress-line`) as each step scrolls past. */
function progressLines() {
	gsap.utils.toArray<HTMLElement>('[data-progress-line]').forEach((line) => {
		gsap.fromTo(
			line,
			{ scaleY: 0 },
			{
				scaleY: 1,
				ease: 'none',
				scrollTrigger: {
					trigger: line.parentElement ?? line,
					start: 'top 60%',
					end: 'bottom 60%',
					scrub: true,
				},
			},
		);
	});
}

/** Marks the nav link of the section currently in the middle of the viewport. */
function scrollSpy() {
	const links = gsap.utils.toArray<HTMLAnchorElement>('[data-nav-link]');
	const ids = [...new Set(links.map((a) => a.hash.slice(1)))];

	const setActive = (id: string) => {
		links.forEach((a) => {
			const active = a.hash === `#${id}`;
			a.toggleAttribute('data-active', active);
			if (active) a.setAttribute('aria-current', 'true');
			else a.removeAttribute('aria-current');
		});
	};

	ids.forEach((id) => {
		const section = document.getElementById(id);
		if (!section) return;
		ScrollTrigger.create({
			trigger: section,
			start: 'top center',
			end: 'bottom center',
			onToggle: (self) => self.isActive && setActive(id),
		});
	});
}

export function initScrollAnimations() {
	scrollSpy();

	gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
		heroIntro();
		parallax();
		reveal();
		revealGroups();
		progressLines();
	});
}

export { gsap, ScrollTrigger };
