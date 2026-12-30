+++
date = '2026-12-29T05:00:00+08:00'
draft = false
title = 'test'
tags = [""]
aiAssisted = true
+++
<style>
  .travel-globe-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    font-family: system-ui, -apple-system, sans-serif;
    color: #e5e7eb;
    margin: 24px 0;
  }
  .travel-globe-svg {
    width: 100%;
    max-width: 440px;
    height: auto;
    cursor: grab;
    user-select: none;
    touch-action: none;
  }
  .travel-globe-svg:active {
    cursor: grabbing;
  }
  .globe-sphere {
    fill: #0f172a;
    stroke: rgba(255, 255, 255, 0.16);
    stroke-width: 1;
  }
  .globe-graticule {
    fill: none;
    stroke: rgba(255, 255, 255, 0.08);
    stroke-width: 0.6;
  }
  .globe-country {
    fill: #1e293b;
    stroke: rgba(255, 255, 255, 0.2);
    stroke-width: 0.5;
    transition: fill 0.25s ease, filter 0.25s ease;
  }
  .globe-country.is-visited {
    fill: rgba(255, 138, 61, 0.22);
    stroke: rgba(255, 138, 61, 0.5);
  }
  .globe-country.is-active {
    fill: #ff8a3d;
    stroke: #ffbe3b;
    stroke-width: 1;
    filter: drop-shadow(0 0 8px rgba(255, 138, 61, 0.85));
  }
  .globe-pin {
    fill: #ffbe3b;
    stroke: #0f172a;
    stroke-width: 1.2;
    cursor: pointer;
    transition: fill 0.2s ease;
  }
  .globe-pin:hover,
  .globe-pin.is-active {
    fill: #fff;
    filter: drop-shadow(0 0 6px #ffbe3b);
  }
  .globe-label {
    font-size: 10.5px;
    fill: #f8fafc;
    pointer-events: none;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
  }
  .globe-tooltip {
    min-height: 22px;
    font-size: 0.85rem;
    opacity: 0.9;
    font-variant-numeric: tabular-nums;
    text-align: center;
  }
  .globe-chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px;
  }
  .globe-chip {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: #e5e7eb;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 0.78rem;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .globe-chip:hover,
  .globe-chip.is-active {
    background: rgba(255, 138, 61, 0.25);
    border-color: #ff8a3d;
    color: #fff;
  }
</style>

<div class="travel-globe-wrap">
  <svg id="travel-globe" class="travel-globe-svg" viewBox="0 0 420 420" aria-label="旅遊足跡地球儀"></svg>
  <div id="globe-tooltip" class="globe-tooltip">拖曳旋轉、滾輪縮放，點擊標點查看座標</div>
  <div id="globe-chips" class="globe-chips"></div>
</div>

<script src="https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js"></script>
<script>
  const places = [
    { city: "澎湖", year: 2018, country: "台灣", countryId: "158", coords: [119.5793, 23.5712] },
    { city: "京都", year: 2023, country: "日本", countryId: "392", coords: [135.7681, 35.0116] },
    { city: "金門", year: 2024, country: "台灣", countryId: "158", coords: [118.3186, 24.4368] },    
	{ city: "維也納", year: 2025, country: "奧地利", countryId: "040", coords: [16.3738, 48.2082] },
	{ city: "薩爾茲堡", year: 2025, country: "奧地利", countryId: "040", coords: [13.0550, 47.8095] },
  ];

  const width = 420;
  const height = 420;
  const baseScale = 185;
  const minScale = 120;
  const maxScale = 460;

  const svg = d3.select("#travel-globe");
  const tooltip = document.getElementById("globe-tooltip");
  const chipsEl = document.getElementById("globe-chips");

  const projection = d3.geoOrthographic()
    .scale(baseScale)
    .translate([width / 2, height / 2])
    .clipAngle(90)
    .rotate([-121, -24, 0]);

  const path = d3.geoPath(projection);
  const visitedIds = new Set(places.map((p) => p.countryId));
  let activeCountryId = null;
  let activeCity = null;

  const sphere = svg.append("circle")
    .attr("class", "globe-sphere")
    .attr("cx", width / 2)
    .attr("cy", height / 2)
    .attr("r", projection.scale());

  const graticule = d3.geoGraticule10();
  const graticulePath = svg.append("path")
    .datum(graticule)
    .attr("class", "globe-graticule");

  const countriesGroup = svg.append("g");
  const pinsGroup = svg.append("g");

  function formatCoord([lon, lat]) {
    const lonStr = `${Math.abs(lon).toFixed(4)}°${lon >= 0 ? "E" : "W"}`;
    const latStr = `${Math.abs(lat).toFixed(4)}°${lat >= 0 ? "N" : "S"}`;
    return `${latStr}, ${lonStr}`;
  }

  function formatPlaceText(p) {
    return `${p.year} ${p.city}（${p.country}）· ${formatCoord(p.coords)}`;
  }

  function isVisible(coords) {
    const center = projection.invert([width / 2, height / 2]);
    return center && d3.geoDistance(coords, center) < Math.PI / 2;
  }

  function updateHighlight() {
    countriesGroup.selectAll(".globe-country")
      .classed("is-active", (d) => d.id === activeCountryId);
    pinsGroup.selectAll(".globe-pin")
      .classed("is-active", (d) => d.city === activeCity);
    chipsEl.querySelectorAll(".globe-chip").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.city === activeCity);
    });
  }

  function focusPlace(place) {
    activeCountryId = place.countryId;
    activeCity = place.city;
    tooltip.textContent = formatPlaceText(place);
    updateHighlight();

    const targetRotate = [-place.coords[0], -place.coords[1], 0];
    d3.transition()
      .duration(650)
      .tween("rotate", () => {
        const r = d3.interpolate(projection.rotate(), targetRotate);
        return (t) => {
          projection.rotate(r(t));
          render();
        };
      });
  }

  function render() {
    sphere.attr("r", projection.scale());
    graticulePath.attr("d", path);
    countriesGroup.selectAll("path").attr("d", path);

    const pins = pinsGroup.selectAll("g.pin-node").data(places, (d) => d.city);
    const enter = pins.enter().append("g").attr("class", "pin-node");

    enter.append("circle")
      .attr("class", "globe-pin")
      .attr("r", 4.5)
      .on("mouseenter", (event, d) => {
        activeCountryId = d.countryId;
        activeCity = d.city;
        tooltip.textContent = formatPlaceText(d);
        updateHighlight();
      })
      .on("mouseleave", () => {
        activeCountryId = null;
        activeCity = null;
        tooltip.textContent = "拖曳旋轉、滾輪縮放；滑過或點擊標點查看座標";
        updateHighlight();
      })
      .on("click", (event, d) => focusPlace(d));

    enter.append("text")
      .attr("class", "globe-label")
      .attr("dx", 8)
      .attr("dy", 3)
      .text((d) => `${d.year} ${d.city}`);

    pins.merge(enter).each(function (d) {
      const visible = isVisible(d.coords);
      const pos = projection(d.coords);
      d3.select(this)
        .style("display", visible && pos ? null : "none")
        .attr("transform", pos ? `translate(${pos[0]},${pos[1]})` : null);
    });
  }

  places.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "globe-chip";
    btn.dataset.city = p.city;
    btn.textContent = `${p.year} ${p.city}`;
    btn.addEventListener("click", () => focusPlace(p));
    chipsEl.appendChild(btn);
  });

  d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json").then((world) => {
    const countries = topojson.feature(world, world.objects.countries).features;

    countriesGroup.selectAll("path")
      .data(countries)
      .enter()
      .append("path")
      .attr("class", (d) => `globe-country ${visitedIds.has(d.id) ? "is-visited" : ""}`)
      .attr("d", path);

    render();
  });

  // 拖曳旋轉
  const sensitivity = 0.35;
  svg.call(
    d3.drag().on("drag", (event) => {
      const rotate = projection.rotate();
      const k = baseScale / projection.scale();
      projection.rotate([
        rotate[0] + event.dx * sensitivity * k,
        Math.max(-85, Math.min(85, rotate[1] - event.dy * sensitivity * k)),
        rotate[2]
      ]);
      render();
    })
  );

  // 滾輪縮放（限制在 minScale ~ maxScale，避免放大後超出 SVG 邊界）
  svg.on("wheel", (event) => {
    event.preventDefault();
    const current = projection.scale();
    const factor = event.deltaY < 0 ? 1.12 : 0.89;
    const next = Math.max(minScale, Math.min(maxScale, current * factor));
    projection.scale(next);
    render();
  }, { passive: false });
</script>