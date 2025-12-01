import React, { useEffect, useRef, useState } from 'react';
import '../styles/ScrollReveal.css';

const ScrollReveal = ({ children, animation = 'fade-up', delay = 0, duration = 0.6 }) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, []);

    const style = {
        transitionDuration: `${duration}s`,
        transitionDelay: `${delay}s`,
    };

    return (
        <div
            ref={ref}
            className={`scroll-reveal ${animation} ${isVisible ? 'visible' : ''}`}
            style={style}
        >
            {children}
        </div>
    );
};

export default ScrollReveal;
