// The last Prehistory milestone shares a date with the first in Antiquity.
// Chapter membership resolves this overlap without changing historical dates.
export const epochs = [
  { id: 'preistorie', title: 'Preistoria', period: 'până în 3.200 î.Hr.', end: -3200 },
  { id: 'antichitate', title: 'Antichitatea', period: '3.200 î.Hr. – 476 d.Hr.', end: 476 },
  { id: 'medievala', title: 'Evul Mediu', period: '476 – 1492', end: 1492 },
  { id: 'moderna', title: 'Epoca Modernă', period: '1492 – 1914', end: 1914 },
  { id: 'contemporana', title: 'Epoca Contemporană', period: '1914 – prezent', end: Infinity }
];

export function epochIdFor(entry) {
  if (entry.chapterId === 'cap-1') return 'preistorie';
  return epochs.find((epoch) => entry.yearSort < epoch.end)?.id;
}

// Positions are CSS pixels on either the orthographic canvas or Leaflet.
// Anchor groups on actual sites, giving the selected site first choice.
export function groupPins(pins, spacing = 38) {
  const groups = [];
  const cells = new Map();
  const ordered = [...pins].sort((a, b) => Number(b.isActive) - Number(a.isActive));
  for (const pin of ordered) {
    const x = Math.floor(pin.sx / spacing);
    const y = Math.floor(pin.sy / spacing);
    let nearest;
    let distance = spacing;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const nearby = cells.get(`${x + dx}:${y + dy}`);
        if (!nearby) continue;
        for (const candidate of nearby) {
          const d = Math.hypot(pin.sx - candidate.sx, pin.sy - candidate.sy);
          if (d < distance) {
            nearest = candidate;
            distance = d;
          }
        }
      }
    }
    if (nearest) {
      nearest.members.push(pin.entry);
    } else {
      const group = { ...pin, members: [pin.entry] };
      const key = `${x}:${y}`;
      if (!cells.has(key)) cells.set(key, []);
      cells.get(key).push(group);
      groups.push(group);
    }
  }
  return groups;
}
