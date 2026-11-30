import type { Chapter } from '../content/types'
import { ChapterLink, Term, ReadingNote } from '../components/content'
import { Who } from '../components/history'
import { FigArrange, FigBox, FigCount4, FigDemon, FigDist, FigReverse, FigRoad, FigSpread, FigWallHit, FigZigzag } from '../figures/ch14'

const chapter: Chapter = {
  key: '14',
  part: 'p3',
  title: '分子の運動としての熱',
  summary: '香水のにおいは、なぜ部屋のすみまで一瞬では届かないのでしょう。分子の動きを考えた研究者たちはこの疑問に答え、熱を確率という新しい道具で調べ始めました。',
  goals: [
    '飛び回る分子の考えと、においの広がりがどう両立するか',
    'マクスウェルの予言を、どんな実験で試したか',
    'ボルツマンが、分子の運動と熱の向きをどう結びつけたか',
  ],
  prerequisites: ['3', '11', '12', '13'],
  people: ['clausius', 'maxwell', 'boltzmann', 'planck'],
  events: [
    { year: 1857, title: '気体分子運動論', note: 'クラウジウスが、気体の圧力と温度を分子の運動で説明し、0℃の酸素の分子が毎秒461mで動くと計算した。', people: ['clausius'], section: 'clausius' },
    { year: 1860, yearLabel: '1859〜1860年', title: '分子の速さの分布', note: 'マクスウェルが確率を使い、気体の分子の速さがどのように分布するかを示した。', people: ['maxwell'], section: 'maxwell' },
    { year: 1867, title: 'マクスウェルの悪魔', note: 'マクスウェルが、分子を見分けて仕切りの穴を開け閉めする存在を考え、熱力学第二法則が統計的な法則であることを示した。', people: ['maxwell'], section: 'demon' },
    { year: 1877, title: 'エントロピーと確率', note: 'ボルツマンが、エントロピーを同じ見かけの状態をつくる分子の並び方の数と結びつけた。', people: ['boltzmann'], section: 'boltzmann' },
  ],
  sources: [
    { title: 'On the Nature of the Motion which we call Heat（クラウジウス、1857年）', href: 'https://web.lemoyne.edu/giunta/CLAUSIUS57.html', note: '気体の圧力を、粒の衝突から説明する議論。', accessedAt: '2026-11-29' },
    { title: 'Pressure, Temperature, and RMS Speed（OpenStax）', href: 'https://openstax.org/books/university-physics-volume-2/pages/2-2-pressure-temperature-and-rms-speed', note: '壁と粒子の衝突による圧力、絶対温度と平均運動エネルギー。', accessedAt: '2026-11-28' },
    { title: 'Ludwig Boltzmann の1877年論文・英訳（Entropy、2015年）', href: 'https://www.aquila.infn.it/ciuchi/didattica/MS/Notes/02_Foundations/references/Boltzmann77.pdf', note: '同じ見かけを作る分子の組み合わせとエントロピー。', accessedAt: '2026-11-28' },
    { title: 'Experimental verification of Landauer’s principle（Bérut ほか、2012年）', href: 'https://www.physics.rutgers.edu/~morozov/677_f2017/Physics_677_2017_files/Berut_Lutz_Nature2012.pdf', note: '熱を出す記憶の消去と、その下限を調べた実験。', accessedAt: '2026-11-28' },
  ],
  sections: [
    {
      id: 'questions',
      title: '香水のにおいはなぜ少しずつ届くのか',
      body: (
        <>
          <p>瓶のふたを開けたばかりのとき、においはまず近くで感じます。しばらくすると離れた場所にも届きます。部屋の空気が目には静かに見えるときにも、何かが移り続けています。</p>
          <p>前の章で、熱が移る向きには決まりがあることを見ました。19世紀半ばには、空気や水を作る小さな粒の動きから、その決まりが生まれるわけを調べようとする人たちがいました。</p>
          <ReadingNote level="supplement" title="分子の動きから熱を説明した人たち">
            <FigRoad />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'pressure',
      title: '見えない空気が壁を押す',
      body: (
        <>
          <p>自転車のタイヤは、空気を入れると内側から押されて張ります。決まった広さの面を押す力の強さを<Term def="面を押す力の強さを、1平方メートルあたりなど、決まった広さあたりの力で表したもの。単位はパスカル（Pa）。" en="pressure">圧力</Term>といいます。</p>
          <p>空気が小さな粒からできていると考えてみましょう。粒が壁に当たって跳ね返るたび、壁も押されます。一粒の力は小さくても、何度もぶつかれば、壁には絶えず力がかかります。</p>
          <FigWallHit />
          <ReadingNote level="supplement" title="空気を狭い容器に入れたら">
            <p>同じ粒の数のまま、入れ物を小さくすると、一つの壁に粒が当たる回数が増えます。温度を同じにして比べると、圧力は大きくなります。</p>
            <FigBox />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'clausius',
      title: '速く走っては、ぶつかる',
      body: (
        <>
          <p>1857年、<Who id="clausius">クラウジウス</Who>は、気体の粒を飛び回る分子として扱いました。壁に当たる動きから、測定できる圧力を説明できます。このように気体の性質を分子の動きから説明するのが<Term def="気体はたくさんの分子からできていて、分子が飛び回ってぶつかり合っていると考え、気体の圧力や温度などの性質を分子の運動から説明する理論。" en="kinetic theory of gases">気体分子運動論</Term>です。</p>
          <p>クラウジウスの計算では、分子は毎秒数百メートルの速さで動きます。それほど速いなら、なぜにおいは一瞬で部屋に広がらないのでしょうか。オランダの気象学者バイス・バロットは1858年、この食い違いを指摘しました。</p>
          <FigZigzag />
          <p>クラウジウスは、分子がほかの分子にぶつかることを考えました。道筋は図のように、短い間隔で折れ曲がります。分子は速くても、出発点から少しずつしか離れません。一度ぶつかってから次にぶつかるまでに進む距離の平均を<Term def="気体の分子が、ほかの分子とぶつかってから次にぶつかるまでに進む距離の平均。クラウジウスが1858年に考えた。" en="mean free path">平均自由行程</Term>と呼びます。</p>
        </>
      ),
    },
    {
      id: 'maxwell',
      title: '一粒の速さから、集まりの予言へ',
      body: (
        <>
          <p>分子の速さはみな同じでしょうか。ぶつかるたび、一方が速くなり、もう一方が遅くなることがあります。1860年、<Who id="maxwell">ジェームズ・クラーク・マクスウェル</Who>は、速い粒と遅い粒が、集まりの中にどのくらいいるかを調べました。起こりやすさを数で表したものを<Term def="物事の起こりやすさを、0から1までの数で表したもの。サイコロを振って1の目が出る確率は6分の1。" en="probability">確率</Term>といいます。</p>
          <ReadingNote level="supplement" title="分子の速さがばらばらになっていく様子">
            <FigSpread />
          </ReadingNote>
          <p>分子の速さがばらばらでも、分子の集まりの性質は予想できます。たとえば空気の中で板を回すと、板に触れた空気も動きます。マクスウェルは、動き出した空気の層が、その隣の層をどれほど引っ張るかを考えました。一般的な圧力の範囲では、空気が濃くても薄くても、層を引っ張る力はほとんど変わらないという意外な予想でした。マクスウェルは空気の中でガラス板を回し、この予想を確かめました。</p>
          <ReadingNote level="advanced" title="温めたときの速さの分布">
            <p>同じ種類の分子を比べると、温めた方に速い分子が多くなります。図では、山の位置が速い方に移ります。山が低く広がるのは、速さの散らばる範囲も広くなるためです。</p>
            <FigDist />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'boltzmann',
      title: 'すべての分子を逆向きにしたら',
      body: (
        <>
          <p>箱の片側だけに気体を入れて仕切りを外すと、分子は箱全体に広がります。途中で分子を一斉に逆向きにできたら、気体はまた片側に戻るのではないか。1876年、ロシュミットは、力学に従う分子にそのような道筋があると指摘しました。</p>
          <FigReverse />
          <p><Who id="boltzmann">ルートヴィッヒ・ボルツマン</Who>は、1877年の論文で、見た目が同じ状態を作る分子の並び方を数えました。図で四つの分子を比べると、全部を左に置く並び方は一通りです。左右に二つずつなら六通りあります。</p>
          <FigCount4 />
          <p>確率を考えると、分子が散らばる道筋の方がはるかにありふれています。広がった状態に対応する並び方は分子が多いほど圧倒的に多くなります。ボルツマンはその数と、クラウジウスのエントロピーを結びつけました。</p>
          <ReadingNote level="advanced" title="分子の数を増やすと何が変わるか">
            <p>四つであれば、すべての分子が同じ側に集まることも十分にあり得ます。分子が数十個に増えるだけで、集まる並び方の割合はぐっと小さくなります。</p>
            <FigArrange />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'demon',
      title: '分子一個ずつを選んだら',
      body: (
        <>
          <p>1867年、マクスウェルは友人テイトへの手紙で、仕切りの小窓を開け閉めする存在を想像しました。速い分子だけを片側に通し、遅い分子をもう一方に分ければ、気体の左右に温度差が生まれます。この想像上の存在が<Term def="分子を一つずつ見分けて仕切りの穴を開け閉めし、仕事をせずに気体の片側を熱く、反対側を冷たくする想像上の存在。マクスウェルが1867年に考えた。" en="Maxwell's demon">マクスウェルの悪魔</Term>です。</p>
          <FigDemon />
          <p>この問いは、粒を見分けた情報をどこに記録し、どう使うかという研究につながりました。2012年には記憶を消すときに周りに出る熱を測る実験も行われました。</p>
          <ReadingNote level="supplement" title="情報を消して同じ装置を使い続ける">
            <p>1961年にランダウアーは、記録を一定の温度で決まった値に戻すとき、放つ熱には平均で下限があると考えました。ベネットは1982年、仕切りの操作に使った記憶の消去まで含めて数えると、第二法則の破れにはならないと論じました。2012年には小さな粒の位置を記録に使い、消去に伴う熱を測りました。</p>
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'summary',
      title: '分子は計算の道具か、実在するか',
      body: (
        <>
          <p>分子の動きに力学の決まりを使い、集まりには確率を使う。この組み合わせで、冷めたコーヒーが自然には温まり直さないわけを説明できるようになりました。</p>
          <p>一方で、計算に役立つ分子が本当にそこにあるかは、別の問いでした。<ChapterLink n="15" />では、顕微鏡で見える粒の動きから、その答えを探します。</p>
        </>
      ),
    },
  ],
}

export default chapter
