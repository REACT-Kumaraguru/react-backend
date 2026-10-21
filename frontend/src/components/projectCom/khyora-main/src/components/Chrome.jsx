import { useEffect, useRef } from 'react';
import { initKhyora } from '../khyora.motion.js';

function shouldShowIntro() {
  if (sessionStorage.getItem('khyora-intro-shown')) return false;
  sessionStorage.setItem('khyora-intro-shown', '1');
  return true;
}

/* Wraps every page: grain overlay, custom cursor, the one-time intro
   splash, and the motion layer's per-mount init/cleanup lifecycle. */
export default function Chrome({ children }) {
  const showIntroRef = useRef(null);
  if (showIntroRef.current === null) showIntroRef.current = shouldShowIntro();
  const showIntro = showIntroRef.current;

  useEffect(() => {
    const destroy = initKhyora();
    return destroy;
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true"></div>
      <div className="cursor" id="cursor" aria-hidden="true"><span className="cursor__label" id="cursorLabel"></span></div>

      {showIntro && (
        <div className="intro" id="intro" aria-hidden="true">
          <div className="intro__word" id="introWord"></div>
          <div className="intro__tag"><span>Redefining Everyday Hygiene Through Nature</span></div>
          <div className="intro__veil" id="introVeil"></div>
        </div>
      )}

      {children}
    </>
  );
}
