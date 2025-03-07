import { useEffect, useRef } from 'react';

const FadeInText = ({ children, delay = 0 }) => {
    const ref = useRef();

    useEffect(() => {
        const timer = setTimeout(() => {
            ref.current.classList.remove('opacity-0');
            ref.current.classList.add('animate-fadeInOnce');
        }, delay);

        return () => clearTimeout(timer);
    }, [delay]);

    return (
        <div ref={ref} className="opacity-0">
            {children}
        </div>
    );
};

export default FadeInText;
