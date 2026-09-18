import React from 'react';

const LogoLoader = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 32" fill="none" className="w-6">
      <circle
        cx="4" cy="16" r="4"
        className="fill-stone-500 animate-[logo-drop_1.5s_ease-in-out_infinite]"
        style={{ '--drop-distance': '4px', animationDelay: '0s' } as React.CSSProperties}
      />
      <circle
      cx="20" cy="8" r="4"
      className="fill-stone-500 animate-[logo-drop_1.5s_ease-in-out_infinite]"
      style={{ '--drop-distance': '16px', animationDelay: '0.1s' } as React.CSSProperties}
      />
      <circle
        cx="36" cy="4" r="4"
        className="fill-stone-500 animate-[logo-drop_1.5s_ease-in-out_infinite]"
        style={{ '--drop-distance': '24px', animationDelay: '0.2s' } as React.CSSProperties}
      />
      <circle
        cx="52" cy="8" r="4"
        className="fill-stone-500 animate-[logo-drop_1.5s_ease-in-out_infinite]"
        style={{ '--drop-distance': '16px', animationDelay: '0.3s' } as React.CSSProperties}
      />
      <circle
        cx="68" cy="16" r="4"
        className="fill-stone-500 animate-[logo-drop_1.5s_ease-in-out_infinite]"
        style={{ '--drop-distance': '4px', animationDelay: '0.4s' } as React.CSSProperties}
      />
      <circle
        cx="36" cy="22" r="6"
        className="fill-stone-500 animate-[logo-shrink_1.5s_ease-in-out_infinite]"
        style={{ animationDelay: '0.2s', transformOrigin: '36px 22px' } as React.CSSProperties}
      />
    </svg>
  );
};

export default LogoLoader;