import type { Chapter } from '../content/types'
import { Callout, ChapterLink, Term, ReadingNote } from '../components/content'
import { Who } from '../components/history'
import { FigAmpere, FigAround, FigElectromagnet, FigGenerator, FigMagnetCoil, FigMotor, FigOersted, FigRing, FigRoad, FigRotation } from '../figures/ch08'

const chapter: Chapter = {
  key: '8',
  part: 'p2',
  title: '電流と磁気、電磁誘導',
  summary: '電池をつなぐと、触れていない方位磁針が動きました。電気で磁石を動かせるなら、磁石で電気を取り出せるのか。その問いから発電機が生まれました。',
  goals: [
    '1820年まで、電気と磁気がどう考えられていたかを説明できる',
    'エルステッドとアンペールの発見の内容を、方位磁針と導線の図を使って説明できる',
    'ファラデーの電磁回転と電磁誘導の実験で、何が起こったかを説明できる',
    '発電機とモーターが、電流の向きをどう変えながら動くかを説明できる',
  ],
  prerequisites: ['6'],
  people: ['oersted', 'faraday'],
  events: [
    { year: 1820, title: 'エルステッドの発見', note: '電流を流した導線のそばで方位磁針が振れることを示し、電気と磁気の結びつきを初めてはっきり示した。', people: ['oersted'], section: 'oersted' },
    { year: 1820, title: '平行な電流の間の力', note: 'アンペールが、平行な2本の電流は同じ向きなら引き合い、逆向きなら反発し合うことを示した。', section: 'ampere' },
    { year: 1821, title: 'ファラデーの電磁回転', note: '電流を流した導線が磁石のまわりを回り続ける装置を作り、電流で物を動かし続けられることを示した。', people: ['faraday'], section: 'rotation' },
    { year: 1831, title: '電磁誘導の発見', note: 'ファラデーが、電流を入れたり切ったり磁石を動かしたりすると、別のコイルに電流が流れることを見つけた。', people: ['faraday'], section: 'induction' },
  ],
  sources: [
    { title: 'Faraday’s Law（OpenStax）', href: 'https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law', note: 'コイルを通る磁場の変化、ファラデーの二つの回路の実験。', accessedAt: '2026-11-28' },
    { title: 'ファラデーの誘導リング（王立研究所、1831年の実物）', href: 'https://www.rigb.org/explore-science/explore/collection/michael-faradays-ring-coil-apparatus', note: '鉄の輪に巻いた二つの導線と、一方からもう一方への短時間の電流。', accessedAt: '2026-11-29' },
  ],
  sections: [
    {
      id: 'questions',
      title: '磁石に触れずに針を動かす',
      body: (
        <>
          <p>こすった下じきは紙を引きます。磁石は鉄を引きます。よく似ていますが、18世紀の終わりまで、多くの人は電気と磁気を別々に考えていました。雷のあとに方位磁針の極が変わることは知られていましたが、理由は分かりませんでした。</p>
          <p>1800年にボルタが電池を発表します（<ChapterLink n="6" />）。電気を流し続けられれば、方位磁針に何が起きるかを落ち着いて調べられます。デンマークの<Who id="oersted">エルステッド</Who>は自然のさまざまな力に共通の仕組みがあると考え、1812年の本で電気と磁気の関係を実験で調べるよう提案しました。</p>
          <ReadingNote level="supplement" title="針の振れから発電機までの年表">
            <FigRoad />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'oersted',
      title: '針は導線に沿わず、横へ振れた',
      body: (
        <>
          <p>エルステッドの回想では、1820年の春、大学の講義で導線を方位磁針のそばに置き、電気を流しました。針はわずかに振れました。夏に大きな電池を使って繰り返すと、電気の流れを逆にしたとき、針も逆に振れました。</p>
          <FigOersted />
          <p>針は導線の方を向くのではなく横へ振れました。導線のまわりで針を置く場所を変えると、針はどこでも導線を囲む円に沿って向きを変えます。</p>
          <Callout kind="evidence" title="講義中の偶然といわれる発見">
            <p>本人の回想では、針が横に振れると予想していて、講義中に初めて試しました。イタリアのロマニョージが1802年に行った実験の記録からは、電流そのものによる振れだったか判断できません。</p>
          </Callout>
          <ReadingNote level="supplement" title="導線の周りに針を並べると">
            <FigAround />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'ampere',
      title: '二本の導線は引き合うか',
      body: (
        <>
          <p>1820年9月、パリでアラゴがエルステッドの実験を見せました。知らせを受けたアンペールは、磁石の代わりに二本目の導線を並べました。電流を同じ向きに流すと二本は引き合い、逆向きなら押し合いました。</p>
          <FigAmpere />
          <p>導線を何回も巻いた<Term def="導線を何回も円く巻いたもの。電流を流すと、両端がN極とS極になり、棒磁石と同じはたらきをする。" en="coil">コイル</Term>に電気を流すと、棒磁石と似たはたらきになります。アンペールは、磁石の中にも目に見えない小さな電流が流れていると考えました。</p>
          <p>シュヴァイガーは針のまわりに導線を何回も巻き、弱い電流でも針が振れるようにしました。これが<Term def="導線を巻いた中に置いた磁針の振れで、電流が流れているかどうかと、その向きや強さを調べる道具。" en="galvanometer">検流計</Term>のもとです。スタージャンは鉄の芯に導線を巻き、電流で磁力を変えられる<Term def="鉄の芯にコイルを巻き、電流を流したときだけ強い磁石になるようにしたもの。電流を切ると、磁石のはたらきはほとんどなくなる。" en="electromagnet">電磁石</Term>を作りました。ジョセフ・ヘンリーは、絶縁した導線を何重にも巻いて力を強めました。</p>
          <ReadingNote level="supplement" title="スイッチで磁石を強くする">
            <FigElectromagnet />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'rotation',
      title: '針が少し振れるなら、一周できるか',
      body: (
        <>
          <p>ロンドンの<Who id="faraday">マイケル・ファラデー</Who>は製本工の見習いから、王立研究所の実験助手になりました。1821年、導線が磁石のまわりを自由に動ける装置を作りました。電気を流すと、導線は磁石のまわりを回り続けました。</p>
          <FigRotation />
          <p>電気を流している間、回転を続けられることが分かりました。同じ関係を逆に使って、磁石から電気の流れを取り出せるでしょうか。</p>
        </>
      ),
    },
    {
      id: 'induction',
      title: '電流が流れたのはスイッチを入れた瞬間',
      body: (
        <>
          <p>1831年8月、ファラデーは鉄の輪の左右に別々の導線を巻き、一方は電池、もう一方は検流計につなぎました。導線どうしは触れません。電池につないだ瞬間だけ、もう一方の針が振れます。電流が流れ続ける間、針は元に戻ります。電池を切る瞬間は反対に振れました。</p>
          <FigRing />
          <p>図の右側にあるのが検流計です。スイッチを入れたときと切ったときで、検流計の針は反対向きに振れます。どちらも振れるのは一瞬です。</p>
          <p>棒磁石を導線の輪へ差し込んだときにも、針が振れました。磁石を止めると針は戻り、引き抜くと逆へ振れます。磁気のはたらきが変わった間に電気の流れが生まれる現象を<Term  def="コイルの近くで磁石を動かしたり、近くのコイルの電流を変えたりして、コイルを通る磁石のはたらきを変えると、コイルに電流が流れる現象。1831年にファラデーが発見した。"  en="electromagnetic induction">電磁誘導</Term>といいます。</p>
          <ReadingNote level="supplement" title="磁石を動かす向きを変えて比べる">
            <FigMagnetCoil />
          </ReadingNote>
          <p>ファラデーは銅の円板を磁石のそばで回し、電気を流し続ける装置も作りました。</p>
        </>
      ),
    },
    {
      id: 'machines',
      title: '回すと電流ができ、電流で回る',
      body: (
        <>
          <p>フランスの器具職人ピクシーは1832年、取っ手を回すと磁石が動き、導線に電気が流れる<Term def="コイルと磁石の一方を回し、電磁誘導によって電流を作り出す装置。" en="generator">発電機</Term>を作りました。アンペールの助けを借り、つながりを切り替えて電流の向きをそろえる<Term def="発電機やモーターの軸に付ける、2つ以上に分かれた輪。回転に合わせて、外の導線とコイルのつなぎ方を入れ替える。" en="commutator">整流子</Term>も加えました。</p>
          <p>これと反対に、電気を流して回し続けるのが<Term def="電流と磁石の間にはたらく力を使って、軸を回し続ける装置。電動機ともいう。" en="motor">モーター</Term>です。ヤコビは1830年代にモーターを改良し、人を乗せたボートを動かしました。1860年代にはジーメンスなどが、発電機が作る電流を自らの電磁石に使う方法を開発しました。発電所でタービンを回す仕事や、家電で電気を回転に変える仕事に、今もこの二つの関係が生きています。</p>
          <ReadingNote level="supplement" title="発電機とモーターの中を比べる">
            <FigGenerator />
            <FigMotor />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'summary',
      title: '次の章へ',
      body: (
        <>
          <p>離れたところの磁石を動かすと、導線に電気が流れました。磁石と導線の間では何が変わったのでしょうか。<ChapterLink n="9" />では、ファラデーがその空間をどう描いたかを追います。</p>
        </>
      ),
    },
  ],
}

export default chapter
