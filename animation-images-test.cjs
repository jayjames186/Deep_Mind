const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, 'animation-images.js'), 'utf8');

(async () => {
  const {diagramLinks, attachDiagrams, diagrams} = await import('data:text/javascript;base64,' +
    Buffer.from(source + '\nexport {diagrams};').toString('base64'));
  assert.equal(Object.keys(diagrams).length, 197);
  const images = new Set(Object.values(diagrams));
  assert.equal(images.size, 168);
  for (const name of images) {
    assert.match(name, /^[a-z0-9-]+$/);
    const svg = fs.readFileSync(path.join(__dirname, 'animation', name + '.svg'), 'utf8');
    assert.match(svg, /^<svg /);
    assert.doesNotMatch(svg, /<script|href=|NaN|undefined/i);
  }

  const card = {front: ' Example ', back: 'Keep', frontImage: '', backImage: 'keep.png'};
  const sample = {title: 'One More Push 01', group: 'Animation', cards: [
    {...card}, {...card, frontImage: 'keep.jpg'}, {...card, front: 'Edited'}
  ]};
  const other = {...sample, group: 'Other'};
  const custom = {...structuredClone(sample), title: 'Custom'};
  const items = [sample, structuredClone(sample), other, custom];
  const expected = items.map(item => structuredClone(item));
  const links = new Map([['Example', 'example.svg']]);
  assert.equal((await diagramLinks(items)).size, 0);
  assert.equal(attachDiagrams(items, links), 2);
  assert.equal(attachDiagrams(items, links), 0);
  for (const s of expected.slice(0, 2)) s.cards[0].frontImage = 'example.svg';
  assert.deepEqual(items, expected);
  console.log('Animation images passed');
})().catch(error => { console.error(error); process.exitCode = 1; });
