import type { Chapter } from '../content/types'
import { ChapterLink, Term, ReadingNote } from '../components/content'
import { Who } from '../components/history'
import { FigBiprism, FigBuildup, FigMicroscope, FigPacket, FigProb, FigSlit, FigSolvay, FigSpread, FigTwoViews } from '../figures/ch24'

const chapter: Chapter = {
  key: '24',
  part: 'p5',
  title: '確率と不確定性',
  summary: '電子を一個ずつ画面に当てると、一回につき一点が残ります。何度も続けると縞が現れます。一つの点と波の模様を結びつける鍵は、どこに点が出やすいかでした。',
  goals: [
    'シュレーディンガーの考えでは説明できなかった実験の事実と、ボルンの確率解釈の考え方を説明できる',
    '不確定性原理を、顕微鏡の思考実験と波の束の形を使って説明し、測り方の下手さによるものではないことを説明できる',
    'ボーアの相補性を、二重スリットの実験を例に説明できる',
    '電子を1個ずつ通す二重スリットの実験の経緯と、その結果が確率解釈について示したことを説明できる',
    '1927年の第5回ソルベー会議で、電子の波についてどんな考えが並んでいたかを説明できる',
  ],
  prerequisites: ['5', '7', '14', '21', '23'],
  people: ['born', 'heisenberg', 'bohr', 'einstein', 'schrodinger', 'feynman'],
  events: [
    { year: 1926, title: 'ボルンの確率解釈', note: 'ボルンが、電子の波の揺れが大きい所ほど電子が見つかりやすいとして、波を確率として解釈した。', people: ['born'], section: 'born' },
    { year: 1927, title: '不確定性原理', note: 'ハイゼンベルクが、位置と運動量を同時にいくらでも正確に決めることはできないことを、論文で示し、電子を見る顕微鏡を頭の中で考えた。', people: ['heisenberg'], section: 'uncertainty' },
    { year: 1927, title: 'ボーアの相補性', note: 'ボーアがコモの講演で、波と粒の2つの見方は同時には使えないが、両方とも必要だと述べた。', people: ['bohr'], section: 'complementarity' },
    { year: 1989, title: '電子1個ずつの干渉', note: '外村彰らが電子を1個ずつ送り、点の積み重なりから干渉の縞ができていく様子を記録した。', section: 'double-slit' },
  ],
  sources: [
    { title: 'ファインマン講義 第37章「Quantum Behavior」（Caltech）', href: 'https://www.feynmanlectures.caltech.edu/I_37.html', note: '二重スリットを使った考え方と、当時の実験上の制約。', accessedAt: '2026-11-29' },
    { title: 'Born「The Statistical Interpretation of Quantum Mechanics」ノーベル講演（Nobel Prize Outreach、1954年）', href: 'https://www.nobelprize.org/uploads/2018/06/born-lecture.pdf', note: '波動関数を確率に結び付けた動機と散乱実験の考え方。', accessedAt: '2026-11-28' },
    { title: '外村彰ほか「Demonstration of Single-electron Buildup of an Interference Pattern」（American Journal of Physics、1989年）', href: 'https://sites.ifi.unicamp.br/aguiar/files/2014/02/tonomura-1989.pdf', note: '電子が装置内に同時にいる可能性の低さと、縞が形成されるまでの検出数。', accessedAt: '2026-11-28' },
    { title: '「Double-slit Experiment」（日立製作所）', href: 'https://www.hitachi.com/rd/research/materials/quantum/doubleslit/', note: '外村らの電子線バイプリズムを用いた実験と一点ずつ縞ができる記録。', accessedAt: '2026-11-28' },
    { title: 'Dürr・Nonn・Rempe「Fringe Visibility and Which-Way Information in an Atom Interferometer」（Physical Review Letters、1998年）', href: 'https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.81.5705', note: '通り道の識別可能性と干渉の濃淡を変えて比較した実験。', accessedAt: '2026-11-28' },
    { title: '「Wave Functions」（OpenStax、University Physics Volume 3）', href: 'https://openstax.org/books/university-physics-volume-3/pages/7-1-wave-functions', note: '波動関数の大きさの2乗と、有限の範囲で粒子を見つける確率の関係。', accessedAt: '2026-11-28' },
  ],
  sections: [
    {
      id: 'questions',
      title: '点が集まると、縞になる',
      body: (
        <>
          <p>離れた画面に向けて電子を一個ずつ送ると、一回につき一点が現れます。次の点がどこに出るかは分からなくても、点が増えると縞が見えてきます。図は1989年に外村彰らが行った実験を描いたものです。</p>
          <FigBuildup />
          <p>1926年、<Who id="schrodinger">エルヴィン・シュレーディンガー</Who>の波の計算は水素の光の線を説明しました。しかし、波のように広がる電子の電気を想像すると、画面の一か所だけに電子が丸ごと見つかることが難問になります。電子を一個ずつ数える装置でも、電気の一部分が別々に見つかることはありませんでした。</p>
          <ReadingNote level="supplement" title="広がる波と、検出される一点">
            <FigSpread />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'born',
      title: '飛び散る向きに、出やすさがある',
      body: (
        <>
          <p>ゲッティンゲン大学の<Who id="born">マックス・ボルン</Who>は、電子が原子に当たって飛び散る様子を調べました。1926年、波の振れが大きい方向ほど、電子が見つかりやすいと考えました。光の波と光のつぶの関係についてのアインシュタインの考えが手がかりになりました。</p>
          <p>波の計算から、電子が見つかる場所や向きの割合を求める考えを<Term def="波動関数の大きさの2乗から、ある範囲で粒子が見つかる確率を求める考え。1926年にボルンが示した。" en="statistical interpretation">確率解釈</Term>と呼びます。<ChapterLink n="14">気体の分子の研究</ChapterLink>では、数が多すぎるので一個ずつ追わずに確率を使いました。ここでは、電子が一個だけでも、量子力学が答えるのは行き先ごとの出やすさです。</p>
          <FigProb />
          <p>ユダヤ系だったボルンは1933年にナチス政権のもとでドイツを去りました。電子の波に確率の意味を与えた仕事で、1954年のノーベル物理学賞を受けました。</p>
        </>
      ),
    },
    {
      id: 'uncertainty',
      title: '通る場所をしぼると、行き先が広がる',
      body: (
        <>
          <p>細いすき間を通した電子は、すき間の先で横に広がります。図のようにすき間をさらに狭くすると、出口では電子の場所を細かく絞れます。その一方で、出た後の向きは大きくばらつきます。</p>
          <FigSlit />
          <p>進む勢いと向きを合わせて表す量が運動量です。電子の位置の幅を小さくすると、対応する向きの運動量の幅が広がります。1927年、<Who id="heisenberg">ヴェルナー・ハイゼンベルク</Who>が示したこの限界を<Term def="粒子の位置と運動量を、両方同時にいくらでも正確に決めることはできないという原理。位置の幅を狭くするほど、運動量の幅は広がる。1927年にハイゼンベルクが示した。" en="uncertainty principle">不確定性原理</Term>といいます。</p>
          <p>ハイゼンベルクは、電子を顕微鏡で見る場面を頭の中で考えました。同じ研究所の<Who id="bohr">ニールス・ボーア</Who>は、見える精度を考えるには光の波としての性質も必要だと指摘しました。ハイゼンベルクは校正でボーアの指摘を書き加えました。</p>
          <ReadingNote level="supplement" title="顕微鏡の思考実験と、電子の波そのもの">
            <FigMicroscope />
            <p>短い波の光で照らすと位置を細かく見分けられます。その光に当たった電子は勢いを変えます。ボーアは、顕微鏡に入った光の方向の幅も考える必要があると指摘しました。位置と運動量の幅の関係は、電子を測る道具が物を乱すだけでなく、電子の波の性質からも導けます。</p>
            <FigPacket />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'complementarity',
      title: '道を記録できると、縞が消える',
      body: (
        <>
          <p>二つの細いすき間がある装置を考えます。どちらを通ったか区別できないとき、二つの道を通る場合の波が重なり、画面に縞が現れます。電子の状態を二つの場合の波の足し合わせで表せることを<Term def="量子力学で、粒子の状態が、いくつかの状態（たとえば「上のすき間を通る」と「下のすき間を通る」）を足し合わせた形になっていること。測ると、そのうちの1つの結果が確率に従って現れる。" en="superposition">重ね合わせ</Term>と呼びます。</p>
          <FigTwoViews />
          <p>どちらの道を通ったか完全に見分ける印が残るようにすると、縞は消えます。1927年、イタリアのコモの会議でボーアは、どんな姿が見えるかは実験の組み方と切り離せないと説明しました。この考え方が<Term def="波と粒のように、1つの実験の中では同時に使えないが、両方そろって初めて対象を完全に記述できる2つの見方の関係。1927年にボーアが唱えた。" en="complementarity">相補性</Term>です。</p>
          <p>ボーアの考えと、確率や不確かさについての考えは、後に<Term def="ボルンの確率解釈、ハイゼンベルクの不確定性原理、ボーアの相補性などをまとめた量子力学の考え方。ボーアの研究所があったコペンハーゲンにちなむ名前で、1950年代から使われた。" en="Copenhagen interpretation">コペンハーゲン解釈</Term>とまとめて呼ばれました。ボーアとハイゼンベルクの考えがすべて一致していたわけではありません。</p>
          <ReadingNote level="supplement" title="道の記録と、粒の向きの変化は別">
            <p>1998年、デュルらは原子がどちらの道を通ったかを原子自身の内部に記録しました。進む勢いや向きをほとんど変えない方法でも、縞は消えました。</p>
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'solvay',
      title: '会議では、点と波の問いが残った',
      body: (
        <>
          <p>1927年10月、ブリュッセルのソルベー会議に、原子と光を研究してきた人たちが集まりました。議長は<Who id="lorentz">ヘンドリック・ローレンツ</Who>です。ド・ブロイ、ボルン、ハイゼンベルク、シュレーディンガーらは、電子の波をどう理解するか、違う考えを発表しました。</p>
          <FigSolvay />
          <p><Who id="einstein">アルベルト・アインシュタイン</Who>が出したのは、広い画面に波が届くのに一か所だけに点が残るという問いです。確率で点の集まりを説明できても、電子そのものを完全に記述できたと言えるのか。前の年、ボルンにも手紙でこの疑問を伝えていました。</p>
          <ReadingNote level="supplement" title="会議の記録と後の回想">
            <p>アインシュタインが半球形の画面を例に出した発言は、一般討論の記録に残っています。ボーアとの有名なやりとりには、のちの回想を通じて知られるものもあります。</p>
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'double-slit',
      title: '一個ずつ送って、本当に縞が出るか',
      body: (
        <>
          <p>1960年代、<Who id="feynman">リチャード・ファインマン</Who>は、二つのすき間を通る電子を、新しい力学の謎がよく見える例として講義しました。1961年にはヨンソンが人工の細いすき間で電子の縞を確かめました。一個ずつ記録するには別の工夫が要りました。</p>
          <p>1974年、ボローニャのメルリらは電子が一個ずつ現れる様子を映画に記録しました。1989年、日立製作所の<ruby>外村彰<rt>とのむらあきら</rt></ruby>らは、飛ぶ電子が装置内でほとんど重ならないほど流れを弱くし、一点ずつ数えました。それでも<ChapterLink n="24" section="questions">章の初めの図</ChapterLink>のように縞が現れました。</p>
          <p>電子どうしが押し合って縞になるのなら、一個ずつ送れば縞は消えるはずです。一個ずつ送った電子の点でも、集めると波の規則が見えると確かめられました。</p>
          <ReadingNote level="supplement" title="すき間の代わりに使われた装置">
            <p>二つのすき間の代わりに、細い糸の両側を通った電子の波を重ねる装置が使われました。メルリらは自分たちの映画も点が積み重なる様子を示したと述べ、外村は一個ずつほぼ取りこぼさずに数えられた点を挙げました。どちらを最初と呼ぶかは、何を記録できたことを指すかで変わります。</p>
            <FigBiprism />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'summary',
      title: '一個の謎から、二個の謎へ',
      body: (
        <>
          <p>一個の電子がどこに当たるかは予測できなくても、点をたくさん集めたときにどこに集まりやすいかは、波の計算で分かります。アインシュタインは計算の成功を認めつつ、出やすさだけで粒のすべてを記述できるかを問い続けました。</p>
          <p><ChapterLink n="25">次の章</ChapterLink>では、その問いを二つの粒に広げます。離れて測った二人の答えが、前もって決めておける範囲を超えるかどうかが焦点になります。</p>
        </>
      ),
    },
  ]
}

export default chapter
