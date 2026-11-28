// 核对 CEFR A1 第 1–12 课的中等 / 困难练习与发音三档（2026-11-28 原站提取）：
// 题量、题型分布、难度标注、选择题答案按文字可解、连线右列为配对右值的精确排列、
// 填空答案为本课词、发音词表为本课词的子集且音标与词卡一致、XP/星数字段、无越南语字符残留。
const path = require('path');
const esbuild = require('../local-run/node_modules/esbuild');

async function loadCatalog() {
  const result = await esbuild.build({
    entryPoints: [path.join(__dirname, '../client/src/data/catalog.ts')],
    bundle: true, platform: 'node', format: 'cjs', write: false, logLevel: 'silent',
  });
  const module = { exports: {} };
  new Function('module', 'exports', result.outputFiles[0].text)(module, module.exports);
  return module.exports;
}

// 简报中的发音页音标（原站实测），与词卡音标逐词比对
const EXPECTED_IPA = {
  actor: '/ˈæktə/', adult: '/ˈædʌlt/', actress: '/ˈæktrəs/', add: '/æd/', a: '/ə/',
  activity: '/ækˈtɪvəti/', an: '/ən/', above: '/əˈbʌv/', address: '/əˈdres/',
  action: '/ˈækʃn/', about: '/əˈbaʊt/', across: '/əˈkrɒs/',
  always: '/ˈɔːlweɪz/', afraid: '/əˈfreɪd/', all: '/ɔːl/', again: '/əˈɡen/', air: '/eə/',
  advice: '/ədˈvaɪs/', also: '/ˈɔːlsəʊ/', airport: '/ˈeəpɔːt/', agree: '/əˈɡriː/',
  age: '/eɪdʒ/', ago: '/əˈɡəʊ/', after: '/ˈɑːftə/',
  anything: '/ˈeniθɪŋ/', answer: '/ˈɑːnsə/', area: '/ˈeəriə/', apartment: '/əˈpɑːtmənt/',
  another: '/əˈnʌðə/', anyone: '/ˈeniwʌn/', angry: '/ˈæŋɡri/', animal: '/ˈænɪml/',
  apple: '/ˈæpl/', and: '/ænd/', April: '/ˈeɪprəl/', amazing: '/əˈmeɪzɪŋ/', any: '/ˈeni/',
  art: '/ɑːt/', around: '/əˈraʊnd/', as: '/æz/', baby: '/ˈbeɪbi/', away: '/əˈweɪ/',
  at: '/æt/', aunt: '/ɑːnt/', arrive: '/əˈraɪv/', autumn: '/ˈɔːtəm/', arm: '/ɑːm/',
  ask: '/ɑːsk/', August: '/ˈɔːɡəst/', article: '/ˈɑːtɪkl/',
  bad: '/bæd/', bank: '/bæŋk/', bar: '/bɑː/', back: '/bæk/', because: '/bɪˈkɒz/',
  beach: '/biːtʃ/', bag: '/bæɡ/', bath: '/bɑːθ/', ball: '/bɔːl/', be: '/biː/',
  band: '/bænd/', beautiful: '/ˈbjuːtɪfl/', banana: '/bəˈnɑːnə/', bathroom: '/ˈbɑːθruːm/',
  beginning: '/bɪˈɡɪnɪŋ/', bicycle: '/ˈbaɪsɪkl/', behind: '/bɪˈhaɪnd/', between: '/bɪˈtwiːn/',
  beer: '/bɪə/', bed: '/bed/', better: '/ˈbetə/', begin: '/bɪˈɡɪn/', before: '/bɪˈfɔː/',
  believe: '/bɪˈliːv/', below: '/bɪˈləʊ/', best: '/best/', become: '/bɪˈkʌm/',
  bedroom: '/ˈbedruːm/',
  big: '/bɪɡ/', book: '/bʊk/', boot: '/buːt/', blue: '/bluː/', bird: '/bɜːd/',
  bill: '/bɪl/', bored: '/bɔːd/', black: '/blæk/', body: '/ˈbɒdi/', blonde: '/blɒnd/',
  blog: '/blɒɡ/', birthday: '/ˈbɜːθdeɪ/', bike: '/baɪk/', boat: '/bəʊt/',
  boy: '/bɔɪ/', both: '/bəʊθ/', building: '/ˈbɪldɪŋ/', bottle: '/ˈbɒtl/', break: '/breɪk/',
  boring: '/ˈbɔːrɪŋ/', born: '/bɔːn/', boyfriend: '/ˈbɔɪfrend/', build: '/bɪld/',
  bread: '/bred/', breakfast: '/ˈbrekfəst/', brown: '/braʊn/', brother: '/ˈbrʌðə/',
  box: '/bɒks/', bring: '/brɪŋ/',
  camera: '/ˈkæmrə/', butter: '/ˈbʌtə/', bus: '/bʌs/', business: '/ˈbɪznəs/',
  can: '/kæn/', buy: '/baɪ/', capital: '/ˈkæpɪtl/', call: '/kɔːl/', cake: '/keɪk/',
  but: '/bʌt/', bye: '/baɪ/', cannot: '/ˈkænɒt/', by: '/baɪ/', busy: '/ˈbɪzi/',
  cafe: '/ˈkæfeɪ/',
  cheap: '/tʃiːp/', check: '/tʃek/', centre: '/ˈsentə/', cent: '/sent/',
  carrot: '/ˈkærət/', cat: '/kæt/', car: '/kɑː/', cheese: '/tʃiːz/',
  change: '/tʃeɪndʒ/', chair: '/tʃeə/', chart: '/tʃɑːt/', century: '/ˈsentʃəri/',
  carry: '/ˈkæri/', career: '/kəˈrɪə/', card: '/kɑːd/',
  cinema: '/ˈsɪnəmə/', chocolate: '/ˈtʃɒklət/', club: '/klʌb/', clothes: '/kləʊðz/',
  close: '/kləʊz/', coat: '/kəʊt/', clock: '/klɒk/', coffee: '/ˈkɒfi/',
  chicken: '/ˈtʃɪkɪn/', class: '/klɑːs/', child: '/tʃaɪld/', climb: '/klaɪm/',
  choose: '/tʃuːz/', city: '/ˈsɪti/', clean: '/kliːn/', classroom: '/ˈklɑːsruːm/',
  cost: '/kɒst/', complete: '/kəmˈpliːt/', colour: '/ˈkʌlə/', college: '/ˈkɒlɪdʒ/',
  compare: '/kəmˈpeə/', cook: '/kʊk/', cooking: '/ˈkʊkɪŋ/', common: '/ˈkɒmən/',
  company: '/ˈkʌmpəni/', cold: '/kəʊld/', correct: '/kəˈrekt/', come: '/kʌm/',
  concert: '/ˈkɒnsət/', computer: '/kəmˈpjuːtə/', conversation: '/ˌkɒnvəˈseɪʃn/',
  cool: '/kuːl/',
  create: '/kriˈeɪt/', dance: '/dɑːns/', customer: '/ˈkʌstəmə(r)/',
  dangerous: '/ˈdeɪndʒərəs/', cup: '/kʌp/', cream: '/kriːm/', could: '/kʊd/',
  course: '/kɔːs/', dancing: '/ˈdɑːnsɪŋ/', cousin: '/ˈkʌzn/', cut: '/kʌt/',
  dancer: '/ˈdɑːnsə/', dad: '/dæd/', cow: '/kaʊ/', country: '/ˈkʌntri/',
  culture: '/ˈkʌltʃə/',
  dark: '/dɑːk/', December: '/dɪˈsembə/', decide: '/dɪˈsaɪd/',
  describe: '/dɪˈskraɪb/', dialogue: '/ˈdaɪəlɒɡ/', delicious: '/dɪˈlɪʃəs/',
  dictionary: '/ˈdɪkʃənri/', design: '/dɪˈzaɪn/', date: '/deɪt/',
  description: '/dɪˈskrɪpʃn/', detail: '/ˈdiːteɪl/', daughter: '/ˈdɔːtə/',
  diet: '/ˈdaɪət/', day: '/deɪ/', die: '/daɪ/', dear: '/dɪə/', desk: '/desk/',
  downstairs: '/ˌdaʊnˈsteəz/', dish: '/dɪʃ/', difficult: '/ˈdɪfɪkəlt/',
  drink: '/drɪŋk/', doctor: '/ˈdɒktə/', down: '/daʊn/', dirty: '/ˈdɜːti/',
  dress: '/dres/', door: '/dɔː/', dinner: '/ˈdɪnə/', dog: '/dɒɡ/',
  dollar: '/ˈdɒlə/', do: '/duː/', different: '/ˈdɪfrənt/', draw: '/drɔː/',
  difference: '/ˈdɪfrəns/', discuss: '/dɪˈskʌs/',
  each: '/iːtʃ/', east: '/iːst/', easy: '/ˈiːzi/', drive: '/draɪv/',
  eight: '/eɪt/', email: '/ˈiːmeɪl/', elephant: '/ˈelɪfənt/',
  eleven: '/ɪˈlevn/', eat: '/iːt/', during: '/ˈdjʊərɪŋ/', eighty: '/ˈeɪti/',
  egg: '/eɡ/', ear: '/ɪə/', eighteen: '/ˌeɪˈtiːn/', driver: '/ˈdraɪvə/',
  early: '/ˈɜːli/', else: '/els/',
  euro: '/ˈjʊərəʊ/', enjoy: '/ɪnˈdʒɔɪ/', expensive: '/ɪkˈspensɪv/',
  example: '/ɪɡˈzɑːmpl/', enough: '/ɪˈnʌf/', ever: '/ˈevə/',
  event: '/ɪˈvent/', end: '/end/', exam: '/ɪɡˈzæm/',
  exercise: '/ˈeksəsaɪz/', every: '/ˈevri/', exciting: '/ɪkˈsaɪtɪŋ/',
  excited: '/ɪkˈsaɪtɪd/', everything: '/ˈevriθɪŋ/', even: '/ˈiːvn/',
  evening: '/ˈiːvnɪŋ/', everyone: '/ˈevriwʌn/', everybody: '/ˈevribɒdi/',
  farmer: '/ˈfɑːmə/', famous: '/ˈfeɪməs/', father: '/ˈfɑːðə/',
  family: '/ˈfæməli/', fact: '/fækt/', favourite: '/ˈfeɪvərɪt/',
  eye: '/aɪ/', fat: '/fæt/', false: '/fɔːls/', extra: '/ˈekstrə/',
  explain: '/ɪkˈspleɪn/', fast: '/fɑːst/', face: '/feɪs/',
  fantastic: '/fænˈtæstɪk/', February: '/ˈfebruəri/', far: '/fɑː/',
  farm: '/fɑːm/', fall: '/fɔːl/',
  fire: '/ˈfaɪə/', fish: '/fɪʃ/', five: '/faɪv/', film: '/fɪlm/',
  find: '/faɪnd/', fill: '/fɪl/', fifty: '/ˈfɪfti/', fine: '/faɪn/',
  feel: '/fiːl/', feeling: '/ˈfiːlɪŋ/', finish: '/ˈfɪnɪʃ/',
  final: '/ˈfaɪnl/', fifteen: '/ˌfɪfˈtiːn/', festival: '/ˈfestɪvl/',
  fifth: '/fɪfθ/', few: '/fjuː/', flat: '/flæt/', first: '/fɜːst/',
  forget: '/fəˈɡet/', friendly: '/ˈfrendli/', follow: '/ˈfɒləʊ/',
  fly: '/flaɪ/', floor: '/flɔː/', Friday: '/ˈfraɪdeɪ/',
  flower: '/ˈflaʊə/', foot: '/fʊt/', forty: '/ˈfɔːti/',
  fourth: '/fɔːθ/', for: '/fɔː/', food: '/fuːd/', form: '/fɔːm/',
  friend: '/frend/', four: '/fɔː/', fourteen: '/ˌfɔːˈtiːn/',
  football: '/ˈfʊtbɔːl/', flight: '/flaɪt/', free: '/friː/',
  funny: '/ˈfʌni/', full: '/fʊl/', front: '/frʌnt/', fun: '/fʌn/',
  from: '/frɒm/', girl: '/ɡɜːl/', geography: '/dʒiˈɒɡrəfi/',
  give: '/ɡɪv/', get: '/ɡet/', girlfriend: '/ˈɡɜːlfrend/',
  good: '/ɡʊd/', future: '/ˈfjuːtʃə/', goodbye: '/ˌɡʊdˈbaɪ/',
  garden: '/ˈɡɑːdn/', go: '/ɡəʊ/', glass: '/ɡlɑːs/',
  grey: '/ɡreɪ/', green: '/ɡriːn/', gym: '/dʒɪm/', hat: '/hæt/',
  grow: '/ɡrəʊ/', hair: '/heə/', great: '/ɡreɪt/', happy: '/ˈhæpi/',
  group: '/ɡruːp/', hard: '/hɑːd/', happen: '/ˈhæpən/',
  grandmother: '/ˈɡrænmʌðə/', have: '/hæv/', guitar: '/ɡɪˈtɑː/', half: '/hɑːf/',
  holiday: '/ˈhɒlədeɪ/', hello: '/həˈləʊ/', his: '/hɪz/', help: '/help/',
  hear: '/hɪə/', health: '/helθ/', hey: '/heɪ/', here: '/hɪə/',
  hope: '/həʊp/', her: '/hɜː/', homework: '/ˈhəʊmwɜːk/', high: '/haɪ/',
  history: '/ˈhɪstri/', him: '/hɪm/', head: '/hed/', hobby: '/ˈhɒbi/', hi: '/haɪ/',
  imagine: '/ɪˈmædʒɪn/', 'ice cream': '/aɪs ˈkriːm/', ice: '/aɪs/',
  I: '/aɪ/', husband: '/ˈhʌzbənd/', hungry: '/ˈhʌŋɡri/',
  include: '/ɪnˈkluːd/', hour: '/ˈaʊə/', hospital: '/ˈhɒspɪtl/',
  idea: '/aɪˈdɪə/', hundred: '/ˈhʌndrəd/', important: '/ɪmˈpɔːtənt/',
  if: '/ɪf/', hot: '/hɒt/', however: '/haʊˈevə/', how: '/haʊ/',
  improve: '/ɪmˈpruːv/',
  jacket: '/ˈdʒækɪt/', information: '/ˌɪnfəˈmeɪʃn/', it: '/ɪt/',
  into: '/ˈɪntuː/', interview: '/ˈɪntəvjuː/', June: '/dʒuːn/',
  interested: '/ˈɪntrəstɪd/', jeans: '/dʒiːnz/',
  interest: '/ˈɪntrəst/', journey: '/ˈdʒɜːni/',
  interesting: '/ˈɪntrəstɪŋ/', introduce: '/ˌɪntrəˈdjuːs/',
  internet: '/ˈɪntənet/', January: '/ˈdʒænjuəri/', job: '/dʒɒb/',
  join: '/dʒɔɪn/', juice: '/dʒuːs/', July: '/dʒuˈlaɪ/',
  left: '/left/', land: '/lænd/', last: '/lɑːst/', keep: '/kiːp/',
  lesson: '/ˈlesn/', late: '/leɪt/', learn: '/lɜːn/',
  large: '/lɑːdʒ/', letter: '/ˈletə/', language: '/ˈlæŋɡwɪdʒ/',
  laugh: '/lɑːf/', kilometre: '/ˈkɪləmiːtə/', let: '/let/',
  kitchen: '/ˈkɪtʃɪn/', just: '/dʒʌst/', leave: '/liːv/',
  kind: '/kaɪnd/',
  machine: '/məˈʃiːn/', long: '/lɒŋ/', lunch: '/lʌntʃ/', like: '/laɪk/',
  light: '/laɪt/', lion: '/ˈlaɪən/', lie: '/laɪ/', live: '/lɪv/',
  little: '/ˈlɪtl/', library: '/ˈlaɪbrəri/', life: '/laɪf/',
  magazine: '/ˌmæɡəˈziːn/', main: '/meɪn/', look: '/lʊk/',
  line: '/laɪn/', lose: '/luːz/', love: '/lʌv/',
  member: '/ˈmembə/', May: '/meɪ/', meat: '/miːt/', make: '/meɪk/',
  metre: '/ˈmiːtə/', market: '/ˈmɑːkɪt/', mean: '/miːn/',
  map: '/mæp/', man: '/mæn/', many: '/ˈmeni/', me: '/miː/',
  March: '/mɑːtʃ/', meeting: '/ˈmiːtɪŋ/', maybe: '/ˈmeɪbi/',
  meal: '/miːl/',
  mouse: '/maʊs/', modern: '/ˈmɒdn/', month: '/mʌnθ/',
  model: '/ˈmɒdl/', money: '/ˈmʌni/', mile: '/maɪl/',
  most: '/məʊst/', morning: '/ˈmɔːnɪŋ/', mouth: '/maʊθ/',
  Monday: '/ˈmʌndeɪ/', mistake: '/mɪˈsteɪk/', minute: '/ˈmɪnɪt/',
  moment: '/ˈməʊmənt/', move: '/muːv/', milk: '/mɪlk/',
  million: '/ˈmɪljən/', more: '/mɔː/', mother: '/ˈmʌðə/',
  miss: '/mɪs/',
  news: '/njuːz/', much: '/mʌtʃ/', my: '/maɪ/',
  nineteen: '/ˌnaɪnˈtiːn/', nine: '/naɪn/', near: '/nɪə/',
  mum: '/mʌm/', nice: '/naɪs/', next: '/nekst/',
  music: '/ˈmjuːzɪk/', natural: '/ˈnætʃrəl/', ninety: '/ˈnaɪnti/',
  new: '/njuː/', must: '/mʌst/', name: '/neɪm/',
  need: '/niːd/', night: '/naɪt/',
  now: '/naʊ/', of: '/ɒv/', north: '/nɔːθ/',
  October: '/ɒkˈtəʊbə/', November: '/nəʊˈvembə/',
  one: '/wʌn/', not: '/nɒt/', nobody: '/ˈnəʊbədi/',
  number: '/ˈnʌmbə/', nothing: '/ˈnʌθɪŋ/',
  often: '/ˈɒfn/', nose: '/nəʊz/', object: '/ˈɒbdʒɪkt/',
  office: '/ˈɒfɪs/', OK: '/ˌəʊˈkeɪ/', once: '/wʌns/',
  on: '/ɒn/', oh: '/əʊ/',
  our: '/ˈaʊə/', out: '/aʊt/', park: '/pɑːk/',
  only: '/ˈəʊnli/', open: '/ˈəʊpən/', order: '/ˈɔːdə/',
  orange: '/ˈɒrɪndʒ/', or: '/ɔː/', own: '/əʊn/',
  online: '/ˌɒnˈlaɪn/', over: '/ˈəʊvə/',
  onion: '/ˈʌnjən/', opinion: '/əˈpɪnjən/',
  paragraph: '/ˈpærəɡrɑːf/', paper: '/ˈpeɪpə/',
  parent: '/ˈpeərənt/', opposite: '/ˈɒpəzɪt/',
  phone: '/fəʊn/', people: '/ˈpiːpl/', pig: '/pɪɡ/',
  pen: '/pen/', photograph: '/ˈfəʊtəɡrɑːf/',
  passport: '/ˈpɑːspɔːt/', phrase: '/freɪz/',
  pepper: '/ˈpepə/', photo: '/ˈfəʊtəʊ/', piece: '/piːs/',
  pink: '/pɪŋk/', past: '/pɑːst/', partner: '/ˈpɑːtnə/',
  period: '/ˈpɪəriəd/', perfect: '/ˈpɜːfɪkt/',
  pay: '/peɪ/',
  practice: '/ˈpræktɪs/', place: '/pleɪs/', poor: '/pɔː/',
  player: '/ˈpleɪə/', point: '/pɔɪnt/',
  potato: '/pəˈteɪtəʊ/', play: '/pleɪ/',
  popular: '/ˈpɒpjələ/', possible: '/ˈpɒsəbl/',
  practise: '/ˈpræktɪs/', pizza: '/ˈpiːtsə/',
  pretty: '/ˈprɪti/', present: '/ˈpreznt/',
  please: '/pliːz/', prefer: '/prɪˈfɜː/',
  real: '/rɪəl/', project: '/prəˈdʒekt/', red: '/red/',
  price: '/praɪs/', quickly: '/ˈkwɪkli/', reader: '/ˈriːdə/',
  problem: '/ˈprɒbləm/', purple: '/ˈpɜːpl/',
  quick: '/kwɪk/', reading: '/ˈriːdɪŋ/',
  question: '/ˈkwestʃən/', quiet: '/ˈkwaɪət/',
  really: '/ˈrɪəli/', ready: '/ˈredi/',
  product: '/ˈprɒdʌkt/', quite: '/kwaɪt/',
  rain: '/reɪn/', programme: '/ˈprəʊɡræm/',
  sad: '/sæd/', same: '/seɪm/', road: '/rəʊd/',
  return: '/rɪˈtɜːn/', rice: '/raɪs/', salt: '/sɒlt/',
  right: '/raɪt/', room: '/ruːm/',
  Saturday: '/ˈsætədeɪ/', report: '/rɪˈpɔːt/',
  relax: '/rɪˈlæks/', rich: '/rɪtʃ/', river: '/ˈrɪvə/',
  ride: '/raɪd/', sandwich: '/ˈsænwɪdʒ/',
  say: '/seɪ/', routine: '/ruːˈtiːn/',
  sick: '/sɪk/', school: '/skuːl/', shower: '/ˈʃaʊə/',
  shop: '/ʃɒp/', see: '/siː/', show: '/ʃəʊ/',
  section: '/ˈsekʃn/', should: '/ʃʊd/',
  sentence: '/ˈsentəns/', sell: '/sel/', share: '/ʃeə/',
  shoe: '/ʃuː/', seventy: '/ˈsevnti/', shirt: '/ʃɜːt/',
  send: '/send/', seven: '/ˈsevn/',
  seventeen: '/ˌsevnˈtiːn/', sheep: '/ʃiːp/',
  six: '/sɪks/', situation: '/ˌsɪtʃuˈeɪʃn/',
  small: '/smɔːl/', snake: '/sneɪk/', sister: '/ˈsɪstə/',
  slow: '/sləʊ/', sometimes: '/ˈsʌmtaɪmz/',
  song: '/sɒŋ/', so: '/səʊ/', singer: '/ˈsɪŋə/',
  skill: '/skɪl/', snow: '/snəʊ/',
  somebody: '/ˈsʌmbədi/', something: '/ˈsʌmθɪŋ/',
  some: '/sʌm/', sixteen: '/ˌsɪksˈtiːn/', sit: '/sɪt/',
  station: '/ˈsteɪʃn/', stand: '/stænd/',
  student: '/ˈstjuːdnt/', start: '/stɑːt/',
  stay: '/steɪ/', star: '/stɑː/', spelling: '/ˈspelɪŋ/',
  spring: '/sprɪŋ/', spend: '/spend/', sorry: '/ˈsɒri/',
  spell: '/spel/', special: '/ˈspeʃl/',
  south: '/saʊθ/', street: '/striːt/', space: '/speɪs/',
  speak: '/spiːk/', strong: '/strɒŋ/',
  television: '/ˈtelɪvɪʒn/', take: '/teɪk/',
  Sunday: '/ˈsʌndeɪ/', summer: '/ˈsʌmə/',
  swim: '/swɪm/', talk: '/tɔːk/', sweater: '/ˈswetə/',
  tall: '/tɔːl/', supermarket: '/ˈsuːpəmɑːkɪt/',
  table: '/ˈteɪbl/', sugar: '/ˈʃʊɡə/', sun: '/sʌn/',
  sunny: '/ˈsʌni/', telephone: '/ˈtelɪfəʊn/',
  teenager: '/ˈtiːneɪdʒə/',
  theatre: '/ˈθɪətə/', the: '/ðə/',
  thank: '/θæŋk/', third: '/θɜːd/',
  text: '/tekst/', thanks: '/θæŋks/',
  then: '/ðen/', there: '/ðeə/',
  thing: '/θɪŋ/', thirsty: '/ˈθɜːsti/',
  thousand: '/ˈθaʊznd/', tennis: '/ˈtenɪs/',
  ten: '/ten/', through: '/θruː/',
  this: '/ðɪs/', than: '/ðæn/', test: '/test/',
  too: '/tuː/', traffic: '/ˈtræfɪk/',
  topic: '/ˈtɒpɪk/', true: '/truː/',
  train: '/treɪn/', try: '/traɪ/',
  tooth: '/tuːθ/', time: '/taɪm/',
  tourist: '/ˈtʊərɪst/', title: '/ˈtaɪtl/',
  town: '/taʊn/', Thursday: '/ˈθɜːzdeɪ/',
  ticket: '/ˈtɪkɪt/', Tuesday: '/ˈtjuːzdeɪ/',
  today: '/təˈdeɪ/', to: '/tuː/', trip: '/trɪp/',
  upstairs: '/ˌʌpˈsteəz/', useful: '/ˈjuːsfl/',
  use: '/juːz/', up: '/ʌp/',
  understand: '/ˌʌndəˈstænd/', umbrella: '/ʌmˈbrelə/',
  vacation: '/veɪˈkeɪʃn/', visit: '/ˈvɪzɪt/',
  under: '/ˈʌndə/', uncle: '/ˈʌŋkl/',
  two: '/tuː/', very: '/ˈveri/',
  turn: '/tɜːn/', waiter: '/ˈweɪtə/',
  vegetable: '/ˈvedʒtəbl/', us: '/ʌs/',
  watch: '/wɒtʃ/', water: '/ˈwɔːtə/',
  website: '/ˈwebsaɪt/', wear: '/weə/',
  wall: '/wɔːl/', where: '/weə/',
  west: '/west/', when: '/wen/',
  wife: '/waɪf/', we: '/wiː/',
  which: '/wɪtʃ/', wash: '/wɒʃ/',
  welcome: '/ˈwelkəm/', weekend: '/ˌwiːkˈend/',
  walk: '/wɔːk/', Wednesday: '/ˈwenzdeɪ/',
  well: '/wel/', wake: '/weɪk/', week: '/wiːk/', without: '/wɪˈðaʊt/',
  young: '/jʌŋ/', you: '/juː/',
  woman: '/ˈwʊmən/', wrong: '/rɒŋ/',
  your: '/jɔː/', writer: '/ˈraɪtə/',
  year: '/jɪə/', would: '/wʊd/',
  yourself: '/jɔːˈself/', with: '/wɪð/',
  wonderful: '/ˈwʌndəfl/', work: '/wɜːk/',
  word: '/wɜːd/', yellow: '/ˈjeləʊ/',
  window: '/ˈwɪndəʊ/', win: '/wɪn/',
  will: '/wɪl/', writing: '/ˈraɪtɪŋ/',
  yesterday: '/ˈjestədeɪ/',
};

const VIETNAMESE = /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđĐ]/;

function checkQuestions(label, questions, lessonWords, expectedDifficulty) {
  const errors = [];
  const kinds = {};
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const n = i + 1;
    const kind = q.kind ?? 'choice';
    kinds[kind] = (kinds[kind] ?? 0) + 1;
    if (q.difficulty !== expectedDifficulty) errors.push(`${label} Q${n} difficulty=${q.difficulty}`);
    if (kind === 'choice') {
      if (!q.options || q.options.length < 2) errors.push(`${label} Q${n} options<2`);
      else if (q.options.indexOf(q.options[q.answer]) < 0 || q.answer < 0 || q.answer >= q.options.length) errors.push(`${label} Q${n} answer index bad`);
      // 答案按文字可解：answer 下标指向的选项必须非空
      if (!q.options[q.answer]) errors.push(`${label} Q${n} empty answer option`);
    } else if (kind === 'match') {
      const rights = (q.pairs ?? []).map((p) => p.right);
      const sorted = (arr) => [...arr].sort().join('|');
      if (sorted(q.matchRight ?? []) !== sorted(rights)) errors.push(`${label} Q${n} matchRight not a permutation of pair rights`);
      for (const p of q.pairs ?? []) {
        if (!lessonWords.has(p.left.toLowerCase())) errors.push(`${label} Q${n} match left not a lesson word: ${p.left}`);
      }
    } else if (kind === 'blank') {
      if (!lessonWords.has((q.answerText ?? '').toLowerCase())) errors.push(`${label} Q${n} fill answer not a lesson word: ${q.answerText}`);
      // 常规填空：完整句里须含答案词（允许复数形式，如 L5 困难第 9 题句中 bananas 对应 banana）；“按释义打词”题（题干即释义、无英文句）除外
      const sentence = q.sentence ?? '';
      const ans = (q.answerText ?? '').toLowerCase();
      const hasAnswerToken = sentence.split(/[^A-Za-z'-]+/).some((t) => { const tl = t.toLowerCase().replace(/^'+|'+$/g, ''); return tl === ans || tl === ans + 's' || tl === ans + 'es' || tl === ans + 'd' || tl === ans + 'ed' || tl === ans + 'ing' || (ans.endsWith('e') && tl === ans.slice(0, -1) + 'ing') || (ans.endsWith('ie') && tl === ans.slice(0, -2) + 'ying'); });
      const isTypeWord = q.q.includes('写出意思是');
      if (!hasAnswerToken && !isTypeWord) errors.push(`${label} Q${n} fill sentence lacks answer word`);
      if (isTypeWord && hasAnswerToken) errors.push(`${label} Q${n} type-word sentence leaks the answer`);
    } else {
      errors.push(`${label} Q${n} unexpected kind ${kind}`);
    }
    if (!q.explain) errors.push(`${label} Q${n} missing explain`);
  }
  return { errors, kinds };
}

async function main() {
  const { CEFR_LESSONS } = await loadCatalog();
  let failures = 0;
  for (const id of ['c-a1-1', 'c-a1-2', 'c-a1-3', 'c-a1-4', 'c-a1-5', 'c-a1-6', 'c-a1-7', 'c-a1-8', 'c-a1-9', 'c-a1-10', 'c-a1-11', 'c-a1-12', 'c-a1-13', 'c-a1-14', 'c-a1-15', 'c-a1-16', 'c-a1-17', 'c-a1-18', 'c-a1-19', 'c-a1-20', 'c-a1-21', 'c-a1-22', 'c-a1-23', 'c-a1-24', 'c-a1-25', 'c-a1-26', 'c-a1-27', 'c-a1-28', 'c-a1-29', 'c-a1-30', 'c-a1-31', 'c-a1-32', 'c-a1-33', 'c-a1-34', 'c-a1-35', 'c-a1-36', 'c-a1-37', 'c-a1-38', 'c-a1-39', 'c-a1-40', 'c-a1-41', 'c-a1-42', 'c-a1-43', 'c-a1-44', 'c-a1-45']) {
    const lesson = CEFR_LESSONS.find((s) => s.id === id);
    const ex = lesson.extracted;
    const lessonWords = new Set(lesson.words.map((w) => w.word.toLowerCase()));
    const errors = [];
    // 题量
    if (ex.practiceEasy.length !== 16) errors.push(`easy count ${ex.practiceEasy.length}/16`);
    if ((ex.practiceMedium ?? []).length !== 16) errors.push(`medium count ${(ex.practiceMedium ?? []).length}/16`);
    if ((ex.practiceHard ?? []).length !== 10) errors.push(`hard count ${(ex.practiceHard ?? []).length}/10`);
    if (ex.dictationWords.length !== 10) errors.push(`dictation count ${ex.dictationWords.length}/10`);
    // XP / 星数
    if (ex.cardsXp !== 35 || ex.practiceXp !== 50 || ex.mediumXp !== 65 || ex.hardXp !== 80 || ex.dictationXp !== 50) {
      errors.push(`XP mismatch cards=${ex.cardsXp} easy=${ex.practiceXp} medium=${ex.mediumXp} hard=${ex.hardXp} dict=${ex.dictationXp}`);
    }
    if (ex.totalStars !== 10) errors.push(`totalStars ${ex.totalStars}/10`);
    // 题目内容
    const m = checkQuestions(`${id} medium`, ex.practiceMedium ?? [], lessonWords, '中等');
    const h = checkQuestions(`${id} hard`, ex.practiceHard ?? [], lessonWords, '困难');
    errors.push(...m.errors, ...h.errors);
    // 发音词表：长度、子集、音标
    const pron = [['easy', ex.pronEasy, 7], ['medium', ex.pronMedium, 8], ['hard', ex.pronHard, 10]];
    for (const [key, list, size] of pron) {
      if ((list ?? []).length !== size) errors.push(`pron ${key} count ${(list ?? []).length}/${size}`);
      for (const w of list ?? []) {
        if (!lessonWords.has(w.toLowerCase())) errors.push(`pron ${key} not a lesson word: ${w}`);
        const wd = lesson.words.find((x) => x.word.toLowerCase() === w.toLowerCase());
        if (EXPECTED_IPA[w] && wd && wd.phonetic !== EXPECTED_IPA[w]) {
          errors.push(`pron ${key} IPA mismatch ${w}: stored ${wd.phonetic} vs brief ${EXPECTED_IPA[w]}`);
        }
        if (!EXPECTED_IPA[w]) errors.push(`pron ${key} word ${w} has no brief IPA to cross-check`);
      }
    }
    // 无越南语字符：新档题目与发音词表（例外：第 29 课中等第 9 题原站选项 A/C/D 本身就是越南语词
    // “Tháng / Ngày / Tuần”——原站照原样收录的干扰项，不是翻译漏网；此处先剔除该已知项再检查）
    const newText = JSON.stringify([ex.practiceMedium, ex.practiceHard, ex.pronEasy, ex.pronMedium, ex.pronHard]).replace(/Tháng|Ngày|Tuần/g, '');
    if (VIETNAMESE.test(newText)) errors.push('Vietnamese characters found in new tier data');
    // 第 1 课中等第 10 题：a 的配对须为正确含义“辅音前”（原站右列误写“元音前”，按反馈解释收录）
    if (id === 'c-a1-1') {
      const q10 = (ex.practiceMedium ?? [])[9];
      const pairA = (q10?.pairs ?? []).find((p) => p.left === 'a');
      if (pairA?.right !== '一个（不定冠词，用于辅音前）') errors.push(`L1 M10 pair for a is not the correct meaning: ${pairA?.right}`);
    }
    // 发音覆盖提示（非错误，原站行为）：每课发音三档合起来只覆盖 12/13 词，各漏一词
    const pronUnion = new Set([...(ex.pronEasy ?? []), ...(ex.pronMedium ?? []), ...(ex.pronHard ?? [])].map((w) => w.toLowerCase()));
    const uncovered = lesson.words.map((w) => w.word).filter((w) => !pronUnion.has(w.toLowerCase()));
    const coverageNote = uncovered.length ? ` | pron omits: ${uncovered.join(', ')}` : '';
    failures += errors.length;
    console.log(`${id}: medium kinds ${JSON.stringify(m.kinds)} | hard kinds ${JSON.stringify(h.kinds)} | ${errors.length} errors${errors.length ? ` (${errors.slice(0, 10).join('; ')})` : ''}${coverageNote}`);
  }
  console.log(failures === 0 ? 'AUDIT PASS' : `AUDIT FAIL: ${failures} errors`);
  if (failures) process.exitCode = 1;
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
