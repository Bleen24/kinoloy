import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { epochs, epochCover, epochIdFor, groupPins } from '../src/components/worldHistoryAtlas.js';

test('both 3200 BCE milestones start Early Antiquity regardless of chapter', () => {
  const data = JSON.parse(readFileSync(new URL('../src/data/istoria-lumii.json', import.meta.url)));
  const items = data.items.slice(0, 26);
  assert.equal(items.length, 26);
  items.forEach((entry, index) => {
    assert.equal(entry.order, index + 1);
    const epoch = epochIdFor({ ...entry, chapterId: entry.chapter.id });
    const expected = index < 9 ? 'preistorie' : index < 24 ? 'antichitate-timpurie' : 'antichitate-clasica';
    assert.equal(epoch, expected);
  });
});

test('Antiquity includes 3200 BCE through 476 CE, with 500 BCE starting the classical era', () => {
  const cases = [
    [-3201, 'preistorie'],
    [-3200, 'antichitate-timpurie'],
    [-501, 'antichitate-timpurie'],
    [-500, 'antichitate-clasica'],
    [476, 'antichitate-clasica'],
    [477, 'medievala'],
    [1491, 'medievala'],
    [1492, 'moderna'],
    [1913, 'moderna'],
    [1914, 'contemporana']
  ];
  for (const [yearSort, expected] of cases) {
    assert.equal(epochIdFor({ yearSort }), expected, String(yearSort));
  }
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

for (const [tabId, slug] of [
  ['toate', 'toate-epocile'],
  ['preistorie', 'preistoria'],
  ['antichitate-timpurie', 'antichitatea-timpurie'],
  ['antichitate-clasica', 'antichitatea-clasica'],
  ['medievala', 'evul-mediu'],
  ['moderna', 'epoca-moderna'],
  ['contemporana', 'epoca-contemporana']
]) {
  test(tabId + ' uses its own cover images and bilingual metadata', () => {
    const cover = JSON.parse(readFileSync(new URL('../src/data/istoria-lumii/hero-' + slug + '.json', import.meta.url)));
    const files = readdirSync(new URL('../public/istoria-lumii/images/', import.meta.url));
    for (const language of ['ro', 'en']) {
      const media = epochCover(tabId, files, { [cover.id]: cover }, language, 'Fallback');
      assert.equal(media.src, cover.media.src);
      assert.equal(media.dioramaSrc, cover.media.dioramaSrc);
      for (const key of ['alt', 'caption', 'dioramaAlt', 'dioramaCaption']) {
        assert.ok(media[key]);
        assert.equal(media[key], cover.media[language === 'en' ? key + 'En' : key]);
      }
    }
  });
}

test('each era accepts a complete pair without milestones and ignores partial pairs', () => {
  for (const { id, title } of epochs) {
    const photo = 'hero-' + id + '.webp';
    const model = 'hero-' + id + '-diorama.webp';
    for (const files of [[], [photo], [model]]) {
      assert.equal(epochCover(id, files, {}, 'ro', title), null);
    }
    const media = epochCover(id, [photo, model], {}, 'ro', title);
    assert.equal(media.src, './images/' + photo);
    assert.equal(media.dioramaSrc, './images/' + model);
    assert.equal(media.alt, title);
  }
});
