import React from 'react';
import FadeInText from '../components/FadeInText';

const LoginText = ({ children, delay = 700 }) => {
  return (
    <FadeInText delay={delay}>
      <p className="text-lg md:text-2xl text-gray-700 text-center animate-slideInDown">
        {children}
      </p>
    </FadeInText>
  );
};

export default LoginText;
