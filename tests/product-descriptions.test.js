'use strict';

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const siteRoot = path.join(__dirname, '..');

const dataSource = fs.readFileSync(require.resolve('../assets/data.js'), 'utf8');
const mainSource = fs.readFileSync(require.resolve('../assets/main.js'), 'utf8');
const cssSource = fs.readFileSync(require.resolve('../assets/style.css'), 'utf8');

const dataContext = { window: {} };
vm.runInNewContext(dataSource, dataContext);
const products = dataContext.window.TQR_PRODUCTS;

const expected = {
  'complete-collection': { h1: 1, h2: 5, h3: 0, p: 3, ul: 3, li: 27, strong: 0, em: 0, br: 0, ol: 0 },
  'magical-cats-set': { h1: 1, h2: 5, h3: 0, p: 3, ul: 3, li: 17, strong: 0, em: 0, br: 0, ol: 0 },
  'christmas-winter-set': { h1: 1, h2: 5, h3: 0, p: 3, ul: 3, li: 17, strong: 0, em: 0, br: 0, ol: 0 },
  'pink-bow-cat': { h1: 0, h2: 6, h3: 0, p: 8, ul: 3, li: 23, strong: 4, em: 0, br: 0, ol: 0 },
  'emerald-royal-tiger': { h1: 1, h2: 6, h3: 0, p: 16, ul: 4, li: 31, strong: 21, em: 1, br: 0, ol: 0 },
  'christmas-highland-cow': { h1: 1, h2: 6, h3: 0, p: 16, ul: 3, li: 23, strong: 10, em: 0, br: 0, ol: 0 },
  'crystal-winter-deer': { h1: 1, h2: 6, h3: 0, p: 14, ul: 3, li: 21, strong: 9, em: 0, br: 0, ol: 0 },
  'grumpy-christmas-cat': { h1: 1, h2: 6, h3: 0, p: 11, ul: 3, li: 20, strong: 9, em: 1, br: 0, ol: 0 },
  'pink-christmas-princess': { h1: 1, h2: 6, h3: 0, p: 18, ul: 3, li: 26, strong: 13, em: 0, br: 0, ol: 0 },
  'golden-royal-panther': { h1: 1, h2: 6, h3: 0, p: 18, ul: 4, li: 31, strong: 22, em: 1, br: 0, ol: 0 },
  'crystal-winter-fawn': { h1: 1, h2: 6, h3: 0, p: 18, ul: 4, li: 30, strong: 20, em: 1, br: 0, ol: 0 },
  'christmas-little-fawn': { h1: 1, h2: 6, h3: 0, p: 18, ul: 4, li: 28, strong: 19, em: 1, br: 0, ol: 0 },
  'autumn-spirit': { h1: 1, h2: 5, h3: 1, p: 12, ul: 4, li: 22, strong: 16, em: 0, br: 0, ol: 0 },
  'emerald-wings': { h1: 1, h2: 6, h3: 0, p: 15, ul: 4, li: 32, strong: 21, em: 1, br: 0, ol: 0 },
  'arctic-phantom-xkw': { h1: 1, h2: 6, h3: 0, p: 16, ul: 3, li: 19, strong: 16, em: 1, br: 0, ol: 0 },
  'white-wolf': { h1: 1, h2: 6, h3: 0, p: 14, ul: 3, li: 16, strong: 14, em: 2, br: 0, ol: 0 },
  'baby-tiger': { h1: 1, h2: 6, h3: 0, p: 16, ul: 3, li: 20, strong: 16, em: 2, br: 0, ol: 0 },
  'golden-butterfly-cat': { h1: 0, h2: 6, h3: 0, p: 18, ul: 4, li: 29, strong: 20, em: 1, br: 0, ol: 0 },
  'enchanted-rainbow-cat': { h1: 1, h2: 6, h3: 0, p: 18, ul: 4, li: 29, strong: 20, em: 1, br: 0, ol: 0 },
  'cat-tree-dreams': { h1: 1, h2: 6, h3: 0, p: 16, ul: 3, li: 18, strong: 15, em: 2, br: 0, ol: 0 },
};

const expectedImages = {
  'complete-collection': [
    ['assets/img/complete-collection-1.webp', '6cfc12bbd27c2800815c00d983b93800734d904ea841cc6df054f2596904d12f'],
    ['assets/img/complete-collection-2.webp', 'b1f5878cd12781f9cdee89ed5b40fc01bd95c2118082efa672fadac231e622b9'],
    ['assets/img/complete-collection-3.webp', '25ed98236bd76be561a677b02f97f9d60c3054a535cfba35f25a2b27d11336ec'],
    ['assets/img/complete-collection-4.webp', '764168cad36ea30b8f06a8941d869c1bfb362bccb794b2a70ba92aeeed774435']
  ],
  'magical-cats-set': [
    ['assets/img/magical-cats-set-1.webp', 'e2fe899a02e17d44d73731bd3f401f7beb05e89af727ebfca117ef2a64aa1840'],
    ['assets/img/magical-cats-set-2.webp', '17c312d9cc3ac428b088d46ecacfb1c36b8d7a3422ea99cc3ada87c8f649784b'],
    ['assets/img/magical-cats-set-3.webp', 'd4d4819956d88baa96b7fbcd28d58a3b5a8a6248c5164ce551a781bfedca9283'],
    ['assets/img/magical-cats-set-4.webp', 'bd47e66ba4d28f559f282a7896215ae4d3432114e406cf987001fe98c4e56c0c'],
    ['assets/img/magical-cats-set-5.webp', '10859f0d4a8c44283f28c49e5fc5c787c4600655cc67db319b46e102ab6496e2'],
    ['assets/img/magical-cats-set-6.webp', 'fea7a333cea579b1672866e2ec6bb6f955ec1b91d14c94131c979049e55bbf49'],
    ['assets/img/magical-cats-set-7.webp', '80a7c1feb62933fc49fdb447238e9dae24fe53dfa91cb98bd0fcd51fa90b9e81'],
    ['assets/img/magical-cats-set-8.webp', '518ea4edbe0e0f2b7f07604dd54a08ad459632f815ab96d8fb54fb6b9a535fcf']
  ],
  'christmas-winter-set': [
    ['assets/img/christmas-winter-set-1.webp', '5ece985e45e09124ad37f373acf412f181bfe9c650fd5a9e0612ded23179eb46'],
    ['assets/img/christmas-winter-set-2.webp', 'e444a01e2b5bc54d5264653e11d744eb84e5fb5a866ab8c216d0660e34e91456'],
    ['assets/img/christmas-winter-set-3.webp', 'dfa7891fca3390a048b87910b6ed69cdd28542ddc156c0dee4be16eb1cc385b8'],
    ['assets/img/christmas-winter-set-4.webp', '2ed69568bc5642a38975f837ab3138557285ca986b1a49abdb7dbc097692b205'],
    ['assets/img/christmas-winter-set-5.webp', '669a29ffaac5bd67dc25daf06b135a7d9e82541856b0a031e8714a66ce981dc3'],
    ['assets/img/christmas-winter-set-6.webp', '80e42a50431ed85d13cb7a55c71b1dc587e649e662971481e8c281ce9261a030'],
    ['assets/img/christmas-winter-set-7.webp', 'bee4f936217115392b11954c6d010be69f4faa0b1fcbbd31c1d7ba0d27454fc3'],
    ['assets/img/christmas-winter-set-8.webp', '2dc215119d027e094518ef3605da7a7ab437329c4fb1a6e8e5279745cb95d351']
  ],
  'pink-bow-cat': [
    ['assets/img/pink-bow-cat-1.webp', '12f44d7a16152b9cd016e6cd299c79661d63e6024c461c98f76338cc277276d9'],
    ['assets/img/pink-bow-cat-2.webp', '1818a93f6520f1548af8a62fc89a16a26a446fadf482062846136c16de8e25f0'],
    ['assets/img/pink-bow-cat-3.webp', '17c312d9cc3ac428b088d46ecacfb1c36b8d7a3422ea99cc3ada87c8f649784b'],
    ['assets/img/pink-bow-cat-4.webp', '1751652e7d04aa44378c28d2b7e8b073b9f6917b23c232c6ffdfcb4d425c300f']
  ],
  'emerald-royal-tiger': [
    ['assets/img/emerald-royal-tiger-1.webp', 'dfa7891fca3390a048b87910b6ed69cdd28542ddc156c0dee4be16eb1cc385b8'],
    ['assets/img/emerald-royal-tiger-2.webp', '8b018f9bd5072934bc59e70f21299939a60e2c58f9012a99a9c248754474deeb'],
    ['assets/img/emerald-royal-tiger-3.webp', 'd4d4819956d88baa96b7fbcd28d58a3b5a8a6248c5164ce551a781bfedca9283']
  ],
  'christmas-highland-cow': [
    ['assets/img/christmas-highland-cow-1.webp', 'e444a01e2b5bc54d5264653e11d744eb84e5fb5a866ab8c216d0660e34e91456'],
    ['assets/img/christmas-highland-cow-2.webp', '95ef5c0df648127379242f11d5b5f08170fadcf1d99eae161d56be910f67fdde'],
    ['assets/img/christmas-highland-cow-3.webp', 'a93d279a10137ca2ba64b1033f45eaa69b334e9d324f96ecd7021c4ae5a37040']
  ],
  'crystal-winter-deer': [
    ['assets/img/crystal-winter-deer-1.webp', '2ed69568bc5642a38975f837ab3138557285ca986b1a49abdb7dbc097692b205'],
    ['assets/img/crystal-winter-deer-2.webp', '1419b1c4dfe611cff0e3dfef6e51d51be2e50e3205e24b425aeea44c4c164f09'],
    ['assets/img/crystal-winter-deer-3.webp', 'be1ade6658aec51139dec982e03822714fb8e7e3796a8c907cfe7f41412d2f44']
  ],
  'grumpy-christmas-cat': [
    ['assets/img/grumpy-christmas-cat-1.webp', '669a29ffaac5bd67dc25daf06b135a7d9e82541856b0a031e8714a66ce981dc3'],
    ['assets/img/grumpy-christmas-cat-2.webp', 'bd47e66ba4d28f559f282a7896215ae4d3432114e406cf987001fe98c4e56c0c'],
    ['assets/img/grumpy-christmas-cat-3.webp', '17f5fdd0baa845c75a1e5b88e1e435046efe436887c65cddab58d61fdb48fe52']
  ],
  'pink-christmas-princess': [
    ['assets/img/pink-christmas-princess-1.webp', '5ece985e45e09124ad37f373acf412f181bfe9c650fd5a9e0612ded23179eb46'],
    ['assets/img/pink-christmas-princess-2.webp', 'bb9733b2fcf0ae0ee99f7c3f1f5a3706ff9915e0b997b9a701a8aaed7631f2c7'],
    ['assets/img/pink-christmas-princess-3.webp', '10859f0d4a8c44283f28c49e5fc5c787c4600655cc67db319b46e102ab6496e2'],
    ['assets/img/pink-christmas-princess-4.webp', '3e431a2bbf262a620646acbaa61fb5ec5b235a36549b4d45c7ff54599719ec59']
  ],
  'golden-royal-panther': [
    ['assets/img/golden-royal-panther-1.webp', '7ed3cfd35f6c48bab86d2ae3ca74f12f4e7236f437f72153ea83ca7853b7ab41'],
    ['assets/img/golden-royal-panther-2.webp', '58dacc722a08929417afc3d500d0ad577213fc9cc0c1cced8277bdd8054a3455'],
    ['assets/img/golden-royal-panther-3.webp', 'db2427767766f9d30a661b39fa516623c898908766dece5c3dc89bac7d82d7f4'],
    ['assets/img/golden-royal-panther-4.webp', 'cc8f3bd8062cc840b039cb0afb98d9c61bd23f1230608751bd7f471300cff064']
  ],
  'crystal-winter-fawn': [
    ['assets/img/crystal-winter-fawn-1.webp', '9f37f6ad0c82d62a8f80a3e0fa44305e7067bf7e9344dd2b9d54e39c2ec8a5e0'],
    ['assets/img/crystal-winter-fawn-4.webp', '9d0759d7d2b68aba67094fd270db88f33006f9b6c128cdcb3efa46feb9a5a809'],
    ['assets/img/crystal-winter-fawn-5.webp', '805b61ad5c7a5abb9bd3b4cc9510eae1f9400684da29c6864552be3dc3a60a35'],
    ['assets/img/crystal-winter-fawn-6.webp', 'd618a0bee0c21847451c739b9eba3e5af86e50ef569c309d6e78ceddb9c020a1']
  ],
  'christmas-little-fawn': [
    ['assets/img/christmas-little-fawn-1.webp', 'a147e6f1042e0260e4200159a8bec3620366ac24ebeaa6454ffcaf4b09d780a2'],
    ['assets/img/christmas-little-fawn-2.webp', '1cc10bcc130479a34ba289af3bd4b549fa241123f424ac8c93de65f0cb643c19'],
    ['assets/img/christmas-little-fawn-3.webp', '27173815e9f41ff8b4fe8b602ac321fb582ce4a2da7cd0e222fda41d8851b182'],
    ['assets/img/christmas-little-fawn-4.webp', '0e9df24f633cb910d8dbcf9f9895b4b402ddf7572720def547cb1ecf144025d2']
  ],
  'autumn-spirit': [
    ['assets/img/autumn-spirit-1.webp', '42df222ebcff9005107f011fbfa929fefa01a120e24c3abe84702e20d7d4640f'],
    ['assets/img/autumn-spirit-2.webp', 'd1558bca531cd46ca992a176a57c87fa079e740954ad5442eb8e0496e4c41921'],
    ['assets/img/autumn-spirit-3.webp', '6ac91f3f907d3ae2c919e592d566df9dfd37e0438157a7143682bc7ebfdc444e'],
    ['assets/img/autumn-spirit-4.webp', 'd98c0d487c32bddf237970d9b1577f794ec86ea5c11a71464b657b152d8f6707']
  ],
  'emerald-wings': [
    ['assets/img/emerald-wings-1.webp', 'e648f1a56222fbcdf3adaa59ca44fcce01f25fa11a1e03e3a22e4e442d77055b'],
    ['assets/img/emerald-wings-2.webp', '50bf9cf7a0ce5cc801f3eb410ebfbf35a7f14be18fe56ba7e8b82c8f40afed62'],
    ['assets/img/emerald-wings-3.webp', '5466dde5650a0929af88d13528f1119630e21d8a6798363a97b85f2e7edb62b8'],
    ['assets/img/emerald-wings-4.webp', '6f21a3efa30fd48c40fea1cf27245e77cd01373e0948f0d2435ec1fc8e66addd']
  ],
  'arctic-phantom-xkw': [
    ['assets/img/arctic-phantom-xkw-1.webp', 'edb178ddb2e83b590d1aaa9c0d3a3dada31f104baa18a8636e6de0648227faa6'],
    ['assets/img/arctic-phantom-xkw-2.webp', 'b540636e9005adc6288d6e3e1445784b56fa7bbc3d105e3c15050adef228b4c1'],
    ['assets/img/arctic-phantom-xkw-3.webp', 'b9d613645b43770f44641da17ec49185287ee1ee065db240d40be65417ee9388']
  ],
  'white-wolf': [
    ['assets/img/white-wolf.png', 'aa51c0bd4297c1b45aca27601a84d99a2a8e086f8340dd9184171ca655cf6fbf'],
    ['assets/img/white-wolf-2.jpg', '55790672aca97a5df21a13528920a4cd12ba04104c926268d3e5793e16e20d1e'],
    ['assets/img/white-wolf-3.jpg', 'c6e5dad0b763095312caa08a5b8095ea101a8f62124c30b1f34c85b21b17c2d3'],
    ['assets/img/white-wolf-4.jpg', 'fb7e19a78636fe4c08fdb82bd73bab0a6506665c3f241a5dea2746549916d43f']
  ],
  'baby-tiger': [
    ['assets/img/baby-tiger.png', '3d804aeb9107c8d4bb5e7604a85708c1494d98bba33221371a1589641bffba25'],
    ['assets/img/baby-tiger-2.jpg', '4fdff020cad7db2d06dafe9968ae40c267679ac6413ae0d965a545e9c1d92d00'],
    ['assets/img/baby-tiger-3.jpg', 'b574e8e333203c9948422cd6cebe440ef2cbaf45a6fab62d82c75bd84cbe3b8c'],
    ['assets/img/baby-tiger-4.jpg', 'cb5455f21aba98a6b95130ff3be43c11063ac329bb2f196a562c2cc7191a828a']
  ],
  'golden-butterfly-cat': [
    ['assets/img/golden-butterfly-cat-1.webp', '039eacb3bdeb418da8da3aae2608d09544e3f703c419a4074f6a1b280589e3cf'],
    ['assets/img/golden-butterfly-cat-2.jpg', 'dee06a3e81db4d4404cefe8aca4832b6ede37280d1441afefa52429fc44ba0f1'],
    ['assets/img/golden-butterfly-cat-3.jpg', '0577bfeb48ccddb3cde4edc06b8056e50ca68e7da90093278ce1d2f50e360660']
  ],
  'enchanted-rainbow-cat': [
    ['assets/img/rainbow-autumn-cat-1.webp', '90d422eff842a0ab1d589cb02ecc1243f4c46f6c2447bcccf7600de15d6f6f94'],
    ['assets/img/rainbow-autumn-cat-2.webp', '3d76c4a83a2bcc085abcd9dbe0266321dbd260893e216291bd97fa2c1da9002a'],
    ['assets/img/rainbow-autumn-cat-3.webp', '0f94532d191c8648b630f03982232bd0334b2694a1ac014ab6e8d7a58950a47f']
  ],
  'cat-tree-dreams': [
    ['assets/img/cat-tree-dreams.jpg', 'ef03ec0a0fdb3cc9e7daedf6398fcfefaf428c7cf648e55d079755a1bed5438b'],
    ['assets/img/cat-tree-dreams-2.jpg', '742bfa716e571d5186532727e86294d20565064ba665127680d1f283754bfa6d'],
    ['assets/img/cat-tree-dreams-3.jpg', '64a81af1b69726443470abb51222d542bba1074ae9673b5b4744f85bd41394d9']
  ],
};

const sourceSignals = {
  'complete-collection': ['WHAT\'S INSIDE', '✨ DESIGN HIGHLIGHTS', '📁 DIGITAL FILE SPECIFICATIONS', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY'],
  'magical-cats-set': ['WHAT\'S INSIDE', '✨ DESIGN HIGHLIGHTS', '📁 DIGITAL FILE SPECIFICATIONS', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Download, print on matte paper or cardstock, and frame. Print in any size you like.'],
  'christmas-winter-set': ['WHAT\'S INSIDE', '✨ DESIGN HIGHLIGHTS', '📁 DIGITAL FILE SPECIFICATIONS', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Download, print on matte paper or cardstock, and frame. Print in any size you like.'],
  'pink-bow-cat': ['Design Highlights', 'Perfect For', 'Digital File Specifications', 'Important Information', 'Pink Bow Cat — A Little Elegance, A Little Love, A Lot of Charm.'],
  'emerald-royal-tiger': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Emerald Royal Tiger — Royal Strength. Emerald Elegance. Christmas Magic.', 'File Format: PNG'],
  'christmas-highland-cow': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Christmas Highland Cow — A Little Fluff, A Little Luxury, A Lot of Christmas Magic.', 'File Format: PNG'],
  'crystal-winter-deer': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Crystal Winter Deer — Where Winter Magic Meets Royal Elegance.'],
  'grumpy-christmas-cat': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Grumpy Christmas Cat — Too Fluffy to Be Festive!'],
  'pink-christmas-princess': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Pink Christmas Princess — A Little Luxury, A Little Magic, A Perfect Christmas.', 'File Format: PNG'],
  'golden-royal-panther': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Golden Royal Panther — Where Wild Power Meets Christmas Luxury.', 'File Format: PNG'],
  'crystal-winter-fawn': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Crystal Winter Fawn — Where Winter Magic Comes to Life.', 'File Format: PNG'],
  'christmas-little-fawn': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL DOWNLOAD ONLY', 'Christmas Little Fawn — A Little Magic, A Lot of Christmas Joy!', 'File Format: PNG'],
  'autumn-spirit': ['✨ Design Features', '👕 Suggested Uses', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL DOWNLOAD ONLY', 'Autumn Spirit — Where wild beauty meets autumn magic.'],
  'emerald-wings': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Emerald Wings — The Art of Nature in Motion.', 'File Format: PNG'],
  'arctic-phantom-xkw': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Arctic Phantom — Silent strength. Untamed beauty.'],
  'white-wolf': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Arctic Spirit — The untamed beauty of the wild.'],
  'baby-tiger': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Wild at heart. Beautiful by nature.'],
  'golden-butterfly-cat': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Golden Butterfly Cat — Where Elegance Meets Magic.', 'File Format: PNG'],
  'enchanted-rainbow-cat': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'Rainbow Autumn Cat — Where Autumn Colors Meet Feline Magic.', 'File Format: PNG'],
  'cat-tree-dreams': ['✨ Design Highlights', '👕 Suggested Applications', '📐 Digital File Specifications', '⚠️ IMPORTANT — DIGITAL PRODUCT ONLY', 'A little magic. A world of color. An extraordinary spirit.'],
};

function makeElement() {
  return {
    innerHTML: '',
    textContent: '',
    value: '',
    style: {},
    listeners: {},
    attributes: {},
    classList: {
      add() {},
      remove() {},
      contains() { return false; },
      toggle() { return false; }
    },
    addEventListener(type, fn) { this.listeners[type] = fn; },
    setAttribute(name, value) { this.attributes[name] = String(value); },
    getAttribute(name) { return this.attributes[name] || null; },
    querySelector() { return null; },
    querySelectorAll() { return []; }
  };
}

function renderProduct(id, list) {
  const page = makeElement();
  const document = {
    body: makeElement(),
    title: '',
    listeners: {},
    getElementById(elementId) { return elementId === 'product-page' ? page : null; },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    addEventListener(type, fn) { this.listeners[type] = fn; }
  };
  const window = {
    TQR_PRODUCTS: list,
    location: new URL('https://eugene55555.github.io/the-quiet-room/product.html?id=' + encodeURIComponent(id)),
    pageYOffset: 0,
    localStorage: { removeItem() {} },
    addEventListener() {},
    requestAnimationFrame(fn) { fn(); }
  };

  vm.runInNewContext(mainSource, {
    window,
    document,
    URL,
    URLSearchParams,
    Date,
    Number,
    Math,
    Object,
    Array,
    String
  });
  document.listeners.DOMContentLoaded();
  return page.innerHTML;
}

function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/'/g, '&#39;');
}

function visibleText(html) {
  return html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function inlineText(nodes) {
  return (Array.isArray(nodes) ? nodes : [])
    .map(node => node && (node.t === 'br' ? ' ' : node.v))
    .filter(Boolean)
    .join('');
}

function blockTexts(blocks) {
  return blocks.map(block => Array.isArray(block.items)
    ? block.items.map(inlineText).join(' ')
    : inlineText(block.content));
}

function counts(blocks) {
  const result = { h1: 0, h2: 0, h3: 0, p: 0, ul: 0, ol: 0, li: 0, strong: 0, em: 0, br: 0 };
  for (const block of blocks) {
    if (result[block.type] !== undefined) result[block.type] += 1;
    const walk = nodes => (Array.isArray(nodes) ? nodes : []).forEach(node => {
      if (node && result[node.t] !== undefined) result[node.t] += 1;
    });
    if (Array.isArray(block.items)) {
      result.li += block.items.length;
      block.items.forEach(walk);
    } else {
      walk(block.content);
    }
  }
  return result;
}

assert.equal(products.length, 20, 'catalog has twenty source products');

for (const product of products) {
  assert.ok(Array.isArray(product.description) && product.description.length > 0,
    product.id + ' has a structured description');
  assert.equal(typeof product.description[0], 'object', product.id + ' description is structured, not plain strings');
  for (const block of product.description) {
    assert.ok(['h1', 'h2', 'h3', 'p', 'ul', 'ol'].includes(block.type),
      product.id + ' description uses only allowed block types');
    const nodes = Array.isArray(block.items) ? block.items.flat() : block.content;
    for (const node of nodes || []) {
      assert.ok(['text', 'strong', 'em', 'br'].includes(node.t),
        product.id + ' description inline nodes use only text, strong, em, br');
      if (node.t !== 'br') assert.equal(typeof node.v, 'string', product.id + ' inline node has text');
    }
  }

  assert.deepEqual(counts(product.description), expected[product.id],
    product.id + ' description preserves the full source structure');
  const texts = blockTexts(product.description);
  const allText = texts.join(' ');
  for (const signal of sourceSignals[product.id]) {
    assert.ok(allText.includes(signal), product.id + ' description includes source text: ' + signal.slice(0, 40));
  }

  const gallery = expectedImages[product.id];
  assert.deepEqual(JSON.parse(JSON.stringify(product.images)), gallery.map(item => item[0]),
    product.id + ' keeps every source image in source order');
  assert.equal(product.img, gallery[0][0], product.id + ' uses the first source image as its cover');
  for (const [asset, hash] of gallery) {
    const actual = crypto.createHash('sha256').update(fs.readFileSync(path.join(siteRoot, asset))).digest('hex');
    assert.equal(actual, hash, product.id + ' image bytes match the source asset ' + asset);
  }

  const markup = renderProduct(product.id, products);
  const detailMarkup = markup.split('<section class="product-related">')[0];
  assert.match(detailMarkup, new RegExp('<img id="product-main-image"[^>]*src="' + gallery[0][0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"'),
    product.id + ' detail page opens on the first source image');
  const thumbSources = [...detailMarkup.matchAll(/<button[^>]*class="product-thumb[^"]*"[^>]*>[\s\S]*?<img src="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(thumbSources, gallery.map(item => item[0]),
    product.id + ' detail page exposes every source image as a thumbnail');
  assert.equal((detailMarkup.match(/class="product-dot(?: is-active)?"/g) || []).length, gallery.length,
    product.id + ' detail page has one gallery dot per source image');
  assert.match(detailMarkup, new RegExp('data-gallery-count="' + gallery.length + '"'),
    product.id + ' gallery count matches the source image count');
  const description = markup.match(/<div class="product-desc">([\s\S]*?)<\/div>\s*<ul class="product-feats">/);
  assert.ok(description, product.id + ' detail page renders a description block');
  const section = description[1];

  assert.equal((section.match(/<h1>/g) || []).length, expected[product.id].h1,
    product.id + ' detail page renders source h1');
  assert.equal((section.match(/<h2>/g) || []).length, expected[product.id].h2,
    product.id + ' detail page renders source h2 headings');
  assert.equal((section.match(/<p>/g) || []).length, expected[product.id].p,
    product.id + ' detail page renders every source paragraph');
  assert.equal((section.match(/<ul>/g) || []).length, expected[product.id].ul,
    product.id + ' detail page renders every source list');
  assert.equal((section.match(/<li>/g) || []).length, expected[product.id].li,
    product.id + ' detail page renders every source list item');
  assert.equal((section.match(/<strong>/g) || []).length, expected[product.id].strong,
    product.id + ' detail page renders source bold text');
  assert.equal((section.match(/<em>/g) || []).length, expected[product.id].em,
    product.id + ' detail page renders source italic text');
  assert.equal((section.match(/<br>/g) || []).length, expected[product.id].br,
    product.id + ' detail page renders source line breaks');
  assert.doesNotMatch(section, /Buy once and print as often as you like/,
    product.id + ' detail page does not append text missing from the source');

  const renderedText = visibleText(section);
  for (const signal of sourceSignals[product.id]) {
    assert.ok(renderedText.includes(signal), product.id + ' rendered detail includes: ' + signal.slice(0, 40));
  }
}

const payload = {
  id: 'xss-test', slug: 'xss', name: 'XSS Test', cat: 'Test',
  img: 'assets/img/white-wolf.png', images: ['assets/img/white-wolf.png'],
  formats: 'PNG', price: 1, order: 99, summary: 'Short subtitle.',
  description: [
    { type: 'h2', content: [{ t: 'text', v: '<img src=x onerror=alert(1)>' }] },
    { type: 'p', content: [
      { t: 'strong', v: '<script>alert(1)</script>' },
      { t: 'text', v: ' safe' },
      { t: 'br' },
      { t: 'em', v: '<b>bold</b>' }
    ] },
    { type: 'ul', items: [[{ t: 'text', v: '<svg onload=alert(1)>' }]] },
    { type: 'script', content: [{ t: 'text', v: 'alert(1)' }] },
    { type: 'p', content: [{ t: 'text', v: '<a href="javascript:alert(1)">x</a>' }] }
  ]
};
products.push(payload);
const xssMarkup = renderProduct('xss-test', products);
products.pop();

assert.doesNotMatch(xssMarkup, /<script/i, 'detail renderer never emits source-supplied scripts');
assert.doesNotMatch(xssMarkup, /<svg/i, 'detail renderer never emits source-supplied SVG');
assert.doesNotMatch(xssMarkup, /<img\b[^>]*onerror/i, 'detail renderer never emits source-supplied event handlers');
assert.doesNotMatch(xssMarkup, /<a\b[^>]*href="javascript:/i, 'detail renderer never emits source-supplied javascript URLs');
assert.match(xssMarkup, /&lt;img src=x onerror=alert\(1\)&gt;/, 'unknown text is escaped');
assert.match(xssMarkup, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/, 'script text is escaped inside allowed markup');
assert.match(xssMarkup, /&lt;b&gt;bold&lt;\/b&gt;/, 'inline text is escaped');
assert.match(xssMarkup, /&lt;svg onload=alert\(1\)&gt;/, 'list text is escaped');
assert.match(xssMarkup, /&lt;a href=&quot;javascript:alert\(1\)&quot;&gt;x&lt;\/a&gt;/, 'unsafe links remain text');

const productRules = [...cssSource.matchAll(/\.product-desc(?![-\w])[^{}]*\{([^}]*)\}/g)];
assert.ok(productRules.length > 0, 'detail description styling exists');
for (const rule of productRules) {
  const body = rule[1];
  assert.doesNotMatch(body, /display\s*:\s*none/i, 'detail description is not hidden');
  assert.doesNotMatch(body, /visibility\s*:\s*hidden/i, 'detail description is not hidden');
  assert.doesNotMatch(body, /max-height\s*:/i, 'detail description is not clamped');
  assert.doesNotMatch(body, /overflow\s*:\s*hidden/i, 'detail description is not clipped');
  assert.doesNotMatch(body, /(?:-webkit-)?line-clamp\s*:/i, 'detail description is not truncated');
}
for (const selector of ['.product-desc h2', '.product-desc p', '.product-desc ul', '.product-desc li', '.product-desc strong', '.product-desc em']) {
  assert.ok(cssSource.includes(selector), 'detail description styles ' + selector);
}

process.stdout.write('PASS twenty detail pages render complete structured source descriptions safely\n');
