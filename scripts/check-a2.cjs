// Durable check: CEFR A2 easy practice + dictation for a pair of lessons.
// (Recreated 2026-11-28 after the /tmp one-off scripts were wiped by a tmpfs clear;
// keep this in the repo so it survives. Extend LESSONS for each new round.)
// Validates: 16 easy questions (choice 12 = tfQ 4 + chQ 8, match 2, blank 2),
// choice answers resolve by text, match right columns are exact permutations,
// fillQ answers are lesson words with the answer (or an inflected form) in the
// sentence, dictation lists byte-identical to the brief, XP/star 35/50/50/10,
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
  instead: '/ɪnˈsted/', 'instead of': '/ɪnˈstɛd ɒv/',
  instruction: '/ɪnˈstrʌkʃn/', instructor: '/ɪnˈstrʌktə/',
  instrument: '/ˈɪnstrəmənt/', intelligent: '/ɪnˈtelɪdʒənt/',
  international: '/ˌɪntəˈnæʃnəl/', introduction: '/ˌɪntrəˈdʌkʃn/',
  invent: '/ɪnˈvent/', invention: '/ɪnˈvenʃn/',
  invitation: '/ˌɪnvɪˈteɪʃn/', invite: '/ɪnˈvaɪt/', involve: '/ɪnˈvɒlv/',
  item: '/ˈaɪtəm/', itself: '/ɪtˈself/', jam: '/dʒæm/', jazz: '/dʒæz/',
  jewellery: '/ˈdʒuːəlri/', joke: '/dʒəʊk/',
  journalist: '/ˈdʒɜːnəlɪst/', jump: '/dʒʌmp/',
  kid: '/kɪd/', kill: '/kɪl/', king: '/kɪŋ/', knee: '/niː/',
  knife: '/naɪf/', knock: '/nɒk/', knowledge: '/ˈnɒlɪdʒ/',
  lab: '/læb/', lady: '/ˈleɪdi/', lake: '/leɪk/', lamp: '/læmp/',
  laptop: '/ˈlæptɒp/', laughter: '/ˈlɑːftə/', law: '/lɔː/',
  lawyer: '/ˈlɔːjə/', lazy: '/ˈleɪzi/', lead: '/liːd/',
  leader: '/ˈliːdə/', learning: '/ˈlɜːnɪŋ/', least: '/liːst/',
  lecture: '/ˈlektʃə/',
};

const LESSONS = {
  'c-a2-23': ['joke', 'instead', 'intelligent', 'jewellery', 'jam', 'instructor', 'jazz', 'itself', 'international', 'instruction'],
  'c-a2-24': ['lady', 'king', 'lazy', 'knife', 'lead', 'laughter', 'lecture', 'laptop', 'knock', 'leader'],
};

function sentenceHasAnswer(sentence, answer) {
  const s = sentence.toLowerCase();
  const a = answer.toLowerCase();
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
        if (!lessonWords.has(a)) errors.push(`Q${n} fill answer not a lesson word: ${q.answerText}`);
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
