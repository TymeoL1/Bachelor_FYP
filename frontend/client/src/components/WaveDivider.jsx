import React from 'react';

const WaveDivider = ({ color = "#0099ff", opacity = 1, className = "" }) => (
  <svg
    className={className}
    viewBox="0 0 1440 260"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
  >
    <path
      fill={color}
      fillOpacity={opacity}
      d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,186.7C672,181,768,203,864,202.7C960,203,1056,181,1152,160C1248,139,1344,117,1392,106.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
    />
  </svg>
)

export default WaveDivider;