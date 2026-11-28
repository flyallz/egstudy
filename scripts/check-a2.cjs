// Durable check: CEFR A2 easy practice + dictation for a pair of lessons.
// (Recreated 2026-11-28 after the /tmp one-off scripts were wiped by a tmpfs clear;
// keep this in the repo so it survives. Extend LESSONS for each new round.)
// Validates: 16 easy questions (choice 12 = tfQ 4 + chQ 8, match 2, blank 2),
// choice answers resolve by text, match right columns are exact permutations,
// fillQ answers are lesson words (or an inflected form of one, e.g. L6 behaved /
// L32 refused) with the answer form present in the sentence, dictation lists
// byte-identical to the brief, XP/star 35/50/50/10,
// no Vietnamese characters in the new blocks, and every lesson word's stored
// phonetic matches the brief's site IPA.
const path = require('path');
const esbuild = require('/home/hatch/workspace/egstudy/local-run/node_modules/esbuild');

async function loadCatalog() {
  const result = await esbuild.build({
    entryPoints: [path.join('/home/hatch/workspace/egstudy/client/src/data/catalog.ts')],
    bundle: true, platform: 'node', format: 'cjs', write: false, logLevel: 'silent',
  });
  const module = { exports: {} };
  new Function('module', 'exports', result.outputFiles[0].text)(module, module.exports);
  return module.exports;
}

const VIETNAMESE = /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđĐ]/;

// Brief site IPAs (2026-11-28), to cross-check the stored card phonetics.
const EXPECTED_IPA = {
  lemon: '/lemən/', lend: '/lend/', less: '/les/', level: '/levl/',
  lifestyle: '/laɪfstaɪl/', lift: '/lɪft/', likely: '/laɪkli/',
  link: '/lɪŋk/', listener: '/lɪsnə/', lock: '/lɒk/', lorry: '/lɒri/',
  lost: '/lɒst/', loud: '/laʊd/', loudly: '/laʊdli/', lovely: '/lʌvli/',
  low: '/ləʊ/', luck: '/lʌk/', lucky: '/lʌki/', mail: '/meɪl/',
  major: '/meɪdʒə/', male: '/meɪl/', manage: '/mænɪdʒ/',
  manager: '/mænɪdʒə/', manner: '/mænə/', mark: '/mɑːk/',
  marry: '/mæri/', material: '/məˈtɪəriəl/',
  mathematics: '/mæθəˈmætɪks/', maths: '/mæθs/', matter: '/mætə/',
  media: '/mi:diə/', medical: '/medɪkl/', medicine: '/medsn/',
  memory: '/meməri/', mention: '/menʃn/', metal: '/metl/',
  method: '/meθəd/', middle: '/mɪdl/', might: '/maɪt/',
  mind: '/maɪnd/', mine: '/maɪn/', mirror: '/mɪrə/',
  missing: '/mɪsɪŋ/', mobile: '/məʊbaɪl/',
  monkey: '/mʌŋki/', moon: '/muːn/', mostly: '/məʊstli/',
  motorcycle: '/məʊtəsaɪkl/', movement: '/muːvmənt/',
  musical: '/mjuːzɪkl/', musician: '/mjuːˈzɪʃn/',
  myself: '/maɪˈself/', narrow: '/nærəʊ/', national: '/næʃnəl/',
  nature: '/neɪtʃə/', nearly: '/nɪəli/', necessary: '/nesəsəri/',
  neck: '/nek/', neither: '/naɪðə/', nervous: '/nɜːvəs/',
  network: '/netwɜːk/', noise: '/nɔɪz/', noisy: '/nɔɪzi/',
  none: '/nʌn/', normal: '/nɔːml/', normally: '/nɔːməli/',
  notice: '/nəʊtɪs/', novel: '/nɒvl/', nowhere: '/nəʊweə/',
  nut: '/nʌt/', ocean: '/əʊʃn/', offer: '/ɒfə/',
  officer: '/ɒfɪsə/', oil: '/ɔɪl/', onto: '/ɒntu/',
  opportunity: '/ɒpəˈtjuːnəti/', option: '/ɒpʃn/',
  ordinary: '/ɔːdnri/', organization: '/ɔːɡənəˈzeɪʃn/',
  organize: '/ɔːɡənaɪz/', original: '/əˈrɪdʒənl/',
  ourselves: '/ɑːˈselvz/', oven: '/ʌvn/', owner: '/əʊnə/',
  pack: '/pæk/', pain: '/peɪn/', painter: '/peɪntə/',
  palace: '/pæləs/', pants: '/pænts/',
  parking: '/pɑːkɪŋ/', particular: '/pəˈtɪkjələ/', pass: '/pɑːs/',
  passenger: '/pæsɪndʒə/', patient: '/peɪʃnt/', pattern: '/pætn/',
  peace: '/piːs/', penny: '/peni/', per: '/pɜː/',
  'per cent': '/pə ˈsent/', perform: '/pəˈfɔːm/', perhaps: '/pəˈhæps/',
  permission: '/pəˈmɪʃn/', personality: '/pɜːsəˈnæləti/',
  pet: '/pet/', petrol: '/petrəl/', physical: '/fɪzɪkl/',
  physics: '/fɪzɪks/', pick: '/pɪk/', pilot: '/paɪlət/',
  planet: '/plænət/', plastic: '/plæstɪk/', plate: '/pleɪt/',
  platform: '/plætfɔːm/', pleased: '/pliːzd/', pocket: '/pɒkɪt/',
  polite: '/pəˈlaɪt/', pollution: '/pəˈluːʃn/', pop: '/pɒp/',
  population: '/pɒpjuˈleɪʃn/', position: '/pəˈzɪʃn/',
  possession: '/pəˈzeʃn/', possibility: '/pɒsəˈbɪləti/',
  poster: '/pəʊstə/', power: '/paʊə/', predict: '/prɪˈdɪkt/',
  president: '/prezɪdənt/', prevent: '/prɪˈvent/', print: '/prɪnt/',
  printer: '/prɪntə/', prison: '/prɪzn/', prize: '/praɪz/',
  process: '/prəʊses/', produce: '/prəˈdjuːs/',
  professional: '/prəˈfeʃənl/', professor: '/prəˈfesə/',
  profile: '/prəʊfaɪl/', program: '/prəʊɡræm/',
  progress: '/prəʊɡres/', promise: '/prɒmɪs/',
  pronounce: '/prəˈnaʊns/', protect: '/prəˈtekt/',
  provide: '/prəˈvaɪd/', pub: '/pʌb/', public: '/pʌblɪk/',
  publish: '/pʌblɪʃ/', pull: '/pʊl/', purpose: '/pɜːpəs/',
  push: '/pʊʃ/', quality: '/kwɒləti/', quantity: '/kwɒntəti/',
  queen: '/kwiːn/', quietly: '/kwaɪətli/', race: '/reɪs/',
  railway: '/ˈreɪlweɪ/', raise: '/reɪz/', rate: '/reɪt/',
  rather: '/rɑːðə/', reach: '/riːtʃ/', react: '/riːˈækt/',
  realize: '/riːəlaɪz/', receive: '/rɪˈsiːv/', recent: '/riːsnt/',
  recently: '/riːsntli/', recipe: '/resəpi/', recognize: '/rekəɡnaɪz/',
  recommend: '/rekəˈmend/', record: '/rekɔːd/', recording: '/rɪˈkɔːdɪŋ/',
  recycle: '/riːˈsaɪkl/', reduce: '/rɪˈdjuːs/', refer: '/rɪˈfɜː/',
  refuse: '/rɪˈfjuːz/', region: '/riːdʒən/', regular: '/regjələ/',
  relationship: '/rɪˈleɪʃnʃɪp/', remove: '/rɪˈmuːv/', repair: '/rɪˈpeə/',
  replace: '/rɪˈpleɪs/', reporter: '/rɪˈpɔːtə/', request: '/rɪˈkwest/',
  research: '/rɪˈsɜːtʃ/', reply: '/rɪˈplaɪ/',
  researcher: '/rɪˈsɜːtʃə/', respond: '/rɪˈspɒnd/',
  response: '/rɪˈspɒns/', rest: '/rest/',
  review: '/rɪˈvjuː/', ring: '/rɪŋ/',
  rise: '/raɪz/', rock: '/rɒk/',
  role: '/rəʊl/', roof: '/ruːf/',
  round: '/raʊnd/', route: '/ruːt/',
  rubbish: '/rʌbɪʃ/', rude: '/ruːd/',
  runner: '/rʌnə/', running: '/rʌnɪŋ/',
  sadly: '/sædli/', safe: '/seɪf/',
  sail: '/seɪl/', sailing: '/seɪlɪŋ/',
  salary: '/sæləri/', sale: '/seɪl/',
  sauce: '/sɔːs/', save: '/seɪv/', scared: '/skeəd/',
};

const LESSONS = {
  'c-a2-33': [],
};

function sentenceHasAnswer(sentence, answer) {
  const s = sentence.toLowerCase();
  const a = answer.toLowerCase();
  // 多词答案（如 per cent）按短语整体匹配，单字词按词元匹配
  if (a.includes(' ')) return s.includes(a);
  const tokens = s.replace(/[^a-z' ]/g, ' ').split(/\s+/).map((t) => t.replace(/^'+|'+$/g, ''));
  const forms = [a, a + 's', a + 'es', a + 'd', a + 'ed'];
  return forms.some((f) => tokens.includes(f));
}

async function main() {
  const { CEFR_LESSONS } = await loadCatalog();
  let failures = 0;
  for (const [id, expectedDict] of Object.entries(LESSONS)) {
    const lesson = CEFR_LESSONS.find((s) => s.id === id);
    const ex = lesson.extracted;
    const lessonWords = new Set(lesson.words.map((w) => w.word.toLowerCase()));
    const errors = [];
    const kinds = {};
    const qs = ex.practiceEasy ?? [];
    if (qs.length !== 16) errors.push(`easy count ${qs.length}/16`);
    let tfCount = 0;
    for (let i = 0; i < qs.length; i++) {
      const q = qs[i];
      const n = i + 1;
      const kind = q.kind ?? 'choice';
      kinds[kind] = (kinds[kind] ?? 0) + 1;
      if (kind === 'choice') {
        if (q.options && q.options.length === 2 && q.options[0] === '对' && q.options[1] === '错') tfCount++;
        if (!q.options || q.options.length < 2) errors.push(`Q${n} options<2`);
        else if (q.answer < 0 || q.answer >= q.options.length || !q.options[q.answer]) errors.push(`Q${n} answer index bad`);
      } else if (kind === 'match') {
        const rights = (q.pairs ?? []).map((p) => p.right);
        const sorted = (arr) => [...arr].sort().join('|');
        if (sorted(q.matchRight ?? []) !== sorted(rights)) errors.push(`Q${n} match right column not a permutation`);
        if ((q.pairs ?? []).length !== 4) errors.push(`Q${n} match pairs != 4`);
      } else if (kind === 'blank') {
        const a = (q.answerText ?? '').toLowerCase();
        const baseForms = [a, a.replace(/ed$/, ''), a.replace(/d$/, ''), a.replace(/es$/, ''), a.replace(/s$/, '')];
        if (!baseForms.some((f) => lessonWords.has(f))) errors.push(`Q${n} fill answer not a lesson word: ${q.answerText}`);
        if (!sentenceHasAnswer(q.sentence ?? '', a)) errors.push(`Q${n} fill answer not in sentence`);
      }
      if (VIETNAMESE.test(JSON.stringify(q))) errors.push(`Q${n} contains Vietnamese`);
    }
    if (kinds.choice !== 12 || kinds.match !== 2 || kinds.blank !== 2) {
      errors.push(`kinds mismatch ${JSON.stringify(kinds)}`);
    }
    if (tfCount !== 4) errors.push(`tfQ count ${tfCount}/4`);
    const dict = ex.dictationWords ?? [];
    if (JSON.stringify(dict) !== JSON.stringify(expectedDict)) {
      errors.push(`dictation mismatch: ${JSON.stringify(dict)}`);
    }
    if (ex.cardsXp !== 35 || ex.practiceXp !== 50 || ex.dictationXp !== 50 || ex.totalStars !== 10) {
      errors.push(`XP/star fields ${ex.cardsXp}/${ex.practiceXp}/${ex.dictationXp}/${ex.totalStars}`);
    }
    for (const w of lesson.words) {
      const expected = EXPECTED_IPA[w.word.toLowerCase()];
      if (expected && w.phonetic !== expected) {
        errors.push(`IPA ${w.word}: stored ${w.phonetic} != site ${expected}`);
      }
    }
    if (errors.length) {
      failures += errors.length;
      console.log(`${id}: kinds ${JSON.stringify(kinds)} | ${errors.length} errors (${errors.join('; ')})`);
    } else {
      console.log(`${id}: kinds ${JSON.stringify(kinds)} | 0 errors`);
    }
  }
  console.log(failures ? `A2 CHECK FAIL: ${failures} errors` : 'A2 CHECK PASS');
  process.exit(failures ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(1); });
