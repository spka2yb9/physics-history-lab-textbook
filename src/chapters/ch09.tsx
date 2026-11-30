import type { Chapter } from '../content/types'
import { ChapterLink, Term, ReadingNote } from '../components/content'
import { Who } from '../components/history'
import { FigEField, FigFarField, FigFilings, FigFour, FigGap, FigSpeeds, FigUnify, FigVortex, FigWave, FigWeber } from '../figures/ch09'

const chapter: Chapter = {
  key: '9',
  part: 'p2',
  title: '場の考え方とマクスウェルの統一',
  summary: '光を使わずに計算した波の速さが、測った光の速さとほぼ一致しました。鉄粉の並び方を調べた研究が、電気・磁気・光を結びつけました。',
  goals: [
    '離れた物どうしの間の力について、遠隔作用の考えと場の考えの違いを説明できる',
    'ファラデーの力線と、電場・磁場という場の考え方を説明できる',
    'マクスウェルの理論を、電場と磁場についての4つの関係として言葉で説明できる',
    '電気と磁気の測定から計算した波の速さが光の速さとほぼ一致したことが、なぜ「光は電磁波である」という結論の決め手になったかを説明できる',
  ],
  prerequisites: ['6', '7', '8'],
  people: ['faraday', 'maxwell', 'newton'],
  events: [
    { year: 1846, title: '光は力線の振動か', note: 'ファラデーが、光は力線を伝わる振動かもしれないという考えを、手紙の形で発表した。', people: ['faraday'], section: 'faraday' },
    { year: 1862, yearLabel: '1861〜1862年', title: '電磁気の波の速さを計算', note: 'マクスウェルが、電気と磁気の測定から計算した波の速さが、光の速さとほぼ一致することを示した。', people: ['maxwell'], section: 'speed' },
    { year: 1864, title: '電磁場の理論を発表', note: 'マクスウェルが電磁場の理論を王立協会で発表し、光は電磁気の法則に従って場を伝わる波だと結論した。', people: ['maxwell'], section: 'maxwell' },
    { year: 1873, title: '『電気磁気論』', note: 'マクスウェルが、それまでの電気と磁気の研究を1冊の本にまとめた。', people: ['maxwell'], section: 'maxwell' },
  ],
  sources: [
    { title: 'A Dynamical Theory of the Electromagnetic Field（James Clerk Maxwell、1865年）', href: 'https://jimclifford.ca/philosophical-transactions-ocr-1665-1869/articles/jstor-108892/', note: '電磁場を使う理由と、電気の実験から得た速さを光速と比較した原論文。', accessedAt: '2026-11-28' },
    { title: 'Maxwell’s Equations and Electromagnetic Waves（OpenStax）', href: 'https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves', note: '現代の4法則、板のすき間で変化する電場、真空の電磁波。', accessedAt: '2026-11-28' },
    { title: 'ニュートンからベントリーへの手紙（Newton Project）', href: 'https://www.newtonproject.ox.ac.uk/view/texts/normalized/THEM00258', note: '離れた物が何も介さずに力を及ぼすと考えることへの疑問。', accessedAt: '2026-11-29' },
  ],
  sections: [
    {
      id: 'questions',
      title: '磁石と針の間には何がある',
      body: (
        <>
          <p>磁石を動かすと、離れた方位磁針が回ります。磁石と針の間では何が起きているのでしょうか。</p>
          <p>ニュートンの万有引力の計算では、離れた二つの物の間に、距離に応じた力がはたらきます。力を伝えるものを数えず、物どうしが直接力を及ぼすという扱い方を<Term def="離れた物どうしの間に、間の空間を介さずに力が直接はたらくという考え。力が伝わるのにかかる時間は考えに入れない。">遠隔作用</Term>と呼びます。</p>
          <p><Who id="newton">ニュートン</Who>自身は、何も介さずに物が力を及ぼし合うという考えに疑問を持っていました。1693年、ベントリーへの手紙にその疑問を書き残しています。19世紀にはウェーバーが、電気の粒どうしが直接及ぼす力で、電気や磁気を説明しようとしました。</p>
          <ReadingNote level="supplement" title="影響が届く二つの考え方">
            <FigFarField />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'faraday',
      title: '鉄粉の線を、空間の手がかりにする',
      body: (
        <>
          <p>磁石の上に紙を置いて鉄粉をまくと、粉がすじに沿って並びます。<Who id="faraday">ファラデー</Who>は、鉄粉を取り除いた後も、その場所には磁気のはたらきがあると考えました。</p>
          <p>方位磁針を置く位置を変えると、向く方向も変わります。こうして場所ごとに磁気の向きと強さを示すのが<Term en="magnetic field" def="磁石や電流のまわりで、場所ごとに方位磁針のN極が向く方向と磁気のはたらきの強さを表す場。">磁場</Term>です。場所ごとに量が決まるものを<Term def="空間の各点ごとに、向きと強さをもつ量（温度のように大きさだけの量のこともある）が決まっているもの。電場や磁場がその例。">場</Term>といい、矢印の向きをつないで描いた線を<Term def="電気や磁気の力がはたらく向きを、空間の中でつないで描いた線。線の向きが力の向きを、線の混み具合が力の強さを表す。ファラデーが考えた。">力線</Term>と呼びます。</p>
          <FigFilings />
          <p>電気にも、同じように場所ごとのはたらきがあります。＋の電気を帯びた小さな球を置くと、どちらへどれほど押されるかを場所ごとに示せます。それを<Term def="各点で、小さな正の電荷が受ける力を、その電荷の量で割って表した場。">電場</Term>と呼びます。1846年、ファラデーは、光は力線を伝わる揺れかもしれないと発表しました。</p>
          <ReadingNote level="supplement" title="電気のはたらきを矢印や線で描く">
            <FigEField />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'maxwell',
      title: '電流が通れない所に磁気が届く',
      body: (
        <>
          <p>スコットランドの<Who id="maxwell">ジェームズ・クラーク・マクスウェル</Who>は、ファラデーの線を計算で表そうとしました。1855年からの論文では、線に沿って液体が流れる様子を借りて考えました。1861年からの論文では、渦とその間の粒が回る模型を使いました。</p>
          <p>電池につないだ二枚の金属板を考えます。板の間にすき間があるので、電気の粒はそこを通れません。それでも電気が板にたまっていく間は、板の間の電場が強くなっていきます。マクスウェルは、電場の変化も周りの磁場に関わると考えました。</p>
          <FigGap />
          <p>1864年に王立協会で読んだ論文では、渦の模型に頼らず、電場と磁場の関係を表しました。1873年には、それまでの研究を『電気磁気論』にまとめました。今よく使われる四つの式の形を整えたのは、のちのヘヴィサイドらです。</p>
          <ReadingNote level="supplement" title="渦の模型と、今の四つの関係">
            <FigVortex />
            <FigFour />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'speed',
      title: '別々の実験が同じくらいの速さを示す',
      body: (
        <>
          <p>この理論から、電気と磁気の変化が、空間を波として伝わると考えられます。マクスウェルは、ウェーバーとコールラウシュが電気と磁気を測った結果から、その波の速さを計算しました。</p>
          <p>1861〜1862年の論文で、マクスウェルはその値をフィゾーが光と歯車で測った値と比べました。1865年の論文では、フーコーが光について測った値も比べました。違う方法で同じくらいの速さが出たことから、マクスウェルは、光自体が電気と磁気の波だと結論しました。</p>
          <FigSpeeds />
          <ReadingNote level="supplement" title="電気と磁気の測定から速さを求めた順序">
            <FigWeber />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'light',
      title: '光は電気と磁気の変化が進む波',
      body: (
        <>
          <p>波が通ると、その場所の電場と磁場の強さや向きが変わります。次の場所でも同じ変化が起きます。こうして進む波を<Term def="電場と磁場が結びつき、空間を伝わっていく波。真空の中を1秒に約30万kmの速さで進む。光は電磁波の一種である。">電磁波</Term>といいます。電場と磁場の変化はそろって進みます。</p>
          <ReadingNote level="supplement" title="波全体と、動かない一つの場所を比べる">
            <FigWave />
          </ReadingNote>
          <p>マクスウェルは1865年の論文で、自分の波の考えが、ファラデーが1846年に示した考えとよく重なると述べました。ファラデーの図の考えを受け継いだことで、波の速さまで見通せるようになったのです。</p>
        </>
      ),
    },
    {
      id: 'after',
      title: '見える色の外にも波があるはずだ',
      body: (
        <>
          <p>この理論では目に見える光の範囲を外れた波も考えられます。マクスウェルは1879年に亡くなり、そのような波を作ってとらえる実験を見届けられませんでした。</p>
          <ReadingNote level="supplement" title="電気・磁気・光が結びつくまで">
            <FigUnify />
          </ReadingNote>
          <p>波を伝えるものがあるのか、波の速さを何に対して測るのかという問いも残りました。それが<ChapterLink n="16" />と<ChapterLink n="17" />で、光と時間の見方を変えます。</p>
        </>
      ),
    },
    {
      id: 'summary',
      title: '次の章へ',
      body: (
        <>
          <p>歯車で測った光の速さと、電気と磁気から計算した波の速さが近いと分かりました。<ChapterLink n="10" />では、ヘルツが目に見えない波を作り、光と同じ性質があるかを調べます。</p>
        </>
      ),
    },
  ],
}

export default chapter
