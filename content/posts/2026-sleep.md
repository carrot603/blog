+++
date = '2026-12-29T15:00:00+08:00'
draft = false
title = '2026 Q4 就寢時間記錄'
tags = ["回顧"]
aiAssisted = true
+++
以下登記 2026-10-01 到 12-31 每天的就寢以及起床時間。其實我從五月底就開始記錄起床的時刻了，因為[早起](/posts/morning/)很爽。當然只有很早起來沒有用，能否準時睡覺更為重要，因為那會直接影響睡得好不好和夠不夠。雖然我大言不慚地在[自我介紹](/posts/about/)中，說自己都早睡早起，但偶爾還是會破功！除了外力因素，想做的事太多，陷入[作業興奮](/posts/time/)捨不得睡也是一個困擾。

以下用數線形式，整理每一天的睡覺時間。說也奇怪，「睡覺」這個詞本身包含了「睡」跟「覺」，睡就是……睡，覺是「醒」的意思；但我們只取前者的含意，因此它是一種偏義複詞。所以其實說「睡覺」就包括就寢和起床的意思，你看多簡潔有力，雖然一番解釋過後也不見得多簡潔。

可以看出每到週末我就容易晚睡，尤其遇到連假或回家的時候。而平常我和大家都存在著一定的時差。

<style>
  .sleep-log {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-family: system-ui, -apple-system, sans-serif;
    color: #e5e7eb;
  }
  .sleep-axis {
    display: grid;
    grid-template-columns: 84px 1fr;
    gap: 8px;
    font-size: 0.7rem;
    opacity: 0.65;
    font-variant-numeric: tabular-nums;
  }
  .sleep-axis-ticks {
    position: relative;
    height: 14px;
  }
  .sleep-axis-ticks span {
    position: absolute;
    transform: translateX(-50%);
  }
  .sleep-row {
    display: grid;
    grid-template-columns: 84px 1fr;
    align-items: center;
    gap: 8px;
    padding-top: 12px;
  }
  .sleep-row label {
    font-size: 0.75rem;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .sleep-track {
    position: relative;
    height: 6px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.14);
  }
  .sleep-track::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 999px;
    background: repeating-linear-gradient(
      to right,
      transparent 0 calc(25% - 1px),
      rgba(255, 255, 255, 0.22) calc(25% - 1px) 25%
    );
    pointer-events: none;
  }
  .sleep-marker {
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .sleep-marker-time {
    position: absolute;
    bottom: calc(100% + 1px);
    left: 50%;
    transform: translateX(-50%);
    font-size: 0.62rem;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    opacity: 0.9;
  }
  .sleep-marker svg {
    width: 14px;
    height: 14px;
    display: block;
    filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.65));
  }
</style>

<div class="sleep-log" id="sleep-log"></div>

<script>
  const entries = [
    { date: "10/01（四）", beds: [21.5], wake: 7.3333 },
    { date: "10/02（五）", beds: [22.5], wake: 7.0 },
    { date: "10/03（六）", beds: [22.0], wake: 4.8333 },
    { date: "10/04（日）", beds: [22.5], wake: 5.0833 },
    { date: "10/05（一）", beds: [22.0], wake: 4.6667 },
    { date: "10/06（二）", beds: [22.1667], wake: 5.0833 },
    { date: "10/07（三）", beds: [22.5], wake: 8.0 },
    { date: "10/08（四）", beds: [], wake: 6.1667 },
    { date: "10/09（五）", beds: [0.5, 21.5], wake: 7.5 },
    { date: "10/10（六）", beds: [21.3333], wake: 6.8333 },
    { date: "10/11（日）", beds: [23.0], wake: 4.5 },
    { date: "10/12（一）", beds: [21.5], wake: 6.0 },
    { date: "10/13（二）", beds: [22.6667], wake: 5.1667 },
    { date: "10/14（三）", beds: [21.5], wake: 5.0833 },
    { date: "10/15（四）", beds: [21.6667], wake: 4.6667 },
    { date: "10/16（五）", beds: [21.6667], wake: 5.1667 },
    { date: "10/17（六）", beds: [23.5], wake: 4.8333 },
    { date: "10/18（日）", beds: [21.6667], wake: 5.6667 },
    { date: "10/19（一）", beds: [22.5], wake: 5.1667 },
    { date: "10/20（二）", beds: [22.5], wake: 7.3333 },
    { date: "10/21（三）", beds: [22.0], wake: 5.0833 },
    { date: "10/22（四）", beds: [], wake: 5.0 },
    { date: "10/23（五）", beds: [0.5, 21.25], wake: 6.6667 },
    { date: "10/24（六）", beds: [22.0], wake: 7.3333 },
    { date: "10/25（日）", beds: [21.6667], wake: 6.1667 },
    { date: "10/26（一）", beds: [21.3333], wake: 5.3333 },
    { date: "10/27（二）", beds: [22.5], wake: 5.5 },
    { date: "10/28（三）", beds: [21.5], wake: 5.8333 },
    { date: "10/29（四）", beds: [23.0], wake: 5.0 },
    { date: "10/30（五）", beds: [23.5], wake: 6.1667 },
    { date: "10/31（六）", beds: [22.5], wake: 7.25 },
    { date: "11/01（日）", beds: [21.6667], wake: 4.6667 },
    { date: "11/02（一）", beds: [22.5], wake: 5.1667 },
    { date: "11/03（二）", beds: [22.0], wake: 4.6667 },
    { date: "11/04（三）", beds: [23.0], wake: 5.0 },
    { date: "11/05（四）", beds: [22.5], wake: 8.5 },
    { date: "11/06（五）", beds: [22.5], wake: 7.0 },
    { date: "11/07（六）", beds: [23.0], wake: 8.0 },
    { date: "11/08（日）", beds: [21.6667], wake: 8.0 },
    { date: "11/09（一）", beds: [22.0], wake: 8.0 },
    { date: "11/10（二）", beds: [22.6667], wake: 4.6667 },
    { date: "11/11（三）", beds: [22.5], wake: 5.1667 },
    { date: "11/12（四）", beds: [23.0], wake: 6.5 },
    { date: "11/13（五）", beds: [21.6667], wake: 7.0 },
    { date: "11/14（六）", beds: [23.5], wake: 5.1667 },
    { date: "11/15（日）", beds: [23.0], wake: 8.3333 },
    { date: "11/16（一）", beds: [22.8333], wake: 5.1667 },
    { date: "11/17（二）", beds: [22.5], wake: 5.1667 },
    { date: "11/18（三）", beds: [21.6667], wake: 8.5 },
    { date: "11/19（四）", beds: [], wake: 5.1667 },
    { date: "11/20（五）", beds: [0.0], wake: 8.3333 },
    { date: "11/21（六）", beds: [1.25], wake: 7.6667 },
    { date: "11/22（日）", beds: [1.5, 23.3333], wake: 8.8333 },
    { date: "11/23（一）", beds: [23.3333], wake: 8.6667 },
    { date: "11/24（二）", beds: [23.3333], wake: 5.5 },
    { date: "11/25（三）", beds: [23.3333], wake: 7.0 },
    { date: "11/26（四）", beds: [23.5], wake: 5.6667 },
    { date: "11/27（五）", beds: [23.5], wake: 5.6667 },
    { date: "11/28（六）", beds: [23.5], wake: 9.0 },
    { date: "11/29（日）", beds: [22.8333], wake: 7.0 },
    { date: "11/30（一）", beds: [22.0], wake: 6.5 },
    { date: "12/01（二）", beds: [22.0], wake: 5.6667 },
    { date: "12/02（三）", beds: [23.5], wake: 5.6667 },
    { date: "12/03（四）", beds: [], wake: 7.3333 },
    { date: "12/04（五）", beds: [0.0], wake: 7.6667 },
    { date: "12/05（六）", beds: [2.0, 23.5], wake: 5.5 },
    { date: "12/06（日）", beds: [23.5], wake: 7.3333 },
    { date: "12/07（一）", beds: [22.8333], wake: 5.8333 },
    { date: "12/08（二）", beds: [23.1667], wake: 5.1667 },
    { date: "12/09（三）", beds: [23.5], wake: 8.5 },
    { date: "12/10（四）", beds: [23.0], wake: 8.75 },
    { date: "12/11（五）", beds: [23.0], wake: 5.5 },
    { date: "12/12（六）", beds: [], wake: 8.0 },
    { date: "12/13（日）", beds: [0.0, 23.0], wake: 10.0 },
    { date: "12/14（一）", beds: [], wake: 8.1667 },
    { date: "12/15（二）", beds: [0.5, 23.0], wake: 7.1667 },
    { date: "12/16（三）", beds: [23.5], wake: 5.0833 },
    { date: "12/17（四）", beds: [], wake: 8.8333 },
    { date: "12/18（五）", beds: [0.0], wake: 6.1667 },
    { date: "12/19（六）", beds: [0.5], wake: 10.5 },
    { date: "12/20（日）", beds: [0.5], wake: 7.5 },
    { date: "12/21（一）", beds: [0.0, 22.5], wake: 6.5 },
    { date: "12/22（二）", beds: [22.0], wake: 5.8333 },
    { date: "12/23（三）", beds: [23.0], wake: 8.1667 },
    { date: "12/24（四）", beds: [23.0], wake: 5.5 },
    { date: "12/25（五）", beds: [21.5], wake: 5.0833 },
    { date: "12/26（六）", beds: [23.0], wake: 7.5 },
    { date: "12/27（日）", beds: [], wake: 9.0 },
    { date: "12/28（一）", beds: [3.0, 22.0], wake: 10.5 },

  ];

  const SUN_SVG = `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="#ffbe3b" />
      <g stroke="#ffbe3b" stroke-width="2" stroke-linecap="round">
        <line x1="12" y1="2.2" x2="12" y2="5.2" />
        <line x1="12" y1="18.8" x2="12" y2="21.8" />
        <line x1="2.2" y1="12" x2="5.2" y2="12" />
        <line x1="18.8" y1="12" x2="21.8" y2="12" />
        <line x1="5.1" y1="5.1" x2="7.2" y2="7.2" />
        <line x1="16.8" y1="16.8" x2="18.9" y2="18.9" />
        <line x1="18.9" y1="5.1" x2="16.8" y2="7.2" />
        <line x1="7.2" y1="16.8" x2="5.1" y2="18.9" />
      </g>
    </svg>
  `;

  const MOON_SVG = (id) => `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <mask id="${id}">
          <rect width="24" height="24" fill="white" />
          <circle cx="15.5" cy="9.5" r="7.5" fill="black" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="8" fill="#ff8a3d" mask="url(#${id})" />
    </svg>
  `;

  const toPct = (h) => (((h % 24) + 24) % 24 / 24) * 100;

  const toHM = (h) => {
    const norm = ((h % 24) + 24) % 24;
    const totalMin = Math.round(norm * 60) % (24 * 60);
    const hh = String(Math.floor(totalMin / 60)).padStart(2, "0");
    const mm = String(totalMin % 60).padStart(2, "0");
    return `${hh}:${mm}`;
  };

  const root = document.getElementById("sleep-log");

  const axis = document.createElement("div");
  axis.className = "sleep-axis";
  axis.innerHTML = `
    <span>日期</span>
    <div class="sleep-axis-ticks">
      <span style="left:0%">00</span>
      <span style="left:25%">06</span>
      <span style="left:50%">12</span>
      <span style="left:75%">18</span>
      <span style="left:97%">24</span>
    </div>
  `;
  root.appendChild(axis);

  entries.forEach(({ date, beds = [], wake }, idx) => {
    const row = document.createElement("div");
    row.className = "sleep-row";

    const label = document.createElement("label");
    label.textContent = date;

    const track = document.createElement("div");
    track.className = "sleep-track";
    const bedTip = beds.length ? beds.map(toHM).join("、") : "無";
    const wakeTip = wake == null ? "無" : toHM(wake);
    track.title = `就寢 ${bedTip} ／ 起床 ${wakeTip}`;

    const addMarker = (hour, svg, color, title) => {
      if (hour == null || Number.isNaN(hour)) return;
      const el = document.createElement("span");
      el.className = "sleep-marker";
      el.style.left = `${toPct(hour)}%`;
      el.title = title;
      el.innerHTML = `
        <span class="sleep-marker-time" style="color:${color}">${toHM(hour)}</span>
        ${svg}
      `;
      track.appendChild(el);
    };

    beds.forEach((bedHour, bIdx) => {
      addMarker(
        bedHour,
        MOON_SVG(`crescent-mask-${idx}-${bIdx}`),
        "#ff8a3d",
        `就寢 ${toHM(bedHour)}`
      );
    });
    addMarker(wake, SUN_SVG, "#ffbe3b", `起床 ${toHM(wake)}`);

    row.append(label, track);
    root.appendChild(row);
  });
</script>