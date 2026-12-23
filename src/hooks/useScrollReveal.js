
import { useEffect, useRef, useState } from "react";

export function useScrollReveal({
    threshold = 0.15,
    once = true,
    delay = 0,
} = {}) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);

                    if (once) {
                        observer.unobserve(element);
                    }
                } else if (!once) {
                    setIsVisible(false);
                }
            },
            { threshold }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [threshold, once]);

    return {
        ref,
        isVisible,
        style: {
            transitionDelay: `${delay}ms`,
        },
    };
}
