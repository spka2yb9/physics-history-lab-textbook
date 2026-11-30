import type { Chapter } from '../content/types'
import { Callout, ChapterLink, Term, ReadingNote } from '../components/content'
import { Who } from '../components/history'
import { FigDistance, FigForces, FigGalvaniVolta, FigGray, FigKite, FigLeyden, FigPile, FigRoad, FigRub, FigTorsion } from '../figures/ch06'

const chapter: Chapter = {
  key: '6',
  part: 'p2',
  title: '静電気から電池まで',
  summary: 'こすった琥珀が紙を引くのと、雷雲から火花が出るのは、どちらも電気のはたらきです。二つの現象を結びつけた実験から、カエルの脚が動く理由をめぐって電池が生まれるまでをたどります。',
  goals: [
    'こすった物が電気を帯びる理由と、電気の力の向き（同じ種類は押し合い、違う種類は引き合う）を説明できる',
    'グレイの実験をもとに、導体と絶縁体の違いを説明できる',
    'フランクリンの凧の実験で何が確かめられたか、なぜ危険なのかを説明できる',
    'クーロンが測った、電気の力と距離の関係を説明できる',
    'ガルヴァーニとボルタの考えの違いと、ボルタの電池によって何ができるようになったかを説明できる',
  ],
  prerequisites: ['1', '2'],
  people: ['franklin', 'volta'],
  events: [
    { year: 1729, title: '電気の伝導の発見', note: 'グレイが、電気は麻ひもや金属を伝わり、絹では伝わらないことを見つけ、導体と絶縁体を区別するもとになった。', section: 'conductors' },
    { year: 1752, title: '雷が電気だと確かめる', note: '5月にダリバールが絶縁した鉄の棒で、6月にフランクリンが凧で、雷雲が電気を帯びていることを確かめた。', people: ['franklin'], section: 'franklin' },
    { year: 1785, title: 'クーロンの法則', note: 'クーロンがねじればかりで電気の力を測り、距離が2倍になると力が4分の1になることを示した。', section: 'coulomb' },
    { year: 1800, title: 'ボルタの電池', note: 'ボルタが、銀と亜鉛の円板と塩水をしみこませた厚紙を積み重ねた装置を報告し、電流を流し続けられるようになった。', people: ['volta'], section: 'battery' },
  ],
  sources: [
    { title: 'Conductors, Insulators, and Charging by Induction（OpenStax）', href: 'https://openstax.org/books/university-physics-volume-2/pages/5-2-conductors-insulators-and-charging-by-induction', note: '導体と絶縁体、中性の物が帯電した物に引かれる仕組み。', accessedAt: '2026-11-28' },
    { title: 'Coulomb’s Law（OpenStax）', href: 'https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law', note: 'ねじりを使った力の測定と距離の二乗に反比例する法則。', accessedAt: '2026-11-28' },
    { title: 'ボルタからバンクスへの手紙（1800年）', href: 'https://knowledge.electrochem.org/estir/hist/hist-01-Volta-1.pdf', note: '異なる金属と湿った材料を重ねた装置を報告した原著。', accessedAt: '2026-11-29' },
  ],
  sections: [
    {
      id: 'questions',
      title: 'こすった下じきが紙を引く',
      body: (
        <>
          <p>下じきを布でこすると、細かな紙が吸いつきます。昔は、木の樹脂が長い間に固まった琥珀（こはく）でも、同じことが知られていました。英語で電気を意味する electricity のもとには、琥珀を表すギリシャ語があります。</p>
          <p>1600年、イギリスの医師ギルバートは、こすった琥珀が物を引くことと、磁石が鉄を引くことを区別しました。こすった物などにたまる電気を<Term def="物の表面などにたまって、流れずにとどまっている電気。物をこすり合わせると生じ、軽い物を引きつけたり、火花を飛ばしたりする。" en="static electricity">静電気</Term>と呼びます。物が帯びている電気が<Term def="物が帯びている電気。＋（正）と−（負）の2種類があり、同じ種類どうしは押し合い、違う種類どうしは引き合う。" en="electric charge">電荷</Term>です。当時は、どうすれば電気を離れたところへ運べるかも分かっていませんでした。</p>
          <ReadingNote level="supplement" title="こすった物の中で何が移るか">
            <p>18世紀には知られていませんでしたが、現在では小さな粒である電子が一方から他方へ移ることが分かっています。電子は<ChapterLink n="22" />で登場します。</p>
            <FigRub />
            <FigRoad />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'conductors',
      title: 'つり下げる糸を替えると',
      body: (
        <>
          <p>1729年、イギリスのグレイは、こすったガラス管の口にさしたコルクにも電気が伝わると気づきました。もっと遠くへ運ぶために、協力者ウィーラーの屋敷で、麻ひもを梁（はり）からつりました。</p>
          <FigGray />
          <p>麻ひもを絹でつるすと、電気はひもの先まで届きました。絹を真ちゅうの針金に替えると、先の玉は軽い物を引かなくなりました。電気が針金を通って逃げたのです。金属のように電気が通りやすい物を<Term def="金属や、水を含んだ物のように、電気をよく通す物。" en="conductor">導体</Term>、絹のように通りにくい物を<Term def="ガラス、絹、ゴムのように、電気をほとんど通さない物。" en="insulator">絶縁体</Term>といいます。</p>
          <p>グレイの論文を読んだフランスのデュ・フェは、1733年に、電気を帯びた物が引き合う場合と押し合う場合を区別しました。こすったガラスどうしは押し合います。ガラスとこすった樹脂は引き合います。</p>
          <ReadingNote level="supplement" title="紙が引かれる理由を＋と−で見る">
            <FigForces />
            <p>紙全体で＋と−がつり合っていても、こすった物を近づけると、＋と−の位置がわずかにずれます。手前の側が引かれる力の方が、奥の側が押される力より強くなる場合があります。</p>
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'franklin',
      title: 'ガラス瓶の火花と雷雲',
      body: (
        <>
          <p>1745年から1746年にかけて、クライストとミュッセンブルークが、それぞれ水を入れたガラス瓶に電気をためました。ミュッセンブルークは手紙で、強いしびれを受けたことを伝えました。この装置はライデン瓶と呼ばれます。</p>
          <p>フィラデルフィアの印刷業者<Who id="franklin">ベンジャミン・フランクリン</Who>は、電気が多いか少ないかで、デュ・フェが区別した二つの場合を説明し、＋と−の名を使いました。雷も電気の火花なら、雷雲の近くで電気を取り出せるのではないかと考えました。</p>
          <p>1752年5月、フランクリンの提案を読んだフランスのダリバールの指示で、協力者が高い鉄の棒から火花を取り出しました。アメリカではフランクリンが凧で雷雲から電気を取り出せると報告しました。凧に直接雷が落ちたという話とは区別されています。</p>
          <Callout kind="warn" title="雷雲の下での実験は命にかかわる">
            <p>1753年には、ロシアで同じ問いを調べていたリヒマンが、雷雨時の実験で感電して亡くなりました。</p>
          </Callout>
          <ReadingNote level="supplement" title="瓶に電気をためた実験と、雷雲の観測の模式図">
            <FigLeyden />
            <FigKite />
          </ReadingNote>
          <p>この発見は、建物から地面へ電気を逃がす避雷針の考案にもつながりました。</p>
        </>
      ),
    },
    {
      id: 'coulomb',
      title: '目に見えない力を糸で測る',
      body: (
        <>
          <p>フランスの技術者クーロンは、電気の力で細い糸がわずかにねじれることを利用しました。図では、二つの玉が押し合うと、棒が動いて糸がねじれます。その角度から、小さな力の強さを調べられます。</p>
          <FigTorsion />
          <p>クーロンは1785年からの論文で、玉の間の距離が2倍になると力は4分の1になると報告しました。ニュートンが重力について示した距離と力の関係と同じです（<ChapterLink n="2" />）。電気には押し合う場合もあります。</p>
          <ReadingNote level="supplement" title="玉を遠ざけたときの力の変化">
            <FigDistance />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'battery',
      title: 'カエルの脚が動かした議論',
      body: (
        <>
          <p>1780年代、イタリアの医師ガルヴァーニは、解剖したカエルの脚が金属に触れると縮むことを調べました。カエルの体に電気があり、金属がその通り道になったと考え、1791年に発表しました。</p>
          <p>同じ実験を繰り返した<Who id="volta">アレッサンドロ・ボルタ</Who>は、異なる金属の組み合わせが重要だと気づきました。ボルタは、脚は電気の流れを知らせる役目を果たしたと考えました。</p>
          <FigGalvaniVolta />
          <p>ボルタは銀と亜鉛の板を一組にしました。組と組の間に塩水をしみこませた厚紙をはさんで重ね、1800年に王立協会へ報告しました。電気を流し続けられる初めての<Term def="物質の化学変化などを使って電圧を生み出し、つないだ導線に電流を流し続ける装置。1800年のボルタの電堆が始まり。" en="battery">電池</Term>です。導線などを流れる電気を<Term def="導線などの中を電気が流れること。また、その流れの強さ。" en="electric current">電流</Term>といいます。</p>
          <ReadingNote level="supplement" title="板を重ねると起きる変化">
            <p>電池が電流を流そうとするはたらきの大きさを<Term def="電池などが、導線に電流を流そうとするはたらきの大きさ。単位はボルト。" en="voltage">電圧</Term>といいます。ボルタの装置では金属と水分の組を重ねるほど電圧が大きくなります。</p>
            <FigPile />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'after',
      title: '一度の火花から続く流れへ',
      body: (
        <>
          <p>ライデン瓶にためた電気は、つなぐと一度に流れました。ボルタの電池なら、流れ続ける電気を使って、実験の間に何が起きるのかを調べられます。この変化が磁気との関係を調べる道を開きました（<ChapterLink n="8" />）。</p>
        </>
      ),
    },
    {
      id: 'summary',
      title: '次の章へ',
      body: (
        <>
          <p>電気の力は距離を変えて比べられるようになりました。<ChapterLink n="7" />では、光の速さや、光を重ねたときの変化を比べて、その正体にせまります。二つの研究は、やがて一つの理論でつながります。</p>
        </>
      ),
    },
  ],
}

export default chapter
