// ================================================================
//  森のニュース単語帳 ― 単語のデータ
//  例文はすべて自作（記事の文はそのまま使わない）。src は下の ARTICLES の記号
// ================================================================

// ---- 読んだ記事（カードの裏に「どの記事の単語か」を出す） ----
var ARTICLES = {
  // points は「記事の主張を英語で読む」ページ（なければ書かない）
  a1: {paper:"The Japan News", topic:"カプセルトイ人気", title:"Capsule toy craze surges with market nearing ¥300 billion", points:"points-a1.html"},
  a2: {paper:"The Japan News", topic:"AIエージェントと金融のルール", title:"U.K. watchdog delivers AI warning to Meta", points:"points-a2.html"}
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
   words:TECH}
];
