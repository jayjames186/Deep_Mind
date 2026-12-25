// The original import assigns fresh set IDs. Match the edition by group and title,
// and match cards by question so reordering never moves art to a different prompt.
const studioArtwork = (() => {
  const titles = new Set([
    "01 Drawing techniques",
    "02 3D modeling techniques",
    "03 Blender",
    "04 Photoshop",
    "05 3ds Max",
    "06 Animation principles",
    "07 Maya",
    "08 Toon Boom Harmony",
    "09 Krita",
    "10 After Effects",
    "11 Substance 3D Painter"
  ]);
  // Each illustration pairs its filename with a fingerprint of the original
  // embedded WebP. Only substitute those defaults or fill a blank image.
  const drawings = {
    "1xoxk43": ["drawing-01", "yyq6tn"],
    "1jus84w": ["drawing-02", "1ygfcdu"],
    "1958nhx": ["drawing-03", "1orzzgr"],
    "500xzu": ["drawing-04", "id17o8"],
    "b1e1l4": ["drawing-05", "f80a9b"],
    "1goagce": ["drawing-06", "14mqxqc"],
    "imo6ay": ["drawing-07", "h1aggo"],
    "1go2m3j": ["drawing-08", "u2072i"],
    "h5efdx": ["drawing-09", "1cgaca6"],
    "15ny2bt": ["drawing-10", "1hkxbvz"],
    "1aeh8i1": ["drawing-11", "1r21mjq"],
    "1ya0tgg": ["drawing-12", "1nipgcu"],
    "889nvi": ["drawing-13", "1249zie"],
    "gry796": ["drawing-14", "15znqon"],
    "5y6puj": ["drawing-15", "ffss31"],
    "c2izf7": ["drawing-16", "17kgqc3"],
    "myimhs": ["drawing-17", "1jl9rng"],
    "rnthrf": ["drawing-18", "1ahy5nt"],
    "nsln8i": ["drawing-19", "l1yp23"],
    "1929fho": ["drawing-20", "1m863co"],
    "1ghmvob": ["drawing-21", "13h6n76"],
    "1pmuz90": ["drawing-22", "2ke48m"],
    "4h6q0x": ["drawing-23", "1vczuhg"],
    "5yvvss": ["drawing-24", "112o0tu"],
    "1y13ye9": ["drawing-25", "hnzbht"],
    "1b6e8ai": ["drawing-26", "1jlnv17"],
    "l9fw8a": ["drawing-27", "30fd1f"],
    "1op9htn": ["drawing-28", "19ieug0"],
    "am1n9d": ["drawing-29", "inrs0j"],
    "wtv8td": ["drawing-30", "gqolt5"]
  };
  const modeling = {
    "6gw6q": ["modeling-01", "on31ng"],
    "1izssww": ["modeling-02", "3d9vkz"],
    "1n021z1": ["modeling-03", "19b2g"],
    "o0x9j5": ["modeling-04", "ffyq86"],
    "tjvntn": ["modeling-05", "1lqtlwe"],
    "1kp38fs": ["modeling-06", "iftvqg"],
    "1u31l7x": ["modeling-07", "1j80i5x"],
    "y403t8": ["modeling-08", "c0we77"],
    "x59utn": ["modeling-09", "72gn4n"],
    "1e1zw9r": ["modeling-10", "19r1u55"],
    "1n2xxfv": ["modeling-11", "824ikz"],
    "33la1k": ["modeling-12", "6tt7do"],
    "99m9h5": ["modeling-13", "1cptdpb"],
    "7gj01g": ["modeling-14", "1njzmif"],
    "1v4542": ["modeling-15", "tvr55u"],
    "w3gm2i": ["modeling-16", "1rlomzk"],
    "13ln7pk": ["modeling-17", "17cg93g"],
    "all6y3": ["modeling-18", "jxgltk"],
    "9tdp99": ["modeling-19", "1wfqyx0"],
    "6xkw2z": ["modeling-20", "1cvz09u"],
    "8womx2": ["modeling-21", "k6ffvv"],
    "15gg7zu": ["modeling-22", "44ueeq"],
    "1qfh4cv": ["modeling-23", "156mbrn"],
    "lduw2o": ["modeling-24", "11au5gj"],
    "18eof42": ["modeling-25", "n5aigg"],
    "49bxmj": ["modeling-26", "1391iad"],
    "3q77pv": ["modeling-27", "1vxsvjp"],
    "16lp7hk": ["modeling-28", "1ff5mit"],
    "4n40lo": ["modeling-29", "z7gqa5"],
    "5afztn": ["modeling-30", "igqp68"]
  };
  const blender = {
    "1p3b4xr": ["blender-01", "1wqjt9s"],
    "14xbjiv": ["blender-02", "sv9w2d"],
    "vj1ptm": ["blender-03", "1axwuzs"],
    "nykzdh": ["blender-04", "1mbp9ui"],
    "y08e95": ["blender-05", "q1sefn"],
    "7exvkz": ["blender-06", "zddbj9"],
    "tcn8ti": ["blender-07", "4yr7g3"],
    "nyovp0": ["blender-08", "1x440it"],
    "1q5lgnv": ["blender-09", "81jrhi"],
    "yuo6ir": ["blender-10", "10i9zep"],
    "1g5gdmr": ["blender-11", "1g1wydc"],
    "8q0796": ["blender-12", "ail0f0"],
    "glt0su": ["blender-13", "kxr82j"],
    "cgp4vh": ["blender-14", "1gftct9"],
    "cr2puv": ["blender-15", "1jce39g"],
    "15f1q71": ["blender-16", "wpumf2"],
    "e1c3ni": ["blender-17", "1szzn19"],
    "183ova8": ["blender-18", "cugetw"],
    "1j4y3ch": ["blender-19", "12b2mbb"],
    "ezpcl": ["blender-20", "q6bcoi"],
    "1izprrx": ["blender-21", "pmu2jl"],
    "uraqaj": ["blender-22", "1qr2fyg"],
    "5mozjm": ["blender-23", "16k6szq"],
    "fhyerw": ["blender-24", "7ik8ry"],
    "18seroi": ["blender-25", "mp3s27"],
    "17w5odm": ["blender-26", "muijx5"],
    "1kc5o6t": ["blender-27", "9q405i"],
    "1rhl0wy": ["blender-28", "1bo6q9g"],
    "1pa1zcb": ["blender-29", "eh2td0"],
    "1xmvmgb": ["blender-30", "j7o90l"]
  };
  const photoshop = {
    "190o1vo": ["photoshop-01", "nl5kh5"],
    "so85jo": ["photoshop-02", "n83th6"],
    "7d8bl8": ["photoshop-03", "9zrvdv"],
    "peax3m": ["photoshop-04", "1k9cv7v"],
    "8jsvdo": ["photoshop-05", "67fw8n"],
    "kzhq40": ["photoshop-06", "qsqi6u"],
    "102xk01": ["photoshop-07", "11xc6j9"],
    "bev0e": ["photoshop-08", "1i4wcca"],
    "4bq1s6": ["photoshop-09", "1snlj0m"],
    "16tmywp": ["photoshop-10", "cvwflg"],
    "gnjm2i": ["photoshop-11", "drm0rl"],
    "1hogmo5": ["photoshop-12", "1881ini"],
    "sekkck": ["photoshop-13", "w3l5h4"],
    "wmoyqf": ["photoshop-14", "zxfylx"],
    "1ncw19t": ["photoshop-15", "qqrf7t"],
    "19ivi6k": ["photoshop-16", "1a6bt1f"],
    "p13sq5": ["photoshop-17", "6gr4qx"],
    "z9cvmg": ["photoshop-18", "fqvfig"],
    "1v4db58": ["photoshop-19", "1st0wh6"],
    "lqcvtp": ["photoshop-20", "13nzuh"],
    "1onu1kg": ["photoshop-21", "1ty9po1"],
    "1vhrpcl": ["photoshop-22", "1xyaioc"],
    "10b3227": ["photoshop-23", "1inqdi9"],
    "1u9ly6d": ["photoshop-24", "1l3vo28"],
    "mqofyi": ["photoshop-25", "sf9r11"],
    "1kk76p6": ["photoshop-26", "1xt5pjw"],
    "1s48qx5": ["photoshop-27", "olhwgd"],
    "180m27z": ["photoshop-28", "1kziaon"],
    "bycdku": ["photoshop-29", "yzlqf9"],
    "cab5vw": ["photoshop-30", "fw4ur"]
  };
  const maxArt = {
    "1h1lb9v": ["max-01", "hs1olm"],
    "lzv2c0": ["max-02", "jjn468"],
    "175gvmm": ["max-03", "13gtst0"],
    "1fqww0a": ["max-04", "mct4pr"],
    "1nu74fl": ["max-05", "191yrtg"],
    "ov0u5h": ["max-06", "11wn4e7"],
    "10jv1jj": ["max-07", "wd4kwq"],
    "kuwims": ["max-08", "iod02j"],
    "1iksub0": ["max-09", "1bbwuno"],
    "1122lk1": ["max-10", "1qu8i72"],
    "14btn2i": ["max-11", "1ebty3i"],
    "o7e06j": ["max-12", "1mx410w"],
    "5bybkp": ["max-13", "1jkpqu9"],
    "z05dkr": ["max-14", "14hcmyu"],
    "18v69t8": ["max-15", "1ixm97k"],
    "1acoz57": ["max-16", "14xr97v"],
    "bmsu52": ["max-17", "1etf5mb"],
    "yd2t0w": ["max-18", "p0fnmk"],
    "1fnfo2y": ["max-19", "lp1i1v"],
    "1ip533h": ["max-20", "a79o9d"],
    "1lzd9lp": ["max-21", "1lti9eq"],
    "1ie3ae": ["max-22", "x8crrr"],
    "77760z": ["max-23", "g24trf"],
    "1sy6oqr": ["max-24", "35wme7"],
    "qxre4v": ["max-25", "13wcp2j"],
    "f14z0k": ["max-26", "mo83h1"],
    "1hv5e0x": ["max-27", "xxecqn"],
    "1s0b70w": ["max-28", "1luqief"],
    "1jtgz3": ["max-29", "34cnr7"],
    "17lzxor": ["max-30", "7g24ta"]
  };
  const principles = {
    "15foali": ["principles-01", "p1sj3f"],
    "a2sa0x": ["principles-02", "dbo1i8"],
    "ydfcr": ["principles-03", "1rp20ul"],
    "7gqom8": ["principles-04", "1ab2a08"],
    "so9nv5": ["principles-05", "8wiclv"],
    "z5niqc": ["principles-06", "1i29h9a"],
    "6kvcgi": ["principles-07", "13879pc"],
    "qkpp7q": ["principles-08", "1qn0rif"],
    "hocgud": ["principles-09", "115471g"],
    "3vgj7r": ["principles-10", "1r0lwke"],
    "16v7dqe": ["principles-11", "ij781d"],
    "1t8nunl": ["principles-12", "lonhby"],
    "ygq4sg": ["principles-13", "tx4aqy"],
    "ee5iml": ["principles-14", "fl3v75"],
    "1e00pmb": ["principles-15", "1ui9buu"],
    "1c8n09r": ["principles-16", "r5kloo"],
    "xz9ma3": ["principles-17", "1xv6hjk"],
    "se4ed1": ["principles-18", "gjcxk0"],
    "1l9yckz": ["principles-19", "sqri3l"],
    "kghmpd": ["principles-20", "a55b4j"]
  };
  const maya = {
    "i3od90": ["maya-01", "t5771i"],
    "1warjkn": ["maya-02", "8uulh"],
    "1xkpr8r": ["maya-03", "195jlug"],
    "6ib2hx": ["maya-04", "s4rjdm"],
    "g0awza": ["maya-05", "oyqgg9"],
    "p41ig9": ["maya-06", "mr6534"],
    "1ifgeun": ["maya-07", "1qzk294"],
    "1bhj9fi": ["maya-08", "1yerjib"],
    "jgym64": ["maya-09", "qg730m"],
    "14s8res": ["maya-10", "1fbk9jv"],
    "c1lbf": ["maya-11", "r9jpv3"],
    "iewaip": ["maya-12", "ij73rr"],
    "44vwn6": ["maya-13", "1a5n79z"],
    "kk5rbp": ["maya-14", "o7zs9r"],
    "1o4qfjm": ["maya-15", "7ewje8"]
  };
  const harmony = {
    "10b4pqd": ["harmony-01", "i026ht"],
    "yklyu7": ["harmony-02", "1j0fwv3"],
    "1dcc3p4": ["harmony-03", "kww62q"],
    "d4ma4h": ["harmony-04", "1dl3rbr"],
    "1az9pgj": ["harmony-05", "130jlw3"],
    "gydwom": ["harmony-06", "12vpq97"],
    "101d1mk": ["harmony-07", "pzvm6x"],
    "7fzwhk": ["harmony-08", "1ldtp5d"],
    "c7k5t3": ["harmony-09", "1jo2nv"],
    "1rtdtv": ["harmony-10", "p8b7nr"],
    "19l3j4l": ["harmony-11", "oemmei"],
    "dmdagv": ["harmony-12", "1a4m8v9"],
    "gjhcw8": ["harmony-13", "13stdg2"],
    "1f8vz2m": ["harmony-14", "s3217j"],
    "24c3mc": ["harmony-15", "1whpx17"]
  };
  const krita = {
    "461ocn": ["krita-01", "8m9137"],
    "1v7t8is": ["krita-02", "1t78ptf"],
    "1jjx6az": ["krita-03", "17zpowh"],
    "c5ovf2": ["krita-04", "2jd6zs"],
    "12myl1q": ["krita-05", "70gf6v"],
    "8ga7v7": ["krita-06", "12uvine"],
    "15kcwnx": ["krita-07", "1y54g4j"],
    "1007uq7": ["krita-08", "13o8upn"],
    "5dcyug": ["krita-09", "1f6jvt1"],
    "vszcfp": ["krita-10", "3a7rr8"],
    "1wpnx7v": ["krita-11", "zk3pki"],
    "e2h4i9": ["krita-12", "mhjm80"],
    "ha44dy": ["krita-13", "1u1h5me"],
    "17hdnlr": ["krita-14", "66qa4d"],
    "15owxx8": ["krita-15", "xytnjz"]
  };
  const afterEffects = {
    "l0eyvw": ["aftereffects-01", "1lmzmj"],
    "1932jya": ["aftereffects-02", "q68gr"],
    "1dgmvyy": ["aftereffects-03", "1jswlk2"],
    "4wk98x": ["aftereffects-04", "2okf9j"],
    "17qcggb": ["aftereffects-05", "owgkgl"],
    "xj9bpz": ["aftereffects-06", "1g6a9ki"],
    "1va82h1": ["aftereffects-07", "dcqa6p"],
    "1116ad": ["aftereffects-08", "88od89"],
    "1vt8vfc": ["aftereffects-09", "4z42v6"],
    "18u9msa": ["aftereffects-10", "18n1inf"],
    "116d3h1": ["aftereffects-11", "g7dqmc"],
    "1ixflg1": ["aftereffects-12", "j4rx31"],
    "1ip9128": ["aftereffects-13", "nplivb"],
    "cd3ahz": ["aftereffects-14", "1gny4te"],
    "1ekdqzf": ["aftereffects-15", "94vout"]
  };
  const illustrations = {
    '01': drawings, '02': modeling, '03': blender, '04': photoshop,
    '05': maxArt, '06': principles, '07': maya, '08': harmony, '09': krita,
    '10': afterEffects
  };
  const diagrams = {
    "1fhx9p": "11-02",
    "xpae5b": "11-03",
    "1ls2k06": "11-04",
    "nxocuu": "11-05",
    "dnvhli": "11-06",
    "1sww0qi": "11-07",
    "vtjxai": "11-08",
    "nfb5k4": "11-09",
    "1dwsrkc": "11-10"
  };
  function topic(set) {
    return set.group === 'Animation Studio' && titles.has(set.title) ? set.title.slice(0,2) : '';
  }
  function fingerprint(value) {
    let hash = 2166136261;
    for (const ch of value) hash = Math.imul(hash ^ ch.codePointAt(0), 16777619);
    return (hash >>> 0).toString(36);
  }
  function cards(set) {
    const number = topic(set);
    if (!number) return set.cards;
    const collection = illustrations[number];
    return set.cards.map(card => {
      if (!card.front) return card;
      const key = fingerprint(card.front.trim());
      if (collection) {
        const entry = collection[key];
        if (!entry) return card;
        const [id, legacy] = entry;
        const image = card.frontImage;
        if (image && (!image.startsWith('data:image/webp;base64,') || fingerprint(image) !== legacy)) return card;
        return {...card, frontImage:'', studioDiagram:id};
      }
      if (card.frontImage) return card;
      const id = diagrams[key];
      return id?.startsWith(number + '-') ? {...card, studioDiagram:id} : card;
    });
  }
  return {topic, cards};
})();
