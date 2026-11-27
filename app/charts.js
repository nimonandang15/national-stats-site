// NusaData — charts. One job: turn a year/value series into hand-rolled SVG.
// No chart library is vendored; every bar and line below is drawn here.

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(Math.round(v * 100) / 100);
  return ticks;
}

function fmtTick(v, decimals) {
  return decimals > 0 ? v.toFixed(decimals) : String(Math.round(v));
}

// Vertical bar chart. Negative values grow downward from the zero line.
export function barChart(series, opts) {
  const { width = 640, height = 300, decimals = 0, unit = '', highlightLast = false } = opts || {};
  const padL = 46, padR = 10, padT = 14, padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = series.map((d) => d.value);
  const max = Math.max(0, ...values);
  const min = Math.min(0, ...values);
  const range = max - min || 1;
  const y = (v) => padT + innerH - ((v - min) / range) * innerH;
  const zeroY = y(0);
  const slot = innerW / series.length;
  const barW = Math.min(46, slot * 0.62);
  const ticks = niceTicks(min, max, 4);
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart, ${series.length} years">`;
  for (const t of ticks) {
    svg += `<line class="grid-line" x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}"/>`;
    svg += `<text class="axis-label" x="${padL - 7}" y="${y(t) + 4}" text-anchor="end">${esc(fmtTick(t, decimals))}${unit}</text>`;
  }
  series.forEach((d, i) => {
    const x = padL + i * slot + (slot - barW) / 2;
    const top = Math.min(y(d.value), zeroY);
    const h = Math.max(1.5, Math.abs(y(d.value) - zeroY));
    const cls = d.value < 0 ? 'bar neg' : (highlightLast && i === series.length - 1 ? 'bar hot' : 'bar');
    svg += `<rect class="${cls}" x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3"/>`;
    svg += `<text class="bar-label" x="${(x + barW / 2).toFixed(1)}" y="${(top - 5).toFixed(1)}" text-anchor="middle">${esc(fmtTick(d.value, decimals))}</text>`;
    svg += `<text class="axis-label" x="${(x + barW / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle">${d.year}</text>`;
  });
  svg += `<line x1="${padL}" y1="${zeroY}" x2="${width - padR}" y2="${zeroY}" stroke="#9a9480" stroke-width="1"/>`;
  return svg + '</svg>';
}

// Line chart with a soft area fill and a dot on every point.
export function lineChart(series, opts) {
  const { width = 640, height = 300, decimals = 0, unit = '' } = opts || {};
  const padL = 46, padR = 16, padT = 16, padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = series.map((d) => d.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  const pad = (max - min || 1) * 0.18;
  min -= pad; max += pad;
  const x = (i) => padL + (i / (series.length - 1)) * innerW;
  const y = (v) => padT + innerH - ((v - min) / (max - min)) * innerH;
  const ticks = niceTicks(min, max, 4);
  const points = series.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart, ${series.length} years">`;
  for (const t of ticks) {
    svg += `<line class="grid-line" x1="${padL}" y1="${y(t)}" x2="${width - padR}" y2="${y(t)}"/>`;
    svg += `<text class="axis-label" x="${padL - 7}" y="${y(t) + 4}" text-anchor="end">${esc(fmtTick(t, decimals))}${unit}</text>`;
  }
  svg += `<polygon class="area-path" points="${padL},${y(min)} ${points} ${x(series.length - 1).toFixed(1)},${y(min)}"/>`;
  svg += `<polyline class="line-path" points="${points}"/>`;
  series.forEach((d, i) => {
    svg += `<circle class="dot" cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="4.5"/>`;
    svg += `<text class="bar-label" x="${x(i).toFixed(1)}" y="${(y(d.value) - 10).toFixed(1)}" text-anchor="middle">${esc(fmtTick(d.value, decimals))}</text>`;
    svg += `<text class="axis-label" x="${x(i).toFixed(1)}" y="${height - 10}" text-anchor="middle">${d.year}</text>`;
  });
  return svg + '</svg>';
}

// Horizontal comparison bars for the largest provinces.
export function provinceBars(provinces, count) {
  const top = [...provinces].sort((a, b) => b.pop - a.pop).slice(0, count);
  const max = top[0].pop;
  return top.map((p) => {
    const pct = ((p.pop / max) * 100).toFixed(1);
    return `<tr><td>${esc(p.name)}</td><td class="num">${p.pop.toFixed(1)}</td>`
      + `<td class="bar-cell"><span class="mini-bar" style="width:${pct}%"></span></td></tr>`;
  }).join('');
}
