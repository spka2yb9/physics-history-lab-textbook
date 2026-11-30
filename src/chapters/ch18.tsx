import type { Chapter } from '../content/types'
import { ChapterLink, Term, ReadingNote } from '../components/content'
import { Who } from '../components/history'
import { Fig1Gram, FigConeGrow, FigConeRegions, FigElectronSpeed, FigEmitLight, FigMuonMountain, FigRadiumHeat, FigTiltedAxes, FigTwinPaths, FigWorldLines } from '../figures/ch18'

const chapter: Chapter = {
  key: '18',
  part: 'p4',
  title: '時空と、質量とエネルギーの関係',
  summary: '列車の時計は、追いかけて測ると進み方が違います。時間と場所を一枚に描くミンコフスキーの見方は、宇宙から届く短命な粒でも試されました。',
  goals: [
    '時間と場所を一枚の図に描くと、何が分かるか',
    '熱や光を出した物体では、質量がどう変わるか',
    '山の上とふもとで粒を数えると、なぜ時計を比べられるのか',
  ],
  prerequisites: ['12', '17'],
  people: ['einstein', 'curie'],
  events: [
    { year: 1905, title: '質量とエネルギーの論文', note: 'アインシュタインの論文が9月27日に受け付けられ、物体のエネルギーが減ると質量も減ること、質量はエネルギーの量の尺度であることを示した。', people: ['einstein'], section: 'mass-energy' },
    { year: 1908, title: 'ミンコフスキーの時空', note: 'ミンコフスキーがケルンで講演し、空間と時間を一つにまとめた時空として扱う見方と、世界線や光の円錐の考えを示した。', section: 'spacetime' },
    { year: 1941, title: 'ミューオンの時間の遅れ', note: 'ロッシとホールが宇宙線のミューオンを観測し、速いミューオンほど崩壊しにくいことが、動く時計の遅れの予想と合うことを示した。', section: 'muon' },
  ],
  sources: [
    { title: 'Space and Time（ヘルマン・ミンコフスキー、1908年講演の英訳）', href: 'https://faculty.washington.edu/seattle/physics544/2011-lectures/lecture-1.pdf', note: 'ケルンでの講演。時空と、光がつくる円すい。', accessedAt: '2026-11-29' },
    { title: 'Variation of the Rate of Decay of Mesotrons with Momentum（Rossi・Hall、1941年）', href: 'https://journals.aps.org/pr/abstract/10.1103/PhysRev.59.223', note: '速さの異なるミューオンの数と、相対性理論による崩壊率の予想の比較。', accessedAt: '2026-11-29' },
    { title: 'Einstein「Does the Inertia of a Body Depend upon its Energy-Content?」英訳（1905年原著）', href: 'https://www.fourmilab.ch/etexts/einstein/E_mc2/www/index.html', note: '逆方向へ光を出した物体の静止エネルギーと質量の関係。', accessedAt: '2026-11-28' },
    { title: '「Spacetime」（Max Planck Institute for Gravitational Physics）', href: 'https://www.einstein-online.info/en/spacetime/', note: '時空図の軸と光円錐の読み方。', accessedAt: '2026-11-28' },
  ],
  sections: [
    {
      id: 'questions',
      title: '二人の時計の記録を描けるか',
      body: (
        <>
          <p>前の章の双子は、一人が旅に出て、もう一人が地球に残りました。出発から再会までに二つの時計が示す経過時間には差があります。二人の記録を一枚の図に描くことはできるでしょうか。</p>
          <ReadingNote level="supplement" title="1905年のもう一つの背景">
            <p>同じころ、別の実験にも謎がありました。1898年に<Who id="curie">マリー・キュリー</Who>らが発見したラジウムは、目に見えない光や粒を放ちます。1903年、ピエール・キュリーとアルベール・ラボルドは、ラジウムを含む塩から熱も出続けることを報告しました。熱を渡し続けるエネルギーはどこにあるのでしょうか。</p>
            <FigRadiumHeat />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'spacetime',
      title: '「どこで」と「いつ」を同じ図に描く',
      body: (
        <>
          <p>アインシュタインを学生時代に教えた数学者ヘルマン・ミンコフスキーは、1908年、ドイツのケルンで講演しました。彼は一つの出来事を、「どこで」と「いつ」の組として扱いました。場所と時間を一緒に扱うこの見方が<Term def="空間の3つの方向と時間を合わせて、一つのものとして扱う考え方。「どこで」と「いつ」で決まる一つの出来事が、時空の中の1つの点になる。" en="spacetime">時空</Term>です。</p>
          <p>たとえば、駅を出た列車の場所を、時刻ごとに紙に書き込むとします。横に場所、縦に時刻を取り、点をつなげば、列車の道筋が見えます。この図を<Term def="横に場所、縦に時刻をとって、物の動きや出来事を描いた図。ふつうは、光の世界線が斜め45度になるように目盛りをとる。" en="spacetime diagram">時空図</Term>、道筋を表す線を<Term def="時空の中で、一つの物がたどる道筋を表す線。時空図の上では、止まっている物は縦の線、動いている物は傾いた線になる。" en="world line">世界線</Term>と呼びます。</p>
          <FigWorldLines />
          <ReadingNote level="advanced" title="同じ出来事を別の目盛りで読む">
            <p>線路にいる人と列車に乗る人が同じ出来事を記録しても、場所と時刻の数は一致しません。目盛りを変えると異なる数になりますが、同じ出来事は同じ点で表せます。</p>
            <FigTiltedAxes />
          </ReadingNote>
          <p>旅の途中の時計をどの立場から眺めても、出発から再会までに、その時計自体が何を刻んだかは一つに決まります。時計がたどった道筋に沿って刻んだ時間を<Term def="物と一緒に運ばれる時計が、決められた二つの出来事の間に刻む時間。同じ道筋をたどった時計なら、どの立場で計算しても同じ値になる。" en="proper time">固有時</Term>と呼びます。</p>
          <FigTwinPaths />
        </>
      ),
    },
    {
      id: 'light-cone',
      title: '光でも合図が届かない場所',
      body: (
        <>
          <p>暗い部屋の中央で光を放つと、光はまわりへ広がります。あとから見るほど、光が届く範囲は広くなります。この広がりを縦に時刻を取った図に並べると、円すいの形に見えます。この形を<Term def="ある出来事から出た光と、その出来事に届く光が、時空の中で描く円錐の形。円錐の表面には光で、内側には光より遅い速さでも合図を届けられる。" en="light cone">光円錐</Term>と呼びます。</p>
          <FigConeGrow />
          <p>光は合図を伝える速さの上限です。円すいの内側にある場所と時刻には、光より遅い合図でも届きます。外側にある場所と時刻には、最も速い光でも間に合いません。</p>
          <ReadingNote level="supplement" title="どの出来事に合図が届くか">
            <FigConeRegions />
          </ReadingNote>
          <ReadingNote level="advanced" title="粒をどこまで速くできるか">
            <p>ウィリアム・ベルトッツィは、電子に加えたエネルギーと速さを測る実験を1964年に報告しました。加えたエネルギーを増やしても、電子の速さは光速に近づくにとどまりました。</p>
            <FigElectronSpeed />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'mass-energy',
      title: '動かない物にもエネルギーがある',
      body: (
        <>
          <p>ラジウムを含む塩は、外から加熱しなくても暖かいままでした。熱や光を渡したら、物体の側にはどんな変化が残るのでしょうか。</p>
          <p>1905年、アインシュタインは正反対の二方向に同じだけ光を出す物体を考えました。この物体は元の場所にとどまります。アインシュタインは、光とともにエネルギーが出ていくと物体の質量も小さくなることを示しました。</p>
          <FigEmitLight />
          <p>物体が静止していても、質量にはエネルギーが対応します。この関係を<Term def="物体全体が静止しているときのエネルギーと質量は、光の速さの2乗を比例の係数として対応する。物体がその状態でエネルギーを外へ放つと、質量も減る。" en="mass-energy equivalence">質量とエネルギーの等価性</Term>と呼びます。ラジウムが熱を出し続ける話は、後に、原子の中心にある核が変化するときにエネルギーを出すという理解につながります（<ChapterLink n="27" />）。</p>
          <ReadingNote level="supplement" title="1グラムに当たるエネルギー">
            <p>図では、質量1グラムに当たるエネルギーの大きさを、電気の使用量でたとえています。この対応は、1円玉をそのまま使えばその量の電気を取り出せる、という意味ではありません。</p>
            <Fig1Gram />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'muon',
      title: '短い命の粒を山で数える',
      body: (
        <>
          <p>時計を持たない粒で、動く時計の遅れをどう調べられるでしょうか。研究者は、いつ消えるかを時計の代わりに使いました。</p>
          <p>宇宙から来た粒が地球の空気にぶつかると、いくつもの粒が生まれます。地球に降り注ぐ元の粒を<Term def="宇宙から地球に降り注ぐ、エネルギーの大きな粒子。主に陽子（水素の原子核）やヘリウムなどの原子核で、大気にぶつかると多くの粒子をつくる。" en="cosmic rays">宇宙線</Term>と呼びます。衝突で生まれる粒の一つが、短い時間で別の粒に変わる<Term def="電子と同じように電気を帯び、質量が電子の約207倍の粒子。止まっていると平均100万分の2.2秒で別の粒子に変わる（崩壊する）。宇宙線が大気にぶつかってできる。" en="muon">ミューオン</Term>です。</p>
          <p>1941年、ブルーノ・ロッシとデービッド・ホールは、高さの違う二つの場所でミューオンを数えました。速い粒は、地上の時計で測ると、遅い粒より長く残ります。光時計のように、速く動く粒では内部の変化が遅く進むという予想に合いました。</p>
          <p>1960年代には、フリッシュとスミスが、山頂で速いミューオンだけを選んで、山の下で届く数を比べました。違う実験でも、時計の遅れを考えた予想に近い数が得られました。</p>
          <FigMuonMountain />
        </>
      ),
    },
    {
      id: 'after',
      title: '数学の図が、重力を記述する道具になる',
      body: (
        <>
          <p>ミンコフスキーは1909年に亡くなりました。アインシュタインは後の解説書で、ミンコフスキーの考えがなければ、新しい重力の理論は初期の段階から進めなかったかもしれないと振り返りました。</p>
          <p>一方、動く時計の進み方は、実験室の粒や人工衛星の時計でも確かめられるようになりました。人工衛星で位置を測るGPSでは、移動と重力の両方による時刻のずれが関わります。</p>
        </>
      ),
    },
    {
      id: 'summary',
      title: '時空が曲がるとは、どういうことか',
      body: (
        <>
          <p>ミンコフスキーは、動きの違う人の記録を同じ時空に描きました。<ChapterLink n="19" />では、アインシュタインがこの考えを使い、重力がある所で物や光がたどる道を考えます。</p>
        </>
      ),
    },
  ],
}

export default chapter
