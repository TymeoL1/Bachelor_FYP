import React, { useState, useEffect, useRef } from 'react';
import FadeInText from '../components/FadeInText';

const LoginText = ({ children, delay = 1000 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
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
    <p
      ref={ref}
      className={`text-lg md:text-2xl text-gray-700 text-center transition-opacity duration-700 ease-in-out delay-${delay} ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <FadeInText delay={delay}>{children}</FadeInText>
    </p>
  );
};

export default LoginText;
