import React, { useState, useEffect } from 'react';
import FadeInText from '../components/FadeInText';

const ImageSlider = ({ images, interval = 5000 }) => {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(false);
  const [textKey, setTextKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % images.length);
        setTextKey((prev) => prev + 1);
        setFade(false);
      }, 500);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  const handleManualChange = (newIndex) => {
    setFade(true);
    setTimeout(() => {
      setCurrent(newIndex);
      setTextKey((prev) => prev + 1);
      setFade(false);
    }, 500);
  };

  return (
    <div className="relative w-full h-[100vh] overflow-hidden">
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
          alt={`slide-${index}`}
        />
      ))}

      <div className={`absolute bottom-[35%] left-[10%] text-white transition-opacity duration-1000 ease-in-out ${fade ? 'opacity-0' : 'opacity-100'}`}>
        <FadeInText key={textKey + '-1'} delay={0}>
          <div className="text-lg md:text-6xl font-medium tracking-wide uppercase inline-block">
            Maynooth University
          </div>
        </FadeInText>
      </div>
      <div className={`absolute bottom-[32%] left-[10%] text-white transition-opacity duration-1000 ease-in-out ${fade ? 'opacity-0' : 'opacity-100'}`}>
        <FadeInText key={textKey + '-2'} delay={1000}>
          <div className="text-3xl font-normal ml-2 inline-block">
            Welcome to MU Second Hand Market
          </div>
        </FadeInText>
      </div>

      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white px-4 py-2 rounded"
        onClick={() => handleManualChange(current === 0 ? images.length - 1 : current - 1)}
      >
        &lt;
      </button>
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white px-4 py-2 rounded"
        onClick={() => handleManualChange(current === images.length - 1 ? 0 : current + 1)}
      >
        &gt;
      </button>
    </div>
  );
};

export default ImageSlider;