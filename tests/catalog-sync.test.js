'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const context = { window: {} };
vm.runInNewContext(fs.readFileSync(require.resolve('../assets/data.js'), 'utf8'), context);
const products = context.window.TQR_PRODUCTS;

assert.equal(products.length, 20, 'catalog mirrors all twenty public BlackSea listings');
assert.deepEqual(
  JSON.parse(JSON.stringify(products.map(product => product.name))),
  [
    'The Quiet Room — Complete Collection | 17 Luxury Digital Art Prints PNG PDF',
    'The Quiet Room — Magical Cats Set | 8 Fantasy Cat Digital Art Prints PNG PDF',
    'The Quiet Room — Christmas & Winter Set | 8 Festive Luxury Digital Art Prints PNG PDF',
    'Pink Bow Cat — Elegant Minimalist Cat Digital PNG Art PNG PDF',
    'Emerald Royal Tiger — Luxury Christmas Tiger Digital PNG Art PNG PDF',
    'Christmas Highland Cow — Festive Luxury Digital PNG Art PNG PDF',
    'Crystal Winter Deer — Luxury Christmas Digital PNG Art PDF PNG',
    'Grumpy Christmas Cat — Funny Holiday Digital PNG Art PNG PDF',
    'Pink Christmas Princess — Luxury Coquette Cat Digital PNG Art PNG PDF',
    'Golden Royal Panther — Luxury Christmas Digital PNG PDF',
    'Crystal Winter Fawn — Magical Ice Deer Digital PNG Art PNG PDF',
    'Christmas Little Fawn — Magical Holiday Deer PNG Design PNG PDF',
    'Autumn Spirit — Elegant Fox Wildlife Art Print PDF PNG',
    'Emerald Wings — Luxury Hummingbird & Botanical Digital PNG Art PNG PDF',
    'Arctic Phantom — Majestic Snow Leopard Wildlife Art PNG PDF',
    'White Wolf Digital Art Print PNG PDF',
    'Wild Blossom Tiger Cub — Enchanted Nature Digital Art Print PDF PNG',
    'Golden Butterfly Cat — Golden Elegance PNG PDF',
    'Rainbow Autumn Cat — Magical Fantasy Cat Digital PNG Art PNG PDF',
    'Enchanted Sunset Cat — Magical Fantasy Art Print PNG PDF',
  ],
  'all twenty display titles exactly match the BlackSea source order and punctuation'
);
assert.deepEqual(
  JSON.parse(JSON.stringify(products.map(({ id, slug, price }) => [id, slug, price]))),
  [
    ['complete-collection', 'fbmm', 19.49],
    ['magical-cats-set', 'umn', 15.59],
    ['christmas-winter-set', 'not', 13.99],
    ['pink-bow-cat', 'eso', 1.95],
    ['emerald-royal-tiger', 'fwj', 3.51],
    ['christmas-highland-cow', 'saru', 2.73],
    ['crystal-winter-deer', 'kgt', 2.99],
    ['grumpy-christmas-cat', 'sgh', 2.60],
    ['pink-christmas-princess', 'dlh', 2.99],
    ['golden-royal-panther', 'szb', 2.60],
    ['crystal-winter-fawn', 'jeg', 1.95],
    ['christmas-little-fawn', 'ech', 1.17],
    ['autumn-spirit', 'ayb', 1.56],
    ['emerald-wings', 'iqc', 1.30],
    ['arctic-phantom-xkw', 'xkw', 1.95],
    ['white-wolf', 'rldr', 2.35],
    ['baby-tiger', 'lek', 2.60],
    ['golden-butterfly-cat', 'ksi', 1.30],
    ['enchanted-rainbow-cat', 'oko', 1.95],
    ['cat-tree-dreams', 'xmv', 2.20],
  ],
  'catalog IDs, checkout slugs, source order, and prices match the storefront'
);
const panther = products.find(product => product.id === 'golden-royal-panther');
assert.ok(panther, 'Golden Royal Panther is present');
assert.equal(panther.cat, 'Wildlife', 'the animal print uses the Wildlife category');
assert.equal(panther.formats, 'PNG + PDF', 'the format label follows the BlackSea listing title');
assert.equal(panther.images.length, 4, 'the panther keeps all four source previews');
assert.equal(panther.img, panther.images[0], 'the first source preview is the card cover');
const collection = products.find(product => product.id === 'complete-collection');
assert.ok(collection, 'the Complete Collection set is present');
assert.equal(collection.slug, 'fbmm', 'the set keeps its BlackSea checkout slug');
assert.equal(collection.cat, 'Sets', 'the sets use their own Sets category');
assert.equal(collection.price, 19.49, 'the set price matches the storefront');
const wings = products.find(product => product.id === 'emerald-wings');
assert.ok(wings, 'Emerald Wings replaced the retired Arctic Phantom listing at slug iqc');
assert.equal(wings.slug, 'iqc', 'Emerald Wings keeps the iqc checkout slug');
const noH1 = ['golden-butterfly-cat', 'pink-bow-cat'];
for (const product of products) {
  assert.ok(Array.isArray(product.description) && product.description.length > 0,
    product.id + ' has a structured source description');
  assert.ok(product.description.every(block => block && ['h1', 'h2', 'h3', 'p', 'ul', 'ol'].includes(block.type)),
    product.id + ' description uses allowed source block types');
  assert.equal(product.description.some(block => block.type === 'h1'), !noH1.includes(product.id),
    product.id + ' preserves the source heading structure');
  assert.ok(typeof product.summary === 'string' && product.summary.trim() && product.summary.length <= 120,
    product.id + ' has a short subtitle for catalog cards');
}

const homepage = fs.readFileSync(require.resolve('../index.html'), 'utf8');
assert.match(homepage, /20 listings in PNG and PDF/, 'homepage metadata reports the current listing count');
assert.doesNotMatch(homepage, /5 designs/, 'homepage metadata no longer reports the stale count');
assert.match(homepage, /assets\/data\.js\?v=27/, 'homepage cache-busts the updated catalog data');
for (const value of ['Wildlife', 'Cats', 'Sets']) {
  assert.equal((homepage.match(new RegExp('value="' + value + '"', 'g')) || []).length, 2,
    value + ' remains available in desktop and mobile theme filters');
}

process.stdout.write('PASS twenty source products, prices, and descriptions\n');
