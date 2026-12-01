function Moon({ sceneEl }) {
  return (
    <>
      <svg
        className="liquid-svg-filters"
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter
            id="liquid-glass-refraction"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.008 0.014"
              numOctaves="2"
              seed="5"
              result="noise"
            />
            <feGaussianBlur
              in="noise"
              stdDeviation="3"
              result="smoothNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="smoothNoise"
              scale="22"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="liquid-aura-backdrop" aria-hidden="true">
        <div className="liquid-plum-field" />
        <div className="liquid-coral-wave" />
        <div className="liquid-black-fold" />
        <div className="liquid-pink-glow" />
      </div>

      <div id="moon-content" ref={sceneEl} aria-hidden="true">
        <div className="liquid-parallax-black" data-depth="0.14" />
        <div className="liquid-parallax-coral" data-depth="0.22" />
      </div>
    </>
  );
}

export default Moon;
