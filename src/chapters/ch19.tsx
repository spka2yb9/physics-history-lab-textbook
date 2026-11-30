import type { Chapter } from '../content/types'
import { ChapterLink, Term, ReadingNote } from '../components/content'
import { Who } from '../components/history'
import { FigBudget, FigClocks, FigConverge, FigElevator, FigElevatorLight, FigGrid, FigInstant, FigMercury, FigNovember, FigRoad19 } from '../figures/ch19'

const chapter: Chapter = {
  key: '19',
  part: 'p4',
  title: '等価原理と一般相対性理論',
  summary: '落ちるエレベーターで鍵から手を離すと、鍵は足元に落ちるでしょうか。1907年に考えた小さな部屋の出来事が、水星の軌道や星の光を見直す理論へつながりました。',
  goals: [
    '落下する部屋の中なら、自分や物はどう見えるか',
    'アインシュタインとグロスマンは、どんな計算の方法を探したか',
    '新しい重力の理論が解いた、水星の軌道の謎',
  ],
  prerequisites: ['2', '17', '18'],
  people: ['einstein', 'newton', 'galileo', 'poincare', 'noether'],
  events: [
    { year: 1907, title: '等価原理', note: 'アインシュタインが、落ちる人は自分の重さを感じないことから、重力と加速は区別できないという等価原理を示した。', people: ['einstein'], section: 'elevator' },
    { year: 1911, title: '光の曲がりの予言', note: 'アインシュタインが、太陽のそばを通る星の光が曲がると計算し、皆既日食での観測を提案した（値はのちに2倍に直された）。', people: ['einstein'], section: 'light-clock' },
    { year: 1913, title: '草案の理論', note: 'アインシュタインとグロスマンが、時空の曲がりで重力を表す理論の草案を発表した。', people: ['einstein'], section: 'grossmann' },
    { year: 1915, title: '一般相対性理論', note: 'アインシュタインが11月に4つの論文を発表して重力の方程式を完成させ、水星の近日点移動を説明した。', people: ['einstein'], section: 'grossmann' },
  ],
  sources: [
    { title: 'Belated Decision in the Hilbert–Einstein Priority Dispute（Corry、Renn、Stachel、1997年）', href: 'https://www.tau.ac.il/~corry/publications/articles/pdf/science.pdf', note: 'ヒルベルトの論文の校正刷りと公刊版を調べた研究。', accessedAt: '2026-11-29' },
    { title: 'Einstein「The Foundation of the General Theory of Relativity」英訳（Einstein Papers、第6巻、文書30）', href: 'https://www.sawe.org/chapters/centraleurope/wp-content/uploads/sites/4/2022/11/Einsteins_Original_Paper_on_General_Rela.pdf', note: '1916年の論文で使われた方程式と、水星の近日点移動の説明。', accessedAt: '2026-11-28' },
    { title: '「The Elevator, the Rocket, and Gravity」（Max Planck Institute for Gravitational Physics）', href: 'https://www.einstein-online.info/en/spotlight/equivalence_principle/', note: '自由落下で重力の影響を消せる範囲と、離れた物体の相対運動。', accessedAt: '2026-11-28' },
  ],
  sections: [
    {
      id: 'problems',
      title: '地上から天体まで説明する理論に残った穴',
      body: (
        <>
          <p>手を離した鍵が落ち、月は地球を回ります。<Who id="newton">ニュートン</Who>は、どちらも重力による動きとして説明しました。では太陽の位置が変わったら、その影響はいつ地球に届くのでしょうか。</p>
          <p>ニュートンの理論では、この影響はすぐ伝わります。前の章で見たように、特殊相対性理論には合図を伝える速さに上限があります。二つの考えをそのまま使うことはできませんでした。</p>
          <ReadingNote level="supplement" title="地球に光が届くまで">
            <FigInstant />
          </ReadingNote>
          <p>天文学にも問題がありました。太陽に最も近い惑星、水星の通る道が、予想より少しずつ余計に回ります。新しい重力の説明には、この小さなずれも説明できるか、という試験が待っていました。</p>
        </>
      ),
    },
    {
      id: 'elevator',
      title: '鍵と一緒に落ちる部屋',
      body: (
        <>
          <p>走り出したエレベーターでは、一瞬、体がふだんより重く感じられることがあります。逆に、もし部屋が鍵や人と一緒に落ち続けたら、鍵は床に落ちず、人のそばに浮いて見えます。</p>
          <FigElevator />
          <p>1907年、特許局に勤めていた<Who id="einstein">アインシュタイン</Who>は、落ちる人が自分の重さを感じないことに注目しました。屋根から落ちる人を思い浮かべた話は、本人の後年の回想に出てきます。</p>
          <p>狭い部屋の中だけを見れば、地上の床が足を押す場面と、宇宙で加速する部屋の床が足を押す場面は見分けられません。重力のある場所と、加速する部屋で起きることを結びつける考えを<Term def="狭い範囲の中では、重力がはたらいている場所で起こることと、加速する乗り物の中で起こることは区別できない、という原理。アインシュタインが1907年に一般相対性理論の出発点にした。" en="equivalence principle">等価原理</Term>といいます。</p>
        </>
      ),
    },
    {
      id: 'light-clock',
      title: '光と時計にも重力の跡が残る',
      body: (
        <>
          <p>狭い部屋が上に向かって加速し、横から光が入るとします。光が反対側の壁に届くまでに、部屋は上に動きます。部屋の中から見ると、光の道は下に曲がったように見えます。加速する部屋と重力の場を結びつけると、重力で光も曲がるはずです。</p>
          <FigElevatorLight />
          <p>1911年、アインシュタインは、太陽のすぐ近くを通る星の光が曲がると予想しました。皆既日食なら、ふだんは太陽が明るすぎて見えない星を撮れます。1914年、天文学者フロイントリッヒは観測のためロシアへ向かいましたが、第一次世界大戦が始まり、観測できませんでした。</p>
          <p>重力は時計にも表れます。地球の表面に近い時計と高い所の時計を、それぞれの場所に置いたまま比べると、低い方がわずかにゆっくり進みます。</p>
          <ReadingNote level="supplement" title="高さの違う時計を比べる">
            <FigClocks />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'curved',
      title: 'まっすぐ進む二人の間が縮まる',
      body: (
        <>
          <p>地球の赤道で距離をおいて立った二人が、それぞれ真北に歩くとします。二人はそれぞれ向きを変えずに進みますが、北極では出会います。地球の表面が曲がっているためです。</p>
          <FigConverge />
          <p>時間と場所を合わせた時空にも、曲がりを考えることができます。二つの物がそれぞれ自由に落ちていても、二つの道の間隔は変わり得ます。この性質を<Term def="質量のある物のまわりで、時間の進み方や距離の測り方が場所によって変わる状態を、時間と空間をまとめた時空の性質として表したもの。一般相対性理論では、重力をこの曲がりとして説明する。" en="curved spacetime">曲がった時空</Term>と呼びます。</p>
          <ReadingNote level="supplement" title="どこまで重力を感じずにいられるか">
            <p>小さな落下中の部屋では、置いた物がどれも浮かぶように見えます。離れた場所で落ちる二つの物は、それぞれ地球の中心に少し違う向きで引かれます。その差が、時間とともに二つの道を近づけます。</p>
            <FigGrid />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'grossmann',
      title: '草案を出し、出し直す',
      body: (
        <>
          <p>1912年、アインシュタインはチューリヒで、学生時代からの友人で数学者のマルセル・グロスマンと研究を始めました。時計や物差しで測る値に時空の曲がりがどう表れるかを計算するため、グロスマンは曲がった空間を扱う数学を紹介しました。</p>
          <FigRoad19 />
          <p>1913年、二人は理論の草案を発表しました。重力を時空の曲がりとして扱う方針は後にも残りましたが、曲がりを決める式には問題がありました。アインシュタインは1915年に式の見直しを重ね、11月25日に最終の式を発表しました。1915年にまとまった新しい重力の理論が<Term def="アインシュタインが1915年に完成させた重力の理論。質量のある物がまわりの時間と空間（時空）を曲げ、物や光はその曲がった時空の中をできるだけまっすぐに進む、と考えて重力を説明する。" en="general theory of relativity">一般相対性理論</Term>です。</p>
          <p>同じころ、数学者ダフィット・ヒルベルトも重力の式を研究していました。二人は手紙を送り合い、互いの仕事を知りながら進めました。ヒルベルトは11月20日に論文を提出しました。</p>
          <FigNovember />
          <ReadingNote level="supplement" title="論文の日付だけでは分からないこと">
            <p>ヒルベルトの論文は、提出された日と、印刷された版が出た日が異なります。科学史の研究者は校正刷りと最終版を比べ、どの段階でどの式が入ったかを調べました。校正刷りには欠けた部分もあり、初めの原稿に何が含まれていたかは、日付だけで決められません。</p>
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'mercury',
      title: '水星のずれから、星の光へ',
      body: (
        <>
          <p>水星が太陽に最も近づく場所は、公転のたびに少しずつずれます。この点を<ruby>近日点<rt>きんじつてん</rt></ruby>、その移動を<Term def="惑星が太陽に最も近づく点（近日点）の位置が、公転を繰り返すうちに少しずつ太陽のまわりを回っていく現象。水星では、ほかの惑星の引力で説明できない分を一般相対性理論が説明した。" en="perihelion precession">近日点移動</Term>と呼びます。</p>
          <FigMercury />
          <p>ずれの大半はほかの惑星の引力で分かります。それでも残る小さなずれについて、未知の惑星があるという案まで出ました。1915年11月18日、アインシュタインは、新しい計算がこの残りの分と合うと発表しました。観測されていない惑星を加える必要はありませんでした。</p>
          <ReadingNote level="supplement" title="ずれの大きさを比べる">
            <p>説明しきれずに残ったのは、100年間で約43秒角です。秒角は角度を細かく表す単位で、このずれは1度の100分の1ほどです。</p>
            <FigBudget />
          </ReadingNote>
          <p>新しい理論で計算すると、太陽のそばで光が曲がる大きさは1911年の予想の約二倍でした。水星の計算結果はそれまでの観測に合いました。光の曲がり方を新しく測れば、理論を試せます。</p>
        </>
      ),
    },
    {
      id: 'summary',
      title: '理論が天文観測で試される',
      body: (
        <>
          <p>落ちる人と鍵から始まった発想は、時空の曲がりを表す数学を借りて、水星を説明する理論に育ちました。研究は協力者にも広がります。ヒルベルトとクラインは数学者<Who id="noether">エミー・ネーター</Who>を招き、ネーターは後に、物理法則の形と保存則の関係を明らかにしました（<ChapterLink n="3" />）。</p>
          <p>次に必要なのは、太陽のそばを通り、曲がった星の光をとらえることです。<ChapterLink n="20" />では、日食を使った観測と、その後に時計などで理論を試した方法をたどります。</p>
        </>
      ),
    },
  ],
}

export default chapter
