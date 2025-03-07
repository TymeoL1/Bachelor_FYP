import React, { useState, useEffect, useRef } from 'react';
import FadeInText from '../components/FadeInText';

const LoginTitile = ({ children, delay = 700 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div 
      ref={ref}
      className={`text-4xl font-bold text-center text-gray-800 tracking-widest drop-shadow-lg transition-opacity duration-1000 ease-in-out delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <FadeInText delay={delay}>{children}</FadeInText>
    </div>
  );
};

export default LoginTitile;