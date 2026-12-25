// The first 16 bytes of SHA-256 of the trimmed question identify each diagram.
// This keeps the personal CSV, answers and set IDs off the public site.
const diagrams = {
  "825666361b62d092fc29f44517fb731c": "gesture-rhythm",
  "07a201c371ce4bd4848ac17ec7904efe": "winter-shiver",
  "26463aa5b5b3bf922e684893e57618dd": "standing-support",
  "066418652c0e9aebf04b2812ab348780": "wall-contact",
  "e9930686fe376f59799fdda3db33c9f2": "weight-shift",
  "3af32457185c210bcd137d829c20710c": "torso-twist",
  "4a5b77ddcf120df5cba88013bd879e5b": "arm-projection",
  "cc7468957ed3fc8ace07d8b0ae565b94": "sleeve-volume",
  "a7e1f1ed807b3e7205da0570a3b0c3f3": "proportion-study",
  "447734229685057c61b0b9e8752e8b9b": "arm-landmarks",
  "806c0dbd61be304e4384152c4a5a79e1": "push-spaces",
  "d92d3a43ef99c5aaa24b7cfe49e4e967": "silhouettes",
  "861057b7f046687f0e6ce06da894cf23": "profile-spacing",
  "e6e89681dfb09329bb8af313b39161b1": "coat-folds",
  "5d36f22f4bbbbc246e04035b3b55d0e7": "overlap-depth",
  "5ca2b407daac264a3459217d251537d4": "outline-study",
  "5179766936039f65b8357f34453dbfb3": "pencil-textures",
  "f87f5b2c98db07dbf491c5eebb29e075": "value-masses",
  "555d1bbe3989b09389708c6ffabe2455": "paint-gesture",
  "eebf17457e89c5d7d2ff5dfefe44e355": "snow-palette",
  "84b60a81bb9c6afa66fb625d48c2cf4c": "layer-offset",
  "57b6e953105edccf20568d850ce8a96f": "mitten-selection",
  "ef5939bbb017476b72d2f6f1ef801d8e": "vent-selection",
  "677adf8548b89f34e132c2cdadaf712d": "layer-angle",
  "71f941abf52502e7335a08751bc973d8": "selected-pixels",
  "b4a432e53561ecca3872d1a0c6160d50": "scarf-visibility",
  "b6dbd5666aa29fc3a50c5d7631b5551d": "jacket-pattern",
  "6aa53c6de294e834f04f0b27ec119d0d": "paint-coverage",
  "087bfbc458eaa1ec0488553eaed727e4": "tip-diameter",
  "51e95d6bf88f7bf238532c169478ec92": "mask-colors",
  "8e6f3681ae2efdcb00386afa08ef9b37": "texture-sample",
  "227a50bca97fa7602814f4d68b6c8859": "surface-repair",
  "64b980551190022e6cefe84daea69104": "tone-control",
  "45787875670c02a22a221d6e665a8da3": "heater-rescale",
  "0b0919bddafb4321b3b78805382972bb": "ink-over-paint",
  "afd0abe5bec8834dd5c07a4b63734f8e": "light-over-paint",
  "33940a20cb81b9351f1dede6ca844e8c": "pen-pressure",
  "650e414db5302311e7ced0b91dbef0f2": "layer-output",
  "1d6140cea4a018ea6acb4efbd363a3cc": "shelter-wide",
  "1f4cde007733ee34148298511c1a77cb": "push-framing",
  "1c3c054bff70df6fe0c87f2c41701238": "shrug-framing",
  "51d9416b81011a00ed7b84fb0931f48f": "button-detail",
  "18a9a4b41a2a9f706e67fb01ef24b45d": "gaze-cut",
  "d23a9e99f42a48512aa2fd39aefbdec2": "camera-axis",
  "d2a94e4916396e2e914fd685b9a096b2": "camera-path",
  "b3134f0b397496c40c7d1ebf823b5aca": "action-cut",
  "ae957204f81fa04e29e9e2f0e391fd5d": "horizontal-camera",
  "77281b6d51c7094d1b73ee63309d72e3": "vertical-camera",
  "09fb510d6605ea3969a0433fc052c173": "lens-distance",
  "724d3994e190b5f8c180993a5b6ce6f8": "look-room",
  "c89005c57d05164d97d24e815e2ee2f1": "upward-view",
  "0264daa1975cf6f7e3026ed3a45913c6": "board-beats",
  "b11d08406c57826271f26666f6379acc": "board-arrows",
  "22d68b2ffe2995ef49697ad0249a9ff7": "timed-panels",
  "f2ea21fa055aa4de7f81cee5a22c9baa": "panel-duration",
  "599b1f4c1d874e5dc0720437526a10a5": "indicator-hold",
  "a5d23954883f263808593102e9d2bad9": "layout-blocks",
  "86cbef7e6298bc97f572c3cadae41b50": "actor-scale",
  "42f402b600951a904c7c109227d61d9a": "eye-height",
  "a97fc595b3733b24c5fc85e2319d0873": "front-perspective",
  "a2c3265230638ee4f027ccbb840829b3": "corner-perspective",
  "d87da9fd4d7201bd684e0dad32c9cce6": "depth-layers",
  "b1612871f42bc48586342b5922bb9fd8": "modular-bays",
  "b105528556e3d73cdb8d1792d764eae2": "snow-distance",
  "988cdaaecb5547823940a5e1db4e5868": "tracks-in-snow",
  "a7f11c77b1bceb8044e8b5a381fffa40": "light-ratio",
  "0d30b9fef9a9d37ccc5d3a5c2716505c": "edge-light",
  "874b05f77078d6e6866626b017d2c708": "heater-light",
  "fd24b8fdf0f07864b2e435d248c16349": "emission-study",
  "7fc513a2c8aa1adc3d76cc266a937507": "shadow-edges",
  "b8dcc35d165d97f89eacf966e46bdc36": "reflection-width",
  "359ae7a2374f1bf77b624792c4999bba": "glass-reflections",
  "3a07ac89f704ad26e03688c0dcc24e7e": "lighting-variants",
  "baad19fdd4dc8914cc9f1202181d1dfb": "boot-ground",
  "24bd659421c5d814e88a0386dfc4015c": "mesh-components",
  "6c2f01b782a876f8d83a9225c915578e": "polygon-sides",
  "21cbe826e09662dbde0bce7b973736c9": "flow-around-opening",
  "40825115b5d592da5648c63be435773c": "extended-face",
  "c4b9525f20dc80334d589f327bf4bc11": "panel-border",
  "8f19f7fe16726ca736df43d6f5960a4f": "rounded-corners",
  "4b1a35491ae4686ffa9c4fdcea551a8b": "subdivision-cage",
  "a138a734fac0b3c20f9d54159f197e0b": "faceted-outline",
  "be188fb33b5c5406f8bc5de62a7f40f1": "face-directions",
  "57e0b7c53ee91c4656116e2cfd9d666f": "shared-edge",
  "aeb9abcd03644064d4b7360a9bce7108": "connecting-rims",
  "382aa9b3dffd52c506b2e634e8d75d3d": "point-merge",
  "caaaf1b12120f1725aa2bd1985b43783": "vent-cutter",
  "695484e22e7d5795c1046a8845580804": "surface-rebuild",
  "2ce38a8956d8f951f56449b4f6043730": "flat-pattern",
  "9b37d790a3ae4125c9bafce49e13d090": "cylinder-layout",
  "7fc45bfd4ec3cff67ce5e8d0ffb75dc4": "check-shape",
  "65f4f6ef27277529c44b3590c6842533": "check-scale",
  "3133ac24586b1be973ac0a21336e93aa": "island-gaps",
  "4bdf33a2e7d7c651ca780922ffc5a7ca": "relief-shading",
  "4710f4108893f44cd78ccb786de04d06": "object-and-mesh",
  "265d7987ca51b64b492a431f50f532c7": "mesh-components",
  "41707865ba502a5201632b42d725b019": "vertical-move",
  "9b0c77e89f0056196946d8a16287bcdf": "bench-turn",
  "978d23279009da017d175580212777a3": "width-scale",
  "fc9aaf0876de734b64bbeeb6804a676f": "primitives",
  "ca159d74480ed4876eb3ba8795b4ca88": "frame-selection",
  "07fb835a9063f6062312a7dbd5f6a3db": "view-directions",
  "65d79c713c5176d6c7561b91cb9557a6": "extended-face",
  "64805e76196be666f30c4cbd4093beb4": "panel-border",
  "d4708ea929d67f65ac27515dfdde0f2b": "rounded-corners",
  "afe89f53bdfebe446d6880db2ecd76c4": "edge-division",
  "e00be36b41701afb7154f7f4567be92d": "diagonal-cut",
  "411b871c572dcaa40f1074a4ae801c97": "point-merge",
  "9ae8779d8cd9a026ef26e804e4217d5b": "face-directions",
  "1696842a8443f05a2dae10947d2d811f": "bevel-widths",
  "a6abf7e43bd1048e1fb887509b1bff25": "shared-geometry",
  "eef34f12748e261966475462f025bfa4": "repeated-slats",
  "ba0539a9233c979fed88f576d6d0e646": "housing-halves",
  "c3da17f46397246465321b470faee82a": "canopy-section",
  "7c1c7f8456ccc7507ccf869436a5b22b": "flat-pattern",
  "67943f1708b5c509bfe4d74736cdb2f3": "property-key",
  "790d31871994d4d27828eb31d82d4500": "transform-tools",
  "a8d911c2c481c37287bb6d4995e7d6ba": "selection-box",
  "f1bdfa1efd4588859b66f94db5abb682": "scene-list",
  "8064eeb490a04ccc128603b2bf8895b8": "viewport-size",
  "a4f4c0d2ca3b7695b17836dc8f3d5943": "shaded-wire",
  "e1847db5badfce76d3486fe5a7298185": "frame-selection",
  "155fb047d84c7da8494c19897b01d9b1": "point-snap",
  "c4c166330c7a12cb8977567598fa19f7": "rotation-increments",
  "dfe07ca970def1a0300b891f802a4a49": "material-slots",
  "a6ad2b291d3e8142f513fa9ad3ac8d04": "render-options",
  "f3b30d63d56839392e8772c20d5e4bc5": "view-directions",
  "a2357bfb0e8ccc34daddb312c4f9fec8": "modifier-layers",
  "efca630f46d447849f0354107faec703": "component-levels",
  "d146876e990e5938f2784a9fed5764fb": "open-boundary",
  "2b0926441887fd95848a1631cf5b303e": "rounded-corners",
  "8ff615081f7a31918b33cbfb1fec7f20": "edge-division",
  "7ab6f59bcac72523dcc9f974285fa31e": "mesh-paths",
  "d9c4bfd4ff4ed0366e69464f198fe555": "canopy-section",
  "5049eda6d3a14d8cfe640ed57771aa35": "housing-halves",
  "a131e77b73ec4c9dbb3da702a07d4582": "subdivision-cage",
  "3a149a3cb6e251b3855e7446f843a58f": "flat-pattern",
  "56d25cc3433351cb81d2de212a50bc35": "shared-geometry",
  "f5bfe84754ae613083c1451bd7864504": "modifier-layers",
  "63713a6795f4005ea9344ef3b1dfe171": "hinge-pivot",
  "bf25aa0c15392534f65b7fe732913710": "parent-links",
  "894c55a5d702f3b84cf4945fe0c47134": "record-state",
  "a4e9c2a84743a9ff7fbe1854256ce817": "key-placement",
  "4da52b881372f1b9f16c1b67a9387a12": "curve-handles",
  "402cde9254ff80ec7b9c82f35467e42f": "joint-target",
  "351091b0699d463e74263cb5e3990a8b": "keyboard-focus",
  "79f02c7282cbede9ebc02be8ae00fc3f": "seconds-and-frames",
  "f1aef7b7beeea55bd51eff6e60c5afd1": "frame-range",
  "318058ed74f9870f49d60c29999f5ee1": "timed-positions",
  "195bac1e22be26e031c21d8134dcedf8": "successive-positions",
  "0172f4c4eb357ac793429050075947dc": "preparation-beat",
  "fe595ddbe963a2165ebcacec2b63b13f": "visual-focus",
  "2766201e9a7b1f3035204d196f79e6a0": "push-framing",
  "71c86a3e6184b218f7110fa94c48feb7": "compressed-coat",
  "16ed9a1d052e9d2677aea133066ca9a2": "scarf-drag",
  "fc2853929a6bfe481a46190cecb1f679": "scarf-drag",
  "7a3e7808e3ef6882a585e1b7a883a9b7": "warming-hands",
  "07345c597ffa4c84e89cfebcad72b0b1": "wrist-arc",
  "fb6c7bd92e010e138ad390670ef1dc99": "pose-keys",
  "1ef3bb8b68088644fc445e779154629f": "blocked-keys",
  "d25db19e85820845698da9c9b167130d": "position-segment",
  "0d90bd46aef7e0b04af2a2ddf3581f79": "curve-peak",
  "42e5894d28614481066a44209e8b05f7": "contact-drift",
  "d002842e4c6dd7922ddbc56daea6d029": "arm-rotations",
  "508acc3dcefb8d3004346382491887c5": "joint-target",
  "8a70f2790ecb69ee972a3a2df7ba0e76": "bend-plane",
  "7117d6b8828c5f269b536bb641789a80": "reach-limit",
  "1da0626d84478da8b5c4fae6e41f9dcb": "rig-alignment",
  "245271bfa8616a43973e0c4552c98f5c": "foot-registration",
  "b4aac2c2e14d1e24067ada0c3ecbe11c": "breathing-hold",
  "3f8fa8825f991c7eed08720dbb3b25f3": "playback-rate",
  "21a706d80f6a9560cced6c68b0360a34": "frame-files",
  "4775a8b6a2dbd494747dd276c7639b99": "clip-cut",
  "0b53f119a2ebe4236f2104ef623202ac": "gap-edit",
  "1c469376b12e46aa5d94e886bca38709": "shared-cut",
  "ed28bba6c88544ea6d985e2168082e9c": "bus-transition",
  "afd07bdb8bd9e465d3992b6c99559f78": "heater-transition",
  "46fdaba466f6af6ebf0a9b3631686a9b": "snow-window",
  "cbe6ed4d2428f7e10634e561511c7663": "transparent-region",
  "9c81933bba85b24cc9b4a4068604ee78": "parent-links",
  "ae8ab46c6acd445e1a3fa4a1b4d1ab39": "viewport-playback",
  "e78395a511bb755af3726c0c5fa2c24c": "movie-check",
  "75fcda573b07bc153d1d52eec7a37a0e": "two-camera-takes",
  "62bfe5235b72ec7a2edd50c913a0abb8": "gesture-rhythm",
  "f8ce8ecdd04fc2ab0493d109a3eb9d24": "silhouettes",
  "af59aceeb478a0226523ba10219385fb": "costume-sheet",
  "7872be26cbde26829936538577bb05e6": "lighting-variants",
  "c5ed6c4131204f70a09eb9140c529638": "story-strip",
  "458148eca7b5bcbfcf8bd0b466f13f9b": "timed-panels",
  "0e621842b31ed7b528635ab6ae5a5771": "layout-blocks",
  "4d676b6ecb231ed4c32bcd63c05063d5": "vented-housing",
  "27e0410980447087e1013ce166c4e8f9": "transfer-check",
  "4c1671b20a63a21a44e2e89e1c9c7e23": "check-scale",
  "975d1e5bf481d95bcce542819d9d4224": "pose-keys",
  "7befeb6ff2b9b9db0e7a4ae073c0399a": "rig-alignment",
  "6a8565e0ca8f31fd6907f00f9e8030d4": "sound-sync",
  "cebd5fa59052e1329ab1c19ca2b3e98b": "portfolio-panels"
};

function candidates(items) {
  return items.filter(s => s.group?.trim() === 'Animation' && /^One More Push (0[1-9]|10)\b/i.test(s.title));
}

export async function diagramLinks(items) {
  const questions = new Set();
  for (const set of candidates(items)) {
    for (const card of set.cards) {
      if (!card.frontImage && card.front) questions.add(card.front.trim());
    }
  }
  const links = new Map();
  const encoder = new TextEncoder();
  await Promise.all([...questions].map(async question => {
    const hash = await crypto.subtle.digest('SHA-256', encoder.encode(question));
    const key = Array.from(new Uint8Array(hash, 0, 16), byte => byte.toString(16).padStart(2, '0')).join('');
    if (diagrams[key]) links.set(question, 'https://jayjames186.github.io/Deep_Mind/animation/' + diagrams[key] + '.svg');
  }));
  return links;
}

// Recheck group membership and images on the latest IndexedDB copy. Copy
// changed cards so that sets sharing the original array stay independent.
export function attachDiagrams(items, links) {
  let count = 0;
  for (const set of candidates(items)) {
    set.cards = set.cards.map(card => {
      const link = links.get(card.front.trim());
      if (!link || card.frontImage) return card;
      count++;
      return {...card, frontImage: link};
    });
  }
  return count;
}

export async function illustrate(db, items) {
  const links = await diagramLinks(items);
  return new Promise((resolve, reject) => {
    const tx = db.transaction('library', 'readwrite');
    const store = tx.objectStore('library');
    const saved = store.get('sets');
    let count = 0;
    tx.oncomplete = () => resolve({items: saved.result, count});
    tx.onabort = () => reject(tx.error);
    saved.onsuccess = () => {
      count = attachDiagrams(saved.result, links);
      if (count) store.put(saved.result, 'sets');
    };
  });
}
