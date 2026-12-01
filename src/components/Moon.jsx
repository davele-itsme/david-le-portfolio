function Moon({ sceneEl, base = "/" }) {
  return (
    <div id="moon-content" ref={sceneEl}>
      <img
        src={`${base}moon-ring.png`}
        alt="Moon ring"
        data-depth="0.2"
        id="moon-ring"
      />
      <img src={`${base}stars.png`} alt="Stars" data-depth="0.1" id="stars" />
      <img src={`${base}moon.png`} alt="Moon" data-depth="0.2" id="moon" />
      <img
        src={`${base}clouds.png`}
        alt="Clouds"
        data-depth="0.3"
        id="clouds"
      />
      <h2 className="styled-h2" data-depth="0.05" id="portfolio">
        PORTFOLIO
      </h2>
    </div>
  );
}

export default Moon;
