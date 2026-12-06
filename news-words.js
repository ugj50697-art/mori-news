// ================================================================
//  森のニュース単語帳 ― 単語のデータ
//  例文はすべて自作（記事の文はそのまま使わない）。src は下の ARTICLES の記号
// ================================================================

// ---- 読んだ記事（カードの裏に「どの記事の単語か」を出す） ----
var ARTICLES = {
  // points は「記事の主張を英語で読む」ページ（なければ書かない）
  a1: {paper:"The Japan News", topic:"カプセルトイ人気", title:"Capsule toy craze surges with market nearing ¥300 billion", points:"points-a1.html"},
  a2: {paper:"The Japan News", topic:"AIエージェントと金融のルール", title:"U.K. watchdog delivers AI warning to Meta", points:"points-a2.html"},
  a3: {paper:"The Japan News", topic:"ウォーレン・バフェットの生き方", title:"Warren Buffett, the billionaire with perfect decency", points:"points-a3.html"}
};

// ---- 経済 ----
var ECON = [
 {w:"craze", ipa:"/kreɪz/", kana:"クレイズ", m:"大流行、ブーム", ex:"Capsule toys are a big craze among young people.", ja:"カプセルトイは若い人の間で大流行している", src:"a1"},
 {w:"surge", ipa:"/sɜːrdʒ/", kana:"サージ", m:"急増する、急に高まる", ex:"Sales of the new snack surged after it appeared on TV.", ja:"テレビに出たあと、新しいお菓子の売り上げが急増した", src:"a1"},
 {w:"market", ipa:"/ˈmɑːrkɪt/", kana:"マーケット", m:"市場（しじょう）", ex:"The market for cute goods keeps growing.", ja:"かわいいグッズの市場は大きくなり続けている", src:"a1"},
 {w:"billion", ipa:"/ˈbɪljən/", kana:"ビリオン", m:"10億", ex:"One billion is one thousand million.", ja:"10億は100万の1000倍だ", src:"a1"},
 {w:"diverse", ipa:"/daɪˈvɜːrs/", kana:"ダイヴァース", m:"多様な、さまざまな", ex:"The shop sells diverse goods, from toys to cosmetics.", ja:"その店はおもちゃから化粧品まで、さまざまな品物を売っている", src:"a1"},
 {w:"nationwide", ipa:"/ˌneɪʃnˈwaɪd/", kana:"ネイションワイド", m:"全国的な、全国で", ex:"The game became popular nationwide.", ja:"そのゲームは全国で人気になった", src:"a1"},
 {w:"inbound tourist", ipa:"/ˈɪnbaʊnd ˈtʊrɪst/", kana:"インバウンド トゥアリスト", m:"訪日外国人旅行者", ex:"Many inbound tourists buy small toys as gifts.", ja:"多くの訪日外国人旅行者が、小さなおもちゃをおみやげに買う", src:"a1"},
 {w:"record", ipa:"/ˈrekərd/", kana:"レカード", m:"記録的な、過去最高の", ex:"The store had record sales in December.", ja:"その店は12月に過去最高の売り上げを記録した", src:"a1"},
 {w:"fiscal year", ipa:"/ˈfɪskl jɪr/", kana:"フィスカル イヤー", m:"会計年度（日本ではふつう4月〜翌年3月）", ex:"In Japan, the fiscal year usually starts in April.", ja:"日本では、会計年度はふつう4月に始まる", src:"a1"},
 {w:"operate", ipa:"/ˈɑːpəreɪt/", kana:"アパレイト", m:"（店・会社を）運営する", ex:"The company operates many stores in Tokyo.", ja:"その会社は東京で多くの店を運営している", src:"a1"},
 {w:"demand", ipa:"/dɪˈmænd/", kana:"ディマンド", m:"需要（ほしいと思う人の多さ）", ex:"There is strong demand for Japanese snacks overseas.", ja:"海外では日本のお菓子の需要が大きい", src:"a1"},
 {w:"souvenir", ipa:"/ˌsuːvəˈnɪr/", kana:"スーヴェニア", m:"おみやげ、記念品", ex:"She bought a key chain as a souvenir of Kyoto.", ja:"彼女は京都のおみやげにキーホルダーを買った", src:"a1"},
 {w:"steadily", ipa:"/ˈstedɪli/", kana:"ステディリィ", m:"着実に、少しずつ確実に", ex:"The number of visitors has increased steadily.", ja:"訪れる人の数は着実に増えてきた", src:"a1"},
 {w:"manufacturer", ipa:"/ˌmænjəˈfæktʃərər/", kana:"マニュファクチャラー", m:"製造業者、メーカー", ex:"The toy manufacturer makes new items every month.", ja:"そのおもちゃメーカーは毎月新しい商品を作っている", src:"a1"},
 {w:"representative", ipa:"/ˌreprɪˈzentətɪv/", kana:"レプリゼンタティヴ", m:"代表者、（会社の）担当者", ex:"A company representative answered our questions.", ja:"会社の担当者が私たちの質問に答えてくれた", src:"a1"},
 {w:"embrace", ipa:"/ɪmˈbreɪs/", kana:"イムブレイス", m:"（考え・文化などを）受け入れる", ex:"Many young people embrace fan culture.", ja:"多くの若者がファン文化を受け入れている", src:"a1"},
 {w:"practical", ipa:"/ˈpræktɪkl/", kana:"プラクティカル", m:"実用的な、役に立つ", ex:"This small bag is cute and practical.", ja:"この小さなバッグはかわいくて実用的だ", src:"a1"},
 {w:"expand", ipa:"/ɪkˈspænd/", kana:"イクスパンド", m:"拡大する、広げる", ex:"The company plans to expand its business overseas.", ja:"その会社は海外へ事業を広げる計画だ", src:"a1"}
];

// ---- テクノロジー ----
var TECH = [
 {w:"watchdog", ipa:"/ˈwɑːtʃdɔːɡ/", kana:"ワッチドーグ", m:"監視機関、お目付け役", ex:"The government watchdog checks whether companies follow the rules.", ja:"政府の監視機関は、会社がルールを守っているかを調べる", src:"a2"},
 {w:"financial", ipa:"/faɪˈnænʃl/", kana:"ファイナンシャル", m:"金融の、お金に関する", ex:"Banks and insurance companies provide financial services.", ja:"銀行や保険会社は金融サービスを提供している", src:"a2"},
 {w:"AI agent", ipa:"/ˌeɪ ˈaɪ ˈeɪdʒənt/", kana:"エイアイ エイジェント", m:"AIエージェント（人の代わりに作業をこなすAI）", ex:"An AI agent can book a hotel for you.", ja:"AIエージェントは、あなたの代わりにホテルを予約できる", src:"a2"},
 {w:"urge", ipa:"/ɜːrdʒ/", kana:"アージ", m:"強く求める、強くすすめる", ex:"The teacher urged us to start studying early.", ja:"先生は私たちに、早めに勉強を始めるよう強くすすめた", src:"a2"},
 {w:"launch", ipa:"/lɔːntʃ/", kana:"ローンチ", m:"（新しい商品・サービスを）始める、発売する", ex:"The company launched its new app in Japan last month.", ja:"その会社は先月、日本で新しいアプリの提供を始めた", src:"a2"},
 {w:"refund", ipa:"/ˈriːfʌnd/", kana:"リーファンド", m:"払いもどし、返金", ex:"I asked the shop for a refund because the shoes were broken.", ja:"靴がこわれていたので、店に返金を求めた", src:"a2"},
 {w:"personalized", ipa:"/ˈpɜːrsənəlaɪzd/", kana:"パーソナライズド", m:"一人ひとりに合わせた", ex:"The app gives personalized advice to each user.", ja:"そのアプリは、利用者一人ひとりに合わせたアドバイスをくれる", src:"a2"},
 {w:"exempt", ipa:"/ɪɡˈzempt/", kana:"イグゼンプト", m:"（義務・規則などを）免除された　be exempt from 〜", ex:"Small shops are exempt from this new tax.", ja:"小さな店は、この新しい税を免除されている", src:"a2"},
 {w:"regulation", ipa:"/ˌreɡjuˈleɪʃn/", kana:"レギュレイション", m:"規制、規則", ex:"New regulations on AI are being discussed around the world.", ja:"AIについての新しい規制が、世界中で話し合われている", src:"a2"},
 {w:"grapple with", ipa:"/ˈɡræpl wɪð/", kana:"グラプル ウィズ", m:"（むずかしい問題に）取り組む", ex:"Many schools are grappling with how to use AI in class.", ja:"多くの学校が、授業でAIをどう使うかという問題に取り組んでいる", src:"a2"},
 {w:"lucrative", ipa:"/ˈluːkrətɪv/", kana:"ルークラティヴ", m:"もうかる、利益の多い", ex:"Online shopping has become a lucrative business.", ja:"ネット通販はもうかる商売になった", src:"a2"},
 {w:"regulator", ipa:"/ˈreɡjuleɪtər/", kana:"レギュレイター", m:"規制当局（ルールを作って守らせる役所）", ex:"Regulators want to protect people from risky products.", ja:"規制当局は、危険な商品から人々を守りたいと考えている", src:"a2"},
 {w:"scrutinize", ipa:"/ˈskruːtənaɪz/", kana:"スクルートゥナイズ", m:"細かく調べる、精査する", ex:"The teacher scrutinized my report for mistakes.", ja:"先生は、私のレポートにまちがいがないか細かく調べた", src:"a2"},
 {w:"consumer", ipa:"/kənˈsuːmər/", kana:"カンスーマー", m:"消費者（お金を払って物やサービスを使う人）", ex:"Consumers should read the rules before they pay.", ja:"消費者は、お金を払う前に規約を読むべきだ", src:"a2"},
 {w:"mortgage", ipa:"/ˈmɔːrɡɪdʒ/", kana:"モーギッジ", m:"住宅ローン", ex:"My parents are still paying off the mortgage on our house.", ja:"両親は、家の住宅ローンをまだ返している", src:"a2"},
 {w:"spokesperson", ipa:"/ˈspoʊkspɜːrsn/", kana:"スポウクスパースン", m:"広報担当者、報道官", ex:"A spokesperson for the company answered reporters' questions.", ja:"その会社の広報担当者が、記者の質問に答えた", src:"a2"},
 {w:"license", ipa:"/ˈlaɪsns/", kana:"ライセンス", m:"免許、許可", ex:"You need a license to drive a car.", ja:"車を運転するには免許が必要だ", src:"a2"},
 {w:"comply with", ipa:"/kəmˈplaɪ wɪð/", kana:"カンプライ ウィズ", m:"（法律・規則に）従う、守る", ex:"All companies must comply with the law.", ja:"すべての会社は法律に従わなければならない", src:"a2"}
];

// ---- Warren Buffett, the billionaire with perfect decency（経済を通した生き方の考え方） ----
var BUFFETT = [
 {w:"billionaire", ipa:"/ˌbɪljəˈner/", kana:"ビリャネア", m:"億万長者（10億ドル以上の財産を持つ人）", ex:"The billionaire lives in a small, ordinary house.", ja:"その億万長者は、小さくてふつうの家に住んでいる", src:"a3"},
 {w:"decency", ipa:"/ˈdiːsnsi/", kana:"ディースンスィ", m:"誠実さ、まっとうさ　形 decent（まっとうな）", ex:"He treated everyone with decency, rich or poor.", ja:"彼は、お金持ちにも貧しい人にも、誠実に接した", src:"a3"},
 {w:"investor", ipa:"/ɪnˈvestər/", kana:"インヴェスター", m:"投資家　動 invest（投資する）", ex:"Smart investors think about the long term.", ja:"賢い投資家は長い目でものを考える", src:"a3"},
 {w:"fortune", ipa:"/ˈfɔːrtʃən/", kana:"フォーチュン", m:"財産、大金（「運」の意味もある）", ex:"She made a fortune by selling her own designs.", ja:"彼女は自分のデザインを売って大金をかせいだ", src:"a3"},
 {w:"go bankrupt", ipa:"/ɡoʊ ˈbæŋkrʌpt/", kana:"ゴウ バンクラプト", m:"倒産する、破産する", ex:"The small bookstore went bankrupt last year.", ja:"その小さな書店は去年倒産した", src:"a3"},
 {w:"shareholder", ipa:"/ˈʃerhoʊldər/", kana:"シェアホウルダー", m:"株主（会社の株を持っている人）", ex:"The shareholders were happy with the company's results.", ja:"株主たちは会社の成績に満足した", src:"a3"},
 {w:"stock", ipa:"/stɑːk/", kana:"スタック", m:"株、株式", ex:"My uncle bought stock in a game company.", ja:"おじはゲーム会社の株を買った", src:"a3"},
 {w:"acquire", ipa:"/əˈkwaɪər/", kana:"アクワイア", m:"（会社などを）買収する、手に入れる　名 acquisition", ex:"The big company acquired a small startup.", ja:"その大企業は小さな新興企業を買収した", src:"a3"},
 {w:"profitability", ipa:"/ˌprɑːfɪtəˈbɪləti/", kana:"プラフィタビリティ", m:"利益を出す力、収益性　名 profit（利益）", ex:"The new manager improved the shop's profitability.", ja:"新しい店長は、その店のもうける力を高めた", src:"a3"},
 {w:"competitive", ipa:"/kəmˈpetətɪv/", kana:"カンペティティヴ", m:"競争の、ほかに負けない", ex:"The company has a competitive advantage in price.", ja:"その会社は、値段の面でほかに負けない強みを持っている", src:"a3"},
 {w:"compensation", ipa:"/ˌkɑːmpenˈseɪʃn/", kana:"カンペンセイション", m:"報酬、給料（「つぐない」の意味もある）", ex:"Some company leaders receive huge compensation.", ja:"会社のトップの中には、ばく大な報酬を受け取る人もいる", src:"a3"},
 {w:"on the edge of", ipa:"/ɑːn ði edʒ əv/", kana:"アン ズィ エッジ アヴ", m:"〜の寸前で、今にも〜しそうで", ex:"The team was on the edge of losing, but they won in the end.", ja:"そのチームは負ける寸前だったが、最後には勝った", src:"a3"},
 {w:"stay afloat", ipa:"/steɪ əˈfloʊt/", kana:"ステイ アフロウト", m:"（会社が）つぶれずにもちこたえる（もとは「浮いている」）", ex:"The restaurant cut its costs to stay afloat.", ja:"そのレストランは、つぶれないように費用を減らした", src:"a3"},
 {w:"ethical", ipa:"/ˈeθɪkl/", kana:"エスィカル", m:"倫理的な、道徳にかなった", ex:"Companies should make money in an ethical way.", ja:"会社は道徳にかなったやり方でお金をもうけるべきだ", src:"a3"},
 {w:"takeover", ipa:"/ˈteɪkoʊvər/", kana:"テイコウヴァー", m:"（会社の）乗っ取り、買収", ex:"The workers were worried about the takeover.", ja:"社員たちは会社の買収を心配していた", src:"a3"},
 {w:"principle", ipa:"/ˈprɪnsəpl/", kana:"プリンスィプル", m:"原則、主義、（自分の）信念", ex:"Honesty is one of her most important principles.", ja:"正直であることは、彼女のいちばん大切な信念の1つだ", src:"a3"},
 {w:"foundation", ipa:"/faʊnˈdeɪʃn/", kana:"ファウンデイション", m:"財団（寄付されたお金で社会のための活動をする団体）", ex:"The foundation gives money to schools in poor areas.", ja:"その財団は、まずしい地域の学校にお金を寄付している", src:"a3"},
 {w:"beloved", ipa:"/bɪˈlʌvɪd/", kana:"ビラヴィド", m:"（多くの人に）愛された、敬愛された", ex:"The old teacher was beloved by all his students.", ja:"その年配の先生は、生徒みんなに愛されていた", src:"a3"},
 {w:"attentively", ipa:"/əˈtentɪvli/", kana:"アテンティヴリィ", m:"注意深く、熱心に（聞く・見る）", ex:"The students listened attentively to the guest speaker.", ja:"生徒たちはゲストの話を熱心に聞いた", src:"a3"},
 {w:"equal", ipa:"/ˈiːkwəl/", kana:"イークワル", m:"（動詞）〜に匹敵する、〜に並ぶ", ex:"No one has equaled her record yet.", ja:"まだだれも彼女の記録に並んでいない", src:"a3"},
 {w:"come close (to)", ipa:"/kʌm kloʊs/", kana:"カム クロウス", m:"（〜に）近づく、あと一歩まで迫る", ex:"Our team came close to winning the cup.", ja:"私たちのチームは優勝にあと一歩まで迫った", src:"a3"},
 {w:"contribute", ipa:"/kənˈtrɪbjuːt/", kana:"カントリビュート", m:"（お金・力を）出す、寄付する、貢献する", ex:"Each member contributed 500 yen for the party.", ja:"メンバーはそれぞれ、パーティーのために500円を出した", src:"a3"},
 {w:"fall back on", ipa:"/fɔːl bæk ɑːn/", kana:"フォール バック アン", m:"（困ったときに）〜に頼る", ex:"She has savings to fall back on if she loses her job.", ja:"彼女には、仕事を失っても頼れる貯金がある", src:"a3"},
 {w:"depression", ipa:"/dɪˈpreʃn/", kana:"ディプレション", m:"不況、恐慌（the Great Depression＝1929年からの世界恐慌）", ex:"Many people lost their jobs during the Great Depression.", ja:"世界恐慌のあいだに、多くの人が仕事を失った", src:"a3"},
 {w:"take control of", ipa:"/teɪk kənˈtroʊl əv/", kana:"テイク カントロウル アヴ", m:"〜を支配する、〜の経営権をにぎる", ex:"A new owner took control of the soccer club.", ja:"新しいオーナーがそのサッカークラブの経営権をにぎった", src:"a3"},
 {w:"public company", ipa:"/ˈpʌblɪk ˈkʌmpəni/", kana:"パブリック カンパニー", m:"上場企業（株をだれでも売り買いできる会社）", ex:"Anyone can buy shares in a public company.", ja:"上場企業の株は、だれでも買うことができる", src:"a3"},
 {w:"astonishing", ipa:"/əˈstɑːnɪʃɪŋ/", kana:"アスタニシング", m:"おどろくべき、びっくりするほどの", ex:"The young pianist showed astonishing skill.", ja:"その若いピアニストは、おどろくほどの腕前を見せた", src:"a3"},
 {w:"fraction", ipa:"/ˈfrækʃn/", kana:"フラクション", m:"ごく一部、ほんのわずか（数学では「分数」）", ex:"The used phone costs only a fraction of the new price.", ja:"その中古の電話は、新品のほんの一部の値段しかしない", src:"a3"},
 {w:"chief executive", ipa:"/tʃiːf ɪɡˈzekjətɪv/", kana:"チーフ イグゼキュティヴ", m:"最高経営責任者、社長（CEO）", ex:"The chief executive explained the company's new plan.", ja:"社長が会社の新しい計画を説明した", src:"a3"},
 {w:"long-term", ipa:"/ˌlɔːŋ ˈtɜːrm/", kana:"ローング ターム", m:"長期的な", ex:"Learning English is a long-term project.", ja:"英語の学習は長期的な取り組みだ", src:"a3"},
 {w:"interests", ipa:"/ˈɪntrəsts/", kana:"インタレスツ", m:"利益、得になること（複数形で）", ex:"A good leader thinks about the interests of everyone.", ja:"よい指導者は、みんなの利益を考える", src:"a3"},
 {w:"predict", ipa:"/prɪˈdɪkt/", kana:"プリディクト", m:"予測する、予言する", ex:"Experts predict that prices will rise next year.", ja:"専門家は、来年物価が上がると予測している", src:"a3"},
 {w:"time frame", ipa:"/ˈtaɪm freɪm/", kana:"タイム フレイム", m:"（ものごとを行う）期間、時間のわく", ex:"We must finish the work within a short time frame.", ja:"短い期間のうちに、その仕事を終えなければならない", src:"a3"},
 {w:"grant", ipa:"/ɡrænt/", kana:"グラント", m:"（正式に）与える／与えられるもの（補助金・権利）", ex:"The city granted money to the new library.", ja:"市は新しい図書館にお金を出した", src:"a3"},
 {w:"consistent", ipa:"/kənˈsɪstənt/", kana:"カンスィステント", m:"一貫した、いつも変わらない", ex:"He has been a consistent player all season.", ja:"彼はシーズンを通して安定した選手だった", src:"a3"},
 {w:"moat", ipa:"/moʊt/", kana:"モウト", m:"（城の）堀 → ビジネスでは「ほかの会社が近づけない強み」", ex:"A famous brand works like a moat around a company.", ja:"有名なブランドは、会社を守る堀のような働きをする", src:"a3"},
 {w:"capital", ipa:"/ˈkæpɪtl/", kana:"キャピタル", m:"資本、元手（「首都」「大文字」の意味もある）", ex:"You need some capital to start a business.", ja:"商売を始めるには、いくらかの元手が必要だ", src:"a3"},
 {w:"requirement", ipa:"/rɪˈkwaɪərmənt/", kana:"リクワイアメント", m:"必要なもの、必要条件", ex:"A passport is a requirement for traveling abroad.", ja:"パスポートは海外旅行に必要なものだ", src:"a3"},
 {w:"come down to", ipa:"/kʌm daʊn tuː/", kana:"カム ダウン トゥ", m:"結局〜ということになる、〜に行きつく", ex:"The choice came down to price and quality.", ja:"選ぶ決め手は、結局値段と品質だった", src:"a3"},
 {w:"bet on", ipa:"/bet ɑːn/", kana:"ベット アン", m:"〜に賭ける、〜を信じて任せる", ex:"The coach bet on the young player, and she scored.", ja:"監督はその若い選手に賭け、彼女は得点した", src:"a3"},
 {w:"desperation", ipa:"/ˌdespəˈreɪʃn/", kana:"デスパレイション", m:"必死、追いつめられた状態　形 desperate", ex:"In desperation, he called his parents for help.", ja:"追いつめられて、彼は両親に助けを求めた", src:"a3"},
 {w:"lifetime", ipa:"/ˈlaɪftaɪm/", kana:"ライフタイム", m:"一生、生涯", ex:"A trip to space is a once-in-a-lifetime chance.", ja:"宇宙旅行は一生に一度のチャンスだ", src:"a3"},
 {w:"interference", ipa:"/ˌɪntərˈfɪrəns/", kana:"インターフィアレンス", m:"干渉、口出し　動 interfere", ex:"The students planned the festival without interference from teachers.", ja:"生徒たちは、先生の口出しなしに文化祭を計画した", src:"a3"},
 {w:"corporate", ipa:"/ˈkɔːrpərət/", kana:"コーポレット", m:"会社の、企業の", ex:"She works at the corporate office in Tokyo.", ja:"彼女は東京の本社で働いている", src:"a3"},
 {w:"seamless", ipa:"/ˈsiːmləs/", kana:"シームレス", m:"継ぎ目のない、なめらかな", ex:"The app offers a seamless way to pay.", ja:"そのアプリは、すんなり支払いができる方法を提供している", src:"a3"},
 {w:"deserved", ipa:"/dɪˈzɜːrvd/", kana:"ディザーヴド", m:"（受けるのに）ふさわしい、当然の　動 deserve", ex:"Her win was well deserved.", ja:"彼女の勝利は当然のものだった", src:"a3"},
 {w:"judge", ipa:"/dʒʌdʒ/", kana:"ジャッジ", m:"（名詞）判断する人、目きき　a good judge of 〜", ex:"My grandmother is a good judge of character.", ja:"祖母は人を見る目がある", src:"a3"},
 {w:"insurance", ipa:"/ɪnˈʃʊrəns/", kana:"インシュアランス", m:"保険", ex:"Car insurance helps pay for accident costs.", ja:"自動車保険は、事故の費用を払う助けになる", src:"a3"},
 {w:"claim", ipa:"/kleɪm/", kana:"クレイム", m:"（保険金などの）請求／主張する", ex:"He made an insurance claim after the storm.", ja:"彼は嵐のあと、保険金を請求した", src:"a3"},
 {w:"commissioner", ipa:"/kəˈmɪʃənər/", kana:"カミショナー", m:"（役所の）長官、委員", ex:"The commissioner made a new rule for the league.", ja:"長官はリーグの新しい規則を作った", src:"a3"},
 {w:"infusion", ipa:"/ɪnˈfjuːʒn/", kana:"インフュージョン", m:"（お金・力の）注入　a cash infusion（資金注入）", ex:"The company survived thanks to a cash infusion from the bank.", ja:"銀行からの資金注入のおかげで、その会社は生きのびた", src:"a3"},
 {w:"tribute", ipa:"/ˈtrɪbjuːt/", kana:"トリビュート", m:"たたえるもの、（よさの）あかし　a tribute to 〜", ex:"The concert was a tribute to the late singer.", ja:"そのコンサートは、亡くなった歌手をたたえるものだった", src:"a3"},
 {w:"size up", ipa:"/saɪz ʌp/", kana:"サイズ アップ", m:"（人・状況を）見きわめる、評価する", ex:"The coach sized up the new players at the first practice.", ja:"監督は最初の練習で、新しい選手たちを見きわめた", src:"a3"},
 {w:"brilliantly", ipa:"/ˈbrɪljəntli/", kana:"ブリリャントリィ", m:"見事に、すばらしく", ex:"The team played brilliantly in the final.", ja:"チームは決勝で見事なプレーをした", src:"a3"},
 {w:"inventor", ipa:"/ɪnˈventər/", kana:"インヴェンター", m:"発明家、（新しいものを）生み出した人", ex:"The inventor of the game became famous.", ja:"そのゲームの考案者は有名になった", src:"a3"},
 {w:"complex", ipa:"/kəmˈpleks/", kana:"カンプレクス", m:"複雑な", ex:"Climate change is a complex problem.", ja:"気候変動は複雑な問題だ", src:"a3"},
 {w:"infuriatingly", ipa:"/ɪnˈfjʊrieɪtɪŋli/", kana:"インフュリエイティングリィ", m:"腹立たしいほど、しゃくにさわるほど（ほめ言葉にも使う）", ex:"My brother is infuriatingly good at every sport.", ja:"兄はしゃくにさわるほど、どのスポーツも上手だ", src:"a3"},
 {w:"annual", ipa:"/ˈænjuəl/", kana:"アニュアル", m:"年に1度の、毎年の　annual report（年次報告書）", ex:"The school holds an annual sports day in October.", ja:"その学校は毎年10月に運動会を開く", src:"a3"},
 {w:"journalist", ipa:"/ˈdʒɜːrnəlɪst/", kana:"ジャーナリスト", m:"記者、ジャーナリスト", ex:"The journalist interviewed people on the street.", ja:"その記者は、通りで人々に取材した", src:"a3"},
 {w:"readable", ipa:"/ˈriːdəbl/", kana:"リーダブル", m:"読みやすい", ex:"This textbook is short and readable.", ja:"この教科書は短くて読みやすい", src:"a3"},
 {w:"unique", ipa:"/juˈniːk/", kana:"ユニーク", m:"ただ1つの、ほかにない（「変わった」ではない）", ex:"Each person's fingerprints are unique.", ja:"一人ひとりの指紋は、ほかにないものだ", src:"a3"},
 {w:"tombstone", ipa:"/ˈtuːmstoʊn/", kana:"トゥームストウン", m:"墓石", ex:"His name is carved on the tombstone.", ja:"彼の名前が墓石にきざまれている", src:"a3"},
 {w:"assure", ipa:"/əˈʃʊr/", kana:"アシュア", m:"（人に〜だと）請け合う、安心させる　assure 人 that 〜", ex:"The doctor assured me that I would be fine.", ja:"医者は、私が大丈夫だと請け合ってくれた", src:"a3"},
 {w:"intention", ipa:"/ɪnˈtenʃn/", kana:"インテンション", m:"意図、つもり　have no intention of 〜ing", ex:"I have no intention of giving up.", ja:"あきらめるつもりはまったくない", src:"a3"},
 {w:"in essence", ipa:"/ɪn ˈesns/", kana:"イン エッセンス", m:"本質的には、要するに", ex:"In essence, the plan is about saving time.", ja:"要するに、その計画は時間を節約するためのものだ", src:"a3"},
 {w:"director", ipa:"/dəˈrektər/", kana:"ディレクター", m:"取締役（会社の経営を決める役員）、（映画の）監督", ex:"The directors met to discuss the budget.", ja:"取締役たちは、予算を話し合うために集まった", src:"a3"},
 {w:"accomplish", ipa:"/əˈkɑːmplɪʃ/", kana:"アカンプリッシュ", m:"やりとげる、成しとげる", ex:"She accomplished her goal of running a full marathon.", ja:"彼女は、フルマラソンを走るという目標をやりとげた", src:"a3"},
 {w:"board", ipa:"/bɔːrd/", kana:"ボード", m:"取締役会、委員会（「板」の意味もある）", ex:"The board decided to open a new factory.", ja:"取締役会は、新しい工場を開くことを決めた", src:"a3"},
 {w:"pursue", ipa:"/pərˈsuː/", kana:"パースー", m:"追い求める、（計画などを）進める", ex:"He moved to Tokyo to pursue his dream of becoming an actor.", ja:"彼は、俳優になる夢を追って東京に移った", src:"a3"},
 {w:"unfriendly", ipa:"/ʌnˈfrendli/", kana:"アンフレンドリィ", m:"友好的でない、敵対的な　unfriendly takeover（敵対的買収）", ex:"The two countries had an unfriendly relationship for years.", ja:"その2つの国は、何年も仲の悪い関係だった", src:"a3"},
 {w:"utterly", ipa:"/ˈʌtərli/", kana:"アタリィ", m:"まったく、完全に", ex:"I was utterly surprised by the news.", ja:"私はその知らせに、すっかりおどろいた", src:"a3"},
 {w:"institution", ipa:"/ˌɪnstɪˈtuːʃn/", kana:"インスティテューション", m:"機関、施設、団体（大学・病院・銀行など）", ex:"Universities are important institutions for research.", ja:"大学は研究のための大切な機関だ", src:"a3"},
 {w:"bear", ipa:"/ber/", kana:"ベア", m:"（名前・しるしを）持つ、つけている（「耐える」の意味もある）", ex:"The new hall will bear the name of its founder.", ja:"新しいホールには、創立者の名前がつけられる", src:"a3"},
 {w:"gradually", ipa:"/ˈɡrædʒuəli/", kana:"グラジュアリィ", m:"だんだんと、少しずつ", ex:"The weather gradually got warmer.", ja:"天気はだんだん暖かくなった", src:"a3"},
 {w:"establish", ipa:"/ɪˈstæblɪʃ/", kana:"イスタブリッシュ", m:"設立する、確立する", ex:"The school was established in 1950.", ja:"その学校は1950年に設立された", src:"a3"},
 {w:"admire", ipa:"/ədˈmaɪər/", kana:"アドマイア", m:"感心する、尊敬する", ex:"I admire her courage.", ja:"私は彼女の勇気に感心している", src:"a3"},
 {w:"reward", ipa:"/rɪˈwɔːrd/", kana:"リウォード", m:"報いる、ほうびを与える／報酬　be rewarded", ex:"Her hard work was rewarded with a prize.", ja:"彼女の努力は、賞で報われた", src:"a3"},
 {w:"reduction", ipa:"/rɪˈdʌkʃn/", kana:"リダクション", m:"減少、削減　動 reduce", ex:"The city aims for a 50% reduction in waste.", ja:"市は、ごみを50%減らすことを目指している", src:"a3"},
 {w:"disease", ipa:"/dɪˈziːz/", kana:"ディズィーズ", m:"病気", ex:"Washing your hands helps prevent disease.", ja:"手を洗うことは、病気を防ぐのに役立つ", src:"a3"},
 {w:"monument", ipa:"/ˈmɑːnjumənt/", kana:"マニュメント", m:"記念碑、記念の建物", ex:"The monument was built to remember the war.", ja:"その記念碑は、戦争を忘れないために建てられた", src:"a3"},
 {w:"emeritus", ipa:"/iˈmerɪtəs/", kana:"イメリタス", m:"名誉〜（引退後も称号を持つ）　chairman emeritus（名誉会長）", ex:"The old professor is now a professor emeritus.", ja:"その年配の教授は、今は名誉教授だ", src:"a3"},
 {w:"publisher", ipa:"/ˈpʌblɪʃər/", kana:"パブリシャー", m:"（新聞の）発行人、出版社", ex:"The publisher decided to print more copies.", ja:"出版社は、もっと部数を刷ることに決めた", src:"a3"},
 {w:"chairman", ipa:"/ˈtʃermən/", kana:"チェアマン", m:"会長、議長（chair, chairperson とも言う）", ex:"The chairman opened the meeting at ten.", ja:"会長は10時に会議を始めた", src:"a3"},
 {w:"competitor", ipa:"/kəmˈpetɪtər/", kana:"カンペティター", m:"競争相手、ライバル会社", ex:"The company lowered its prices to beat its competitors.", ja:"その会社は、ライバル会社に勝つために値段を下げた", src:"a3"},
 {w:"salary", ipa:"/ˈsæləri/", kana:"サラリィ", m:"給料（月給・年俸）", ex:"She gets a good salary as a nurse.", ja:"彼女は看護師として、よい給料をもらっている", src:"a3"},
 {w:"protective", ipa:"/prəˈtektɪv/", kana:"プロテクティヴ", m:"守る、保護する", ex:"Wear protective glasses when you do the experiment.", ja:"実験をするときは、保護めがねをかけなさい", src:"a3"},
 {w:"advantage", ipa:"/ədˈvæntɪdʒ/", kana:"アドヴァンティッジ", m:"有利な点、強み", ex:"Being tall is an advantage in basketball.", ja:"背が高いことは、バスケットボールで有利だ", src:"a3"},
 {w:"perform", ipa:"/pərˈfɔːrm/", kana:"パフォーム", m:"（仕事を）やってのける、成績をあげる、演じる", ex:"The new store performed better than expected.", ja:"新しい店は、予想よりよい成績をあげた", src:"a3"},
 {w:"be guided by", ipa:"/bi ˈɡaɪdɪd baɪ/", kana:"ビ ガイディド バイ", m:"〜に導かれる、〜を指針にする", ex:"She is guided by her belief in fairness.", ja:"彼女は、公平さへの信念を指針にしている", src:"a3"},
 {w:"fill a need", ipa:"/fɪl ə niːd/", kana:"フィル ア ニード", m:"必要を満たす、求められているものを提供する", ex:"The new bus line fills a need in the village.", ja:"新しいバス路線は、村の必要を満たしている", src:"a3"},
 {w:"worldwide", ipa:"/ˌwɜːrldˈwaɪd/", kana:"ワールドワイド", m:"世界中で、世界的な", ex:"The song became a hit worldwide.", ja:"その歌は世界中でヒットした", src:"a3"},
 {w:"educate", ipa:"/ˈedʒukeɪt/", kana:"エジュケイト", m:"教育する　educate oneself（独学する）", ex:"He educated himself by reading many books.", ja:"彼は、たくさんの本を読んで独学した", src:"a3"},
 {w:"railroad", ipa:"/ˈreɪlroʊd/", kana:"レイルロウド", m:"鉄道（イギリスでは railway）", ex:"The railroad connects the two cities.", ja:"その鉄道は、2つの都市を結んでいる", src:"a3"},
 {w:"option", ipa:"/ˈɑːpʃn/", kana:"アプション", m:"選択肢／（株の）オプション＝決まった値段で株を買える権利", ex:"Taking the train is the cheapest option.", ja:"電車で行くのが、いちばん安い選択肢だ", src:"a3"},
 {w:"wealth", ipa:"/welθ/", kana:"ウェルス", m:"富、財産", ex:"Health is more important than wealth.", ja:"健康は富よりも大切だ", src:"a3"},
 {w:"give away", ipa:"/ɡɪv əˈweɪ/", kana:"ギヴ アウェイ", m:"ただであげる、手ばなす、寄付する", ex:"She gave away her old clothes to a charity.", ja:"彼女は、古い服を慈善団体にあげた", src:"a3"},
 {w:"wisely", ipa:"/ˈwaɪzli/", kana:"ワイズリィ", m:"賢く、賢明に", ex:"Use your free time wisely.", ja:"自由な時間を賢く使いなさい", src:"a3"},
 {w:"partner", ipa:"/ˈpɑːrtnər/", kana:"パートナー", m:"共同経営者、仲間", ex:"The two friends became business partners.", ja:"2人の友人は共同経営者になった", src:"a3"},
 {w:"vice", ipa:"/vaɪs/", kana:"ヴァイス", m:"副〜（vice chairman＝副会長、vice president＝副社長）", ex:"The vice principal gave a speech at the ceremony.", ja:"教頭先生が式でスピーチをした", src:"a3"},
 {w:"route", ipa:"/ruːt/", kana:"ルート", m:"（動詞）（〜へ）回す、送る（名詞は「道筋、ルート」）", ex:"All calls are routed to the support center.", ja:"電話はすべて、サポートセンターに回される", src:"a3"}
];

// ================================================================
//  テーマの一覧（トップに並ぶ順）
//  新しい記事を読んだら：
//   1. ARTICLES に記事を1行足す（a2, a3 …）
//   2. そのテーマの配列の「後ろ」に単語を足す（音声の番号がずれないように）
//   3. 新しいテーマなら var SCIENCE = [ … ]; を書き、下の THEMES に1行足す
//      color は navy / wine / blue / gold / purple から選ぶ
//   4. 音声ファイル audio/econ-19-w.mp3 などを作る
// ================================================================
var THEMES = [
  {id:"econ", icon:"💹", name:"経済", en:"ECONOMY", color:"navy",
   desc:"お金・会社・市場のニュースでよく出ることば",
   words:ECON},
  {id:"tech", icon:"💻", name:"テクノロジー", en:"TECHNOLOGY", color:"blue",
   desc:"AI・IT・インターネットのニュースでよく出ることば",
   words:TECH},
  // 記事1本で1テーマ。見出しをそのままテーマ名にする（headline:true のときは「〜のことば」をつけない）
  {id:"buffett", icon:"🧭", name:"Warren Buffett, the billionaire with perfect decency", en:"ECONOMY × PHILOSOPHY OF LIFE", color:"gold", headline:true,
   desc:"経済の記事から、お金・仕事・生き方の考え方を学ぶことば",
   words:BUFFETT}
];
