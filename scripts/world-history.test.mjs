import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { epochIdFor, groupPins } from '../src/components/worldHistoryAtlas.js';

test('the first 21 milestones keep their numbers across the 3200 BCE overlap', () => {
  const data = JSON.parse(readFileSync(new URL('../src/data/istoria-lumii.json', import.meta.url)));
  const items = data.items.slice(0, 21);
  assert.equal(items.length, 21);
  items.forEach((entry, index) => {
    assert.equal(entry.order, index + 1);
    const epoch = epochIdFor({ ...entry, chapterId: entry.chapter.id });
    assert.equal(epoch, index < 10 ? 'preistorie' : 'antichitate');
  });
});

test('each boundary starts the next era', () => {
  assert.deepEqual([475, 476, 1491, 1492, 1913, 1914].map(yearSort => epochIdFor({ yearSort })),
    ['antichitate', 'medievala', 'medievala', 'moderna', 'moderna', 'contemporana']);
});

test('close pins group across grid boundaries and separate on zoom', () => {
  const pins = [36, 40, 40, 90].map((sx, entry) => ({ sx, sy: 0, entry, isActive: entry === 1 }));
  const groups = groupPins(pins);
  assert.deepEqual(groups.map(g => g.members), [[1, 0, 2], [3]]);
  assert.equal(groups[0].sx, 40);
  const closeUp = groupPins(pins.map(pin => ({ ...pin, sx: pin.sx * 10 })));
  assert.deepEqual(closeUp.map(g => g.members), [[1, 2], [0], [3]]);
  assert.deepEqual(groupPins([]), []);
});
