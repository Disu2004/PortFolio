import { useEffect } from 'react';

/**
 * Smooth scroll-reveal. Add className="rv" (optionally style={{ '--d': '120ms' }})
 * to any element inside the ref'd container and it fades/slides in once visible.
 */
export default function useReveal(ref) {
    useEffect(() => {
        const root = ref.current;
        if (!root) return;
        const items = root.querySelectorAll('.rv');
        if (!('IntersectionObserver' in window)) {
            items.forEach(el => el.classList.add('in'));
            return;
        }
        const io = new IntersectionObserver(
            entries => entries.forEach(en => {
                if (en.isIntersecting) {
                    en.target.classList.add('in');
                    io.unobserve(en.target);
                }
            }),
            { threshold: 0.05, rootMargin: '0px 0px -4% 0px' }
        );
        items.forEach(el => io.observe(el));
        return () => io.disconnect();
    }, [ref]);
}
