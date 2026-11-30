// ================================================================
//  森のニュース単語帳 ― 単語のデータ
//  例文はすべて自作（記事の文はそのまま使わない）。src は下の ARTICLES の記号
// ================================================================

// ---- 読んだ記事（カードの裏に「どの記事の単語か」を出す） ----
var ARTICLES = {
  // points は「記事の主張を英語で読む」ページ（なければ書かない）
  a1: {paper:"The Japan News", topic:"カプセルトイ人気", title:"Capsule toy craze surges with market nearing ¥300 billion", points:"points-a1.html"}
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
   words:ECON}
];
