import type { Chapter } from '../content/types'
import { ChapterLink, Term, ReadingNote } from '../components/content'
import { Who } from '../components/history'
import { FigCavity, FigCompton, FigGlow, FigLinks, FigMillikan, FigMismatch, FigPhotoelectric, FigPredict, FigSteps } from '../figures/ch21'

const chapter: Chapter = {
  key: '21',
  part: 'p5',
  title: 'エネルギーのつぶ：プランクとアインシュタイン',
  summary: '熱した鉄の色は、なぜ赤から白へ変わるのでしょう。光の色を正確に測った人たちの研究から、光が小さな一回分ずつエネルギーを渡すという発想が生まれました。',
  goals: [
    '黒体放射とは何か、温度を上げると光の色ごとの強さがどう変わるかを説明できる',
    '1900年ごろの測定が、ヴィーンの式やレイリーの式とどう食い違っていたかを説明できる',
    'プランクのエネルギー量子の考えと、プランク自身がそれをどう見ていたかを説明できる',
    '光電効果の特徴と、アインシュタインの光子の考えによる説明を、図を使って説明できる',
    'ミリカンとコンプトンの実験が何を確かめたかと、アインシュタインのノーベル賞の受賞理由を説明できる',
  ],
  prerequisites: ['7', '10', '13', '14'],
  people: ['planck', 'einstein', 'boltzmann', 'hertz', 'bohr', 'debroglie'],
  events: [
    { year: 1900, title: 'プランクのエネルギー量子', note: 'プランクが黒体放射の法則を導くため、エネルギーが振動数に比例した大きさのかたまりに分かれると考え、12月14日にドイツ物理学会で発表した。', people: ['planck'], section: 'planck' },
    { year: 1905, title: 'アインシュタインの光量子', note: 'アインシュタインが、光そのものがエネルギーのつぶからなると考え、光電効果の性質を説明した。', people: ['einstein'], section: 'photoelectric' },
    { year: 1916, yearLabel: '1914〜1916年', title: 'ミリカンの光電効果の測定', note: 'ミリカンが、飛び出す電子のエネルギーがアインシュタインの予言どおり振動数とともに増えることを確かめ、プランク定数を求めた。', section: 'tests' },
    { year: 1923, title: 'コンプトン効果', note: 'コンプトンが、電子に当たって曲がったX線の波長が長くなることを示し、光子が電子とエネルギーと運動量をやりとりすることを確かめた。', section: 'tests' },
  ],
  sources: [
    { title: 'コンプトンのX線散乱の論文（Physical Review、1923年）', href: 'https://journals.aps.org/pr/abstract/10.1103/PhysRev.21.483', note: '電子とX線の衝突によって波の長さが変わるという予想と測定。', accessedAt: '2026-11-29' },
    { title: 'Physikalisch-Technische Bundesanstalt「The PTR Chronicle」（2012年）', href: 'https://www.ptb.de/cms/fileadmin/internet/publikationen/ptb_mitteilungen/mitt2012/Heft2/PTB-Mitteilungen_2012_Heft_2_en.pdf', note: '国立の研究所での黒体放射の測定と、プランクが式を見直した経緯。', accessedAt: '2026-11-29' },
    { title: 'ミリカン「A Direct Photoelectric Determination of Planck’s h」（Physical Review、1916年）', href: 'https://authors.library.caltech.edu/records/45t7b-bvc23', note: '光電効果の測定と、測定結果を光の粒で説明することへの当時の留保。', accessedAt: '2026-11-29' },
    { title: 'NASA「Measuring the Big Bang with the COBE satellite」', href: 'https://science.nasa.gov/missions/explorer/measuring-the-big-bang-with-the-cobe-satellite/', note: '宇宙背景放射の黒体スペクトルと温度のむらを測った成果。', accessedAt: '2026-11-29' },
    { title: 'Bohr「The Structure of the Atom」ノーベル講演（Nobel Prize Outreach、1922年）', href: 'https://www.nobelprize.org/uploads/2018/06/bohr-lecture.pdf', note: 'プランクの黒体放射研究から光量子と原子模型へつながる経緯。', accessedAt: '2026-11-28' },
    { title: 'Planck「On the Theory of the Energy Distribution Law of the Normal Spectrum」英訳（Universitat de Barcelona所蔵、1900年原著）', href: 'https://www.ub.edu/hcub/hfq/sites/default/files/planck_1900_deduccio%281%29.pdf', note: 'エネルギーの分け方を数え、測定と合う法則を導いた方法。', accessedAt: '2026-11-28' },
    { title: 'Einstein「On a Heuristic Point of View Concerning the Production and Transformation of Light」英訳（Universität Hamburg、1905年原著）', href: 'https://maplescholar.projecthamburg.org/research/data/html/einstein_nobel_1921_en.html', note: '光量子の仮定と、振動数から電子のエネルギーを求める説明。', accessedAt: '2026-11-28' },
  ],
  sections: [
    {
      id: 'glow',
      title: '熱した鉄の色を測る',
      body: (
        <>
          <p>鉄を熱すると赤く光り、もっと熱くすると白に近い光を出します。19世紀の研究者は、材料が違っても同じ温度なら同じ色の光を出す条件があるかを調べました。</p>
          <p>キルヒホッフが考えたのは、当たった光をすべて吸い込む物です。それを熱したときに出る光なら、色ごとの強さは温度だけで決まります。この光を<Term def="当たった光をすべて吸い込む物（黒体）が、熱によって出す光や電磁波。どの波長の光がどれだけ強く出るかは、物の材料によらず温度だけで決まる。" en="black-body radiation">黒体放射</Term>といいます。</p>
          <FigCavity />
          <p>黒体に近いものを作るため、1895年、ルンマーとヴィーンは箱の小さな穴を使う方法を提案しました。穴に入った光は何度も壁に当たり、ほとんど戻ってきません。箱を熱し、穴から出る光を色に分ければ、予想と比べられます。</p>
          <ReadingNote level="supplement" title="温度を上げると、強い光の色はどう変わるか">
            <FigGlow />
            <p>人の体も熱で光を出しています。強く出るのは目で見えない赤外線の範囲です。太陽の表面はずっと熱く、強い光は目に見える色の範囲に入ります。</p>
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'mismatch',
      title: 'よく合う式に、合わない光がある',
      body: (
        <>
          <p>1896年、ヴィーンは光の強さを予想する式を示しました。ベルリン大学の<Who id="planck">マックス・プランク</Who>は、その式を熱の理論から説明しました。ところがベルリンの実験施設で箱を熱し、目に見えない赤外線まで調べると、長い波をもつ光の測定が式から外れました。</p>
          <p>ルンマーとプリングスハイムがずれを見つけ、1900年にはルーベンスとクルルバウムがさらに長い波で確かめました。プランクは自分が理論から導いた式を見直すことになりました。</p>
          <ReadingNote level="supplement" title="「紫外破局」はいつ問題になったか">
            <p>短い波で光の強さが際限なく増えるという、別の計算の問題もありました。後に紫外破局と呼ばれます。プランクが1900年の研究で直接向き合ったのは、長い波でのヴィーンの式と測定値のずれでした。</p>
            <FigMismatch />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'planck',
      title: '熱の分け方を硬貨のように数える',
      body: (
        <>
          <p>1900年10月、ルーベンスから測定の結果を直接聞いたと伝えられるプランクは、新しい式を示しました。今度は短い波と長い波の両方で測定に合います。残った仕事は、なぜその式になるかを調べることでした。</p>
          <p>プランクは<Who id="boltzmann">ルートヴィッヒ・ボルツマン</Who>が<ChapterLink n="14">気体の研究</ChapterLink>で使った方法を手がかりにしました。硬貨の組み合わせを数えるように、熱のエネルギーを決まった大きさに分け、その分け方を数えます。一回分を<Term def="プランクが振動のエネルギーを数えるために用いた一回分。1秒あたりの揺れの回数が同じなら、一回分の大きさも同じ。" en="energy quantum">エネルギー量子</Term>と呼びます。波が一秒間に揺れる回数が多いほど、一回分は大きくなります。その関係を決める値が<Term def="エネルギー量子の大きさが振動数の何倍かを表す定数。小数点のあとに0が33個続いてから6626…と数字が並ぶ、とても小さな値（単位はジュール秒）。" en="Planck constant">プランク定数</Term>です。</p>
          <FigSteps />
          <p>プランクは1900年12月14日に、この数え方を発表しました。当時は、この仮定が光そのものの姿を表すと合意されたわけではありませんでした。</p>
          <ReadingNote level="supplement" title="プランクの回想">
            <p>プランクは1931年の手紙で、この仮定は結果を出そうとして採った形式的な手段だったと振り返りました。数十年後の回想であり、1900年当時の考えをそのまま示す記録とは区別して読めます。</p>
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'photoelectric',
      title: '明るさで増えるもの、色で変わるもの',
      body: (
        <>
          <p>1887年、<Who id="hertz">ハインリッヒ・ヘルツ</Who>は金属に紫外線が当たると火花が出やすいことに気づきました。その後、光を当てた金属から、小さな粒が飛び出すと分かりました。この粒は負の電気を帯びていて、電子といいます。この現象を<Term def="金属などに光を当てると、その表面から電子が飛び出す現象。電子が飛び出すかどうかは光の振動数で決まり、明るさを変えると飛び出す電子の数が変わる。" en="photoelectric effect">光電効果</Term>と呼びます。</p>
          <p>1902年、レーナルトは同じ金属に同じ色の光を当てると、明るくしても飛び出す電子一個の勢いが変わらないことを示しました。勢いが変わるのは、光の色を変えたときでした。</p>
          <p>1905年、ベルンの特許局に勤めていた<Who id="einstein">アルベルト・アインシュタイン</Who>は、光が一回分ずつエネルギーを渡すと考えました。その一回分が<Term def="一回分の光のエネルギーを運ぶ粒。1個の光子のエネルギーは光の振動数に比例し、その比の値はプランク定数である。1905年にアインシュタインが考え、1926年にルイスが光子と名付けた。" en="photon">光子</Term>です。ここで考える普通の弱い光では、電子は光子一個分を受け取ります。色を変えると一個分のエネルギーが変わります。同じ色のまま明るくすると、届く光子が増えます。</p>
          <FigPhotoelectric />
          <ReadingNote level="supplement" title="光の波だけで考えた場合の予想">
            <FigPredict />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'tests',
      title: '予想を疑った人が、予想を確かめる',
      body: (
        <>
          <p>ミリカンは光のつぶという考えに疑いを持ちながら、飛び出す電子のエネルギーを調べました。金属の表面が汚れないよう、空気を抜いた容器の中で表面を削ってから光を当てました。1916年の論文では、光のつぶの考えに疑いを残しながらも、測定はアインシュタインの式と合うと報告しました。</p>
          <p>1922年のノーベル賞講演で、<Who id="bohr">ニールス・ボーア</Who>も光のつぶに否定的でした。同じころ、コンプトンはX線を黒鉛に当てました。電子に当たって向きを変えた光の波は前より長くなり、曲がる角度に応じて長さの変化も違いました。光がエネルギーの一部を電子に渡すと考えると、この結果が説明できました。</p>
          <FigCompton />
          <p>コンプトンは1923年に結果を発表し、この仕事で1927年のノーベル物理学賞を受けました。光のつぶを指す「光子」という名前は、1926年にルイスが使い、広まりました。</p>
          <ReadingNote level="supplement" title="ミリカンの測定とノーベル賞">
            <FigMillikan />
            <p>アインシュタインの1921年度のノーベル物理学賞は、翌年に授与されました。理由には光電効果の法則の発見が挙げられています。日本への旅の途中だったため授賞式には出席せず、1923年の受賞講演では相対性理論を話しました。</p>
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'after',
      title: 'カメラと宇宙に残る二つの手がかり',
      body: (
        <>
          <p>デジタルカメラの撮像素子では、届いた光から電気の信号を作ります。遠い宇宙を調べるときには、逆に光の色ごとの強さを測ります。宇宙から届くマイクロ波が黒体放射の形に合うことと、ごく小さなむらがあることを衛星COBEで確かめた研究は、2006年のノーベル物理学賞につながりました（<ChapterLink n="34">宇宙に残る光</ChapterLink>）。</p>
          <ReadingNote level="supplement" title="発見から応用へ">
            <p>2019年から、プランク定数の値を固定して質量の単位キログラムを定めています。</p>
            <FigLinks />
          </ReadingNote>
        </>
      ),
    },
    {
      id: 'summary',
      title: '光の一回分で、原子の中を読む',
      body: (
        <>
          <p>プランクは光を出す側のエネルギーを、決まった大きさに分けて数えました。アインシュタインは、光そのものが一回分ずつエネルギーを渡すと考えました。後の実験は、その考えを別々の角度から支えました。</p>
          <p>1911年に始まったソルベー会議では、放射と量子が議題になりました。そこで関心を集めた量子の考えを、ボーアは1913年の原子模型に使いました。<ChapterLink n="22">次の章</ChapterLink>では、原子から出る光の色が、この模型を作る手がかりになります。</p>
        </>
      ),
    },
  ]
}

export default chapter
