"use strict";

// 演唱拼寫以創作輔助為目的，詞彙表可依實際腔調持續擴充。
const entries = [
  {word:"亻厓",sixian:"ngaiˇ",miaoli:"ngaiˇ",suno:"ngái",category:"鼻音與特殊音",note:"鼻音聲母 ng 以連寫保留，調號提示母音。"},
  {word:"你",sixian:"ngiˇ",miaoli:"nˇ",suno:"ngi / 은",category:"鼻音與特殊音",note:"四縣腔保留 ngi；苗栗腔 n 可用韓文成音節鼻音 은。"},
  {word:"佢",sixian:"giˇ",miaoli:"giˇ",suno:"ґi",category:"聲母防雷",note:"用烏克蘭文 ґ 保持 i 前硬音。"},
  {word:"係",sixian:"heˊ",miaoli:"heˊ",suno:"hé",category:"陰聲韻",note:"越南文調號協助鎖定母音。"},
  {word:"毋",sixian:"mˇ",miaoli:"mˇ",suno:"음",category:"鼻音與特殊音",note:"韓文成音節鼻音，避免母音被補出。"},
  {word:"个",sixian:"e",miaoli:"e",suno:"e",category:"陰聲韻",note:"保留簡潔母音拼寫。"},
  {word:"有",sixian:"iuˋ",miaoli:"iuˋ",suno:"yú",category:"陰聲韻",note:"依語境調整母音與聲調標記。"},
  {word:"無",sixian:"moˇ",miaoli:"moˇ",suno:"mó",category:"陰聲韻",note:"加調號區別英文撞字。"},
  {word:"講",sixian:"gongˋ",miaoli:"gongˋ",suno:"góng",category:"陽聲韻",note:"保留 -ng 韻尾。"},
  {word:"話",sixian:"vaˊ",miaoli:"vaˊ",suno:"vá",category:"陰聲韻",note:"以調號提示母音音質。"},
  {word:"客家",sixian:"hagˋ-gaˊ",miaoli:"hagˋ-gaˊ",suno:"hag-ga",category:"入聲韻",note:"第一音節保留 -g 塞音尾。"},
  {word:"人",sixian:"nginˇ",miaoli:"nginˇ",suno:"ngin",category:"陽聲韻",note:"保留鼻音韻尾與 ng 聲母。"},
  {word:"世",sixian:"seˋ",miaoli:"seˋ",suno:"sè",category:"陰聲韻",note:"越南文調號標示母音。"},
  {word:"代",sixian:"toiˊ",miaoli:"toiˊ",suno:"toy",category:"陰聲韻",note:"y 作為韻母滑音提示。"},
  {word:"山",sixian:"sanˊ",miaoli:"sanˊ",suno:"sán",category:"陽聲韻",note:"保留 -n 鼻音韻尾。"},
  {word:"歌",sixian:"goˊ",miaoli:"goˊ",suno:"gó",category:"陰聲韻",note:"加調號避免英文讀音干擾。"},
  {word:"月",sixian:"ngiedˋ",miaoli:"ngiedˋ",suno:"ngyéd",category:"入聲韻",note:"保留 -d 塞音尾。"},
  {word:"光",sixian:"gongˊ",miaoli:"gongˊ",suno:"góng",category:"陽聲韻",note:"保留 -ng 鼻音韻尾。"},
  {word:"花",sixian:"faˊ",miaoli:"faˊ",suno:"fá",category:"陰聲韻",note:"加調號降低英文撞字可能。"},
  {word:"心",sixian:"simˊ",miaoli:"simˊ",suno:"sim",category:"陽聲韻",note:"保留 -m 鼻音韻尾。"},
  {word:"屋",sixian:"vugˋ",miaoli:"vugˋ",suno:"vúg",category:"入聲韻",note:"保留 -g 塞音韻尾。"},
  {word:"北",sixian:"bedˋ",miaoli:"bedˋ",suno:"bed",category:"入聲韻",note:"保留 -d 塞音韻尾。"},
  {word:"記",sixian:"giˋ",miaoli:"giˋ",suno:"ґi",category:"聲母防雷",note:"用烏克蘭文 ґ 避免英文 g 軟化。"},
  {word:"思",sixian:"siiˊ",miaoli:"siiˊ",suno:"sư",category:"陰聲韻",note:"用越南文 ư，避免 sii 舊式拼法誤唱。"},
  {word:"四",sixian:"si",miaoli:"si",suno:"si",category:"陰聲韻",note:"直接保留清晰母音。"},
  {word:"孫",sixian:"sunˊ",miaoli:"sunˊ",suno:"sún",category:"陰聲韻",note:"調號協助固定母音音質。"},
  {word:"溫",sixian:"vunˊ",miaoli:"vunˊ",suno:"บún",category:"鼻音與特殊音",note:"泰文字 บ 提示唇齒相關音。"},
  {word:"吳",sixian:"ngˇ",miaoli:"ngˇ",suno:"응",category:"鼻音與特殊音",note:"韓文成音節鼻音，標示 ng 韻母。"},
  {word:"ㄆ（送氣清音）",sixian:"ph",miaoli:"ph",suno:"bhh / пh",category:"聲母防雷",note:"避免 ph 依英文習慣被讀成 f。"},
  {word:"ㄍ + i / e / y",sixian:"gi / ge",miaoli:"gi / ge",suno:"ґi / ґe",category:"聲母防雷",note:"ґ 保留硬音，避免英文 g 軟化為破擦音。"},
  {word:"ㄘ",sixian:"tsh",miaoli:"tsh",suno:"цh",category:"聲母防雷",note:"避開 tsh 易錯讀法；苗栗腔無捲舌聲母。"},
  {word:"帶調 a / o 韻母",sixian:"a / o",miaoli:"a / o",suno:"mán / bán / són / sáng / múd",category:"陰聲韻",note:"加越南文聲調避免英文撞字。"},
  {word:"ie / ia / ieu 韻母",sixian:"ie / ia / ieu",miaoli:"ie / ia / ieu",suno:"ye / ié · ya / iá · yeu / iéu",category:"陰聲韻",note:"例：ґién、ґyáng / ґiáng、yéu / iéu。"},
  {word:"鼻音韻尾與 y 介音",sixian:"-m / -n / -ng",miaoli:"ion / ien / ian",suno:"ion → yon · ien → yen · ian → yan",category:"陽聲韻",note:"留意 ngien / ngién 的區辨。"},
  {word:"合口韻",sixian:"uen / uan / uang",miaoli:"uen / uan / uang",suno:"uen / uan / uang",category:"陽聲韻",note:"依腔調保留合口介音與鼻音尾。"},
  {word:"入聲韻尾調整",sixian:"ud / od / ug",miaoli:"ud / od / ug",suno:"ud → búd · od → sód · ug → búg",category:"入聲韻",note:"保留 -b、-d、-g 塞音韻尾標記。"},
  {word:"複合入聲韻尾",sixian:"iab / ied / ued / uad / iug / iag / iog",miaoli:"iab / ied / ued / uad / iug / iag / iog",suno:"iab · ied · ued · uad · iug · iag · iog",category:"入聲韻",note:"保留複合韻母與入聲塞音尾。"}
];
const HAKKA_DICTIONARY = entries.map(item => ({
  hanzi: item.word,
  hakkaPinyin: `${item.sixian}${item.miaoli !== item.sixian ? ` / ${item.miaoli}` : ""}`,
  sunoSpelling: item.suno,
  dialect: item.word === "你" ? "四縣／苗栗" : "通用",
  category: item.category === "常見代名詞與虛詞" ? "代名詞與虛詞" : item.category,
  note: item.note
})).concat([
  ["亻厓係", "ngai he", "ngái hé", "四縣", "代名詞與虛詞", "人稱代名詞接繫詞，分音節標示。"],
  ["你", "ngi", "ngí", "四縣", "代名詞與虛詞", "四縣腔 ngi；苗栗腔 n 可用 은。"],
  ["佢", "gi", "ґi", "通用", "聲母防雷", "i 前使用 ґ 保持硬音。"],
  ["係", "he", "hé", "通用", "代名詞與虛詞", "調號避免英語讀音干擾。"],
  ["毋", "m", "음", "通用", "代名詞與虛詞", "韓文成音節鼻音。"],
  ["無", "mo", "mó", "通用", "代名詞與虛詞", "以調號提示母音。"],
  ["有", "iu", "yú", "通用", "代名詞與虛詞", "以 y 提示介音。"],
  ["講", "gong", "góng", "通用", "常用生活與歌謠詞彙", "保留 -ng 韻尾。"],
  ["食", "siid", "sưd", "通用", "常用生活與歌謠詞彙", "保留入聲 -d 尾，母音以 ư 提示。"],
  ["行", "hang", "háng", "通用", "常用生活與歌謠詞彙", "鼻音韻尾加調號。"],
  ["看", "kon", "kón", "通用", "常用生活與歌謠詞彙", "以調號避開英文撞字。"],
  ["聽", "tang", "táng", "通用", "常用生活與歌謠詞彙", "保留 -ng 韻尾。"],
  ["唱", "chong", "chóng", "通用", "常用生活與歌謠詞彙", "鼻音韻尾清楚保留。"],
  ["想", "xiong", "xyóng", "通用", "常用生活與歌謠詞彙", "以 y 標示介音，避免英文 x 誤讀。"],
  ["愛", "oi", "ói", "通用", "常用生活與歌謠詞彙", "調號固定母音。"],
  ["好", "ho", "hó", "通用", "常用生活與歌謠詞彙", "調號協助模型鎖定母音。"],
  ["客家人", "hag ga ngin", "hag gá ngín", "通用", "常用生活與歌謠詞彙", "分開詞素並保留 ng 鼻音。"],
  ["客話", "hag fa", "hag fá", "通用", "常用生活與歌謠詞彙", "hag 保留入聲韻尾。"],
  ["山歌", "san go", "sán gó", "通用", "常用生活與歌謠詞彙", "兩音節分開加調號。"],
  ["阿姆", "a me", "á mé", "通用", "常用生活與歌謠詞彙", "親屬稱謂分音節提示。"],
  ["阿爸", "a ba", "á bá", "通用", "常用生活與歌謠詞彙", "親屬稱謂分音節提示。"],
  ["細妹", "se moi", "sé mói", "通用", "常用生活與歌謠詞彙", "調號協助母音定位。"],
  ["細倈", "se lai", "sé lái", "通用", "常用生活與歌謠詞彙", "調號協助母音定位。"],
  ["夜合花", "ia hab fa", "yá hab fá", "通用", "常用生活與歌謠詞彙", "分音節處理，hab 保留入聲尾。"],
  ["月光", "ngied gong", "ngyed góng", "通用", "常用生活與歌謠詞彙", "月字保留 -d 入聲尾。"],
  ["天穿日", "tien chon ngid", "tyén chón ngid", "通用", "常用生活與歌謠詞彙", "鼻音韻尾以 n 收束。"],
  ["山城", "san sang", "sán sáng", "通用", "常用生活與歌謠詞彙", "以調號避免 sang 英文撞字。"],
  ["吳", "ng", "응", "通用", "鼻音與特殊音", "韓文成音節鼻音標示 ng。"],
  ["溫", "vun", "บún", "通用", "鼻音與特殊音", "泰文字 บ 提示唇齒相關音。"],
  ["記", "gi", "ґi", "通用", "聲母防雷", "接 i 時以 ґ 避免英文 g 軟化。"],
  ["思", "sii", "sư", "通用", "陰聲韻", "以越南文 ư 避免 sii 誤唱。"],
  ["四", "si", "si", "通用", "陰聲韻", "簡潔保留母音。"],
  ["孫", "sun", "sún", "通用", "陰聲韻", "調號區分英文撞字。"],
  ["北", "bed", "bed", "通用", "入聲韻", "保留 -d 入聲尾。"],
  ["半", "ban", "bán", "通用", "陽聲韻", "保留 -n 鼻音韻尾。"],
  ["滿", "man", "mán", "通用", "陽聲韻", "保留 -n 鼻音韻尾。"],
  ["山", "san", "sán", "通用", "陽聲韻", "保留 -n 鼻音韻尾。"],
  ["送", "sung", "súng", "通用", "陽聲韻", "保留 -ng 鼻音韻尾。"],
  ["木", "mug", "múg", "通用", "入聲韻", "保留 -g 入聲尾。"],
  ["骨", "gud", "búd", "通用", "入聲韻", "ud 韻尾依規則轉為 búd。"],
  ["說", "sod", "sód", "通用", "入聲韻", "od 韻尾依規則轉為 sód。"],
  ["見", "gien", "ґién", "通用", "陽聲韻", "gi 硬音與 ien 韻母規則合用。"],
  ["鏡", "giang", "ґyáng", "通用", "陽聲韻", "gi 硬音並以 y 提示介音。"],
  ["又", "ieu", "yéu", "通用", "陰聲韻", "ieu 可轉為 yeu 或 iéu。"],
  ["天", "tien", "tyén", "通用", "陽聲韻", "ien 韻母轉為 yen 系列。"],
  ["年", "ngien", "ngyén", "通用", "陽聲韻", "注意 ngien／ngién 調號差異。"],
  ["遠", "ien", "yen", "通用", "陽聲韻", "ien 轉換時以 y 提示介音。"],
  ["鹹", "iam", "yam", "通用", "陽聲韻", "保留 -m 鼻音韻尾。"],
  ["歡", "fan", "fán", "通用", "陽聲韻", "加調號避免英文撞字。"],
  ["春", "chun", "chún", "通用", "陽聲韻", "保留鼻音韻尾。"],
  ["水", "sui", "sui", "通用", "陰聲韻", "保留 ui 合口韻。"],
  ["火", "fo", "fó", "通用", "陰聲韻", "調號提示母音。"],
  ["田", "tien", "tyén", "通用", "陽聲韻", "鼻音韻尾 -n 清楚收束。"],
  ["路", "lu", "lú", "通用", "陰聲韻", "調號協助穩定母音。"],
  ["心肝", "sim gon", "sim gón", "通用", "常用生活與歌謠詞彙", "分音節保留 -m、-n 韻尾。"],
  ["故鄉", "gu hiong", "gu hyóng", "通用", "常用生活與歌謠詞彙", "保留鼻音尾與介音。"],
  ["日頭", "ngid teu", "ngid téu", "通用", "常用生活與歌謠詞彙", "日字保留入聲 -d。"],
  ["月娘", "ngied ngiong", "ngyed ngyóng", "通用", "常用生活與歌謠詞彙", "保留入聲尾與鼻音韻尾。"],
  ["花開", "fa koi", "fá kói", "通用", "常用生活與歌謠詞彙", "用調號提示開口韻。"],
  ["唱歌", "chong go", "chóng gó", "通用", "常用生活與歌謠詞彙", "兩音節皆保留清楚韻尾。"],
  ["毋好", "m ho", "음 hó", "通用", "代名詞與虛詞", "毋使用成音節鼻音。"],
  ["大家", "tai ga", "tái gá", "通用", "常用生活與歌謠詞彙", "分音節避免連讀混淆。"]
].map(([hanzi, hakkaPinyin, sunoSpelling, dialect, category, note]) => ({hanzi, hakkaPinyin, sunoSpelling, dialect, category, note})));
const categories = ["全部", "代名詞與虛詞", "聲母防雷", "陰聲韻", "陽聲韻", "入聲韻", "鼻音與特殊音", "常用生活與歌謠詞彙"];
const promptRules = `請將客語拼音或客語歌詞轉換為多國語言拼寫，作為 AI 歌唱模型（如 Suno）的演唱文本，避免英文拼讀規則干擾發音，並確保各音節能清楚被唱出。

直接轉為Suno的演唱文本，不用任何解釋

轉換時請依循以下原則與注意事項：

1. 辨識腔調與音節結構：先確認客語腔調（如四縣、苗栗腔）與字詞發音，再挑選對應字符來源。

2. 善用多語系字符來源庫：
- 英文：保留發音相近且不易誤讀的基礎字母。
- 烏克蘭文西里爾子音（如 ґ、ц、ч、ж、п）：防止英文拼讀規則造成音變干擾。
- 越南文帶調母音（如 á、í、é、ó、ú、ư）：鎖定母音音質、區分聲調或最小對立詞，並避開英文撞字。
- 韓文成音節鼻音（如 응、음、은）：直接標示鼻音韻母或成音節鼻音（如「吳」對應 응、「毋」對應 음、苗栗腔「你」對應 은）。
- 泰文字符（如 บ）：視需要標示特定濁音或唇齒相關音（如 บún 溫）。

3. 聲母防雷：
- 送氣清音ㄆ避免寫成 ph 以免被讀成 f，可改用 bhh 或 пh。
- 接 i、e、y 的ㄍ改用烏克蘭文 ґ（如 ґi 記），避免英文 g 軟化為破擦音。
- 避免易錯拼法如 tsh（可改用 цh），並留意苗栗腔無捲舌聲母的特性。

4. 韻母與入聲尾處理：
- 陰聲韻：核心母音如 sư（思）、si（四）、sún（孫）、bed（北）；a、o 加上越南文聲調避免撞字（如 mán、bán、són、sáng、múd）；ie、ia、ieu 視情況轉為 ye/ié、ya/iá、yeu/iéu（如 ґién、ґyáng/ґiáng、yéu/iéu）；u 介音留意 ui、ue、ua。
- 陽聲韻：妥善處理 -m、-n、-ng 韻尾與 y 介音轉換（如 ion→yon、ien→yen、ian→yan）及合口韻（uen、uan、uang）。
- 入聲韻（-b、-d、-g）：保留塞音韻尾標記與特殊調整（如 ud→búd、od→sód、ug→búg，以及 iab、ied、ued、uad、iug、iag、iog 等）。

5. 注意事項與輸出格式：
- 避免使用容易誤唱的舊式拼法（如 sii 改用 sư），並留意 sang、mud 等英文撞字與 ngien／ngién 等區辨。
- 同一音節內保持拼寫邏輯一致，不要混用衝突規則。
- 最終請輸出乾淨、逐行排列的演唱文本，不要在歌詞行內夾雜多餘說明。

搭配客語歌詞使用的範例：
請依照上述規則，將以下四縣客語歌詞轉成適合 AI 演唱的多國語言拼音文本：
[Verse]
亻厓係客家人
世世代代講客話
`;
const ideas = [
  {theme:"夜合花與月光",genre:"Lo-fi 民謠",title:"月光下的夜合香",concept:"在老屋的窗邊，夜合花開得很慢。把記憶裡阿婆哼的山歌，唱給遠方的自己聽。",style:"Hakka indie folk, warm acoustic guitar, gentle female vocals, nostalgic atmosphere, 85 bpm",lyrics:"[Verse]\n夜合花香 月光光\nye-hab-fa hiong ngied-góng\n亻厓在故鄉 夢一床\nngai coi gu-hiong mung id-chong\n\n[Chorus]\n唱一條山歌 分你聽\nchong id tiau san-go bun ngi tang"},
  {theme:"老屋與茶香",genre:"抒情鋼琴",title:"茶煙裡个老屋",concept:"茶壺的白煙繞過紅磚牆，也繞回一家人圍坐的午後。鋼琴像窗外的風，輕輕帶走想念。",style:"Hakka piano ballad, intimate vocals, soft strings, warm nostalgic mood, slow 72 bpm",lyrics:"[Verse]\n茶香浮在窗脣項\nca-hiong pu coi chong-sun hong\n老屋等亻厓轉屋下\nlo-vug den ngai zon vug-ha\n\n[Chorus]\n一杯暖茶 一句話\nid bui non ca id gi va"},
  {theme:"離鄉遊子",genre:"獨立流行 Indie Pop",title:"轉屋下个路",concept:"離家的路很長，手機裡的語音卻只有幾秒。把想說的話寫成一首會陪人回家的歌。",style:"Hakka indie pop, jangly guitars, heartfelt vocals, uplifting chorus, 96 bpm",lyrics:"[Verse]\n火車過了山一重\nfo-cha go-le san id cung\n阿姆个聲 還在耳公\na-me ge sang han coi ngi-gung\n\n[Chorus]\n等亻厓轉屋下 食飯\nden ngai zon vug-ha siid-fan"},
  {theme:"山城煙火氣",genre:"City Pop",title:"街路尾个燈火",concept:"市場收攤後，街口還亮著一盞燈。用復古合成器記下山城夜晚不肯散去的人情味。",style:"Hakka city pop, analog synths, groovy bass, smooth vocals, neon night drive, 102 bpm",lyrics:"[Intro]\n街路尾 燈火明\ngai-lu-mui den-fo min\n\n[Verse]\n夜市收了 還有香\nya-si su-le han-yu hiong\n一句問候 暖心肝\nid gi mun-heu non sim-gon"},
  {theme:"客家山歌新唱",genre:"傳統八音融合現代節拍",title:"山歌毋會老",concept:"八音鑼鼓遇上電子節拍，古老的山歌換了新衣，仍然把山與山之間的人牽在一起。",style:"Hakka folk fusion, traditional bayin percussion, modern electronic beat, call and response, 110 bpm",lyrics:"[Intro]\n嘿唷 山歌唱起來\nhei-yo san-go chong-hi-loi\n\n[Verse]\n山頂有花 山腳有河\nsan-dang yu fa san-gog yu ho\n你一句來 亻厓一句過\nngi id gi loi ngai id gi go"},
  {theme:"奇幻民俗傳說",genre:"迷幻電子",title:"月光个渡船人",concept:"月圓之夜，河面浮起一艘沒有影子的船。船上的歌聲，唱著一段從未被寫下的客庄傳說。",style:"Hakka psychedelic electronica, ethereal vocals, deep synth, folk percussion, mystical cinematic, 88 bpm",lyrics:"[Intro]\n月光照著一條河\nngied-góng zeu-de id tiau ho\n\n[Verse]\n渡船人 無講个秘密\ntu-son-ngin mo gong ge bi-mid\n唱過千年 風吹入夢\nchong-go cien-ngien fung coi ngio"}
];
let activeCategory = "全部";
let ideaIndex = 0;
let toastTimer;

function renderFilters(){const host=document.getElementById("filterList");host.innerHTML="";categories.forEach(category=>{const button=document.createElement("button");button.type="button";button.className=`filter-chip${category===activeCategory?" is-active":""}`;button.textContent=category;button.setAttribute("aria-pressed",String(category===activeCategory));button.addEventListener("click",()=>{activeCategory=category;renderFilters();renderDictionary()});host.append(button)})}
function normalizeSearch(value){return value.toLocaleLowerCase().normalize("NFC").replace(/\s+/g," ").trim()}
function ruleConvert(input){let value=normalizeSearch(input);const rules=[[/gud\b/g,"búd"],[/sod\b/g,"sód"],[/ud\b/g,"búd"],[/od\b/g,"sód"],[/ug\b/g,"búg"],[/ph/g,"bhh"],[/tsh/g,"цh"],[/gi(?=[aeiouy])/g,"ґi"],[/ge/g,"ґe"],[/sii/g,"sư"],[/ion/g,"yon"],[/ien/g,"yen"],[/ian/g,"yan"]];rules.forEach(([pattern,replacement])=>{value=value.replace(pattern,replacement)});return value}
function renderDictionary(){const input=document.getElementById("dictionarySearch").value;const query=normalizeSearch(input);const normalized=HAKKA_DICTIONARY.map(item=>({...item,_search:normalizeSearch([item.hanzi,item.hakkaPinyin,item.sunoSpelling,item.note].join(" "))}));const filtered=normalized.filter(item=>(activeCategory==="全部"||item.category===activeCategory)&&(!query||item._search.includes(query)));const body=document.getElementById("dictionaryBody");const empty=document.getElementById("dictionaryEmpty");const conversionCard=document.getElementById("conversionCard");const romanInput=Boolean(query)&&/^[a-z\sˇˋˊáéíóúư-]+$/i.test(query);body.innerHTML="";filtered.forEach(item=>{const row=document.createElement("tr");[item.hanzi,item.hakkaPinyin,item.dialect,item.sunoSpelling].forEach(value=>{const cell=document.createElement("td");cell.textContent=value;row.append(cell)});const tagCell=document.createElement("td");const tag=document.createElement("span");tag.className="tag";tag.textContent=item.category;tagCell.append(tag);row.append(tagCell);const noteCell=document.createElement("td");noteCell.textContent=item.note;row.append(noteCell);const actionCell=document.createElement("td");const copy=document.createElement("button");copy.type="button";copy.className="row-copy";copy.textContent="複製拼寫";copy.setAttribute("aria-label",`複製${item.hanzi}的 Suno 拼寫`);copy.addEventListener("click",()=>copyText(item.sunoSpelling,`已複製 ${item.hanzi} 的拼寫`));actionCell.append(copy);row.append(actionCell);body.append(row)});document.getElementById("resultCount").textContent=`共找到 ${filtered.length} 筆相符字詞`;document.getElementById("clearDictionarySearch").hidden=!query;conversionCard.hidden=!romanInput;if(romanInput){document.getElementById("conversionSource").textContent=input;document.getElementById("conversionResult").textContent=ruleConvert(input)}const unmatchedHanzi=Boolean(query)&&/[\u3400-\u9fff]/.test(query)&&filtered.length===0;empty.hidden=!unmatchedHanzi;}
function convertLine(line,accent){if(/^\s*\[.*\]\s*$/.test(line)||!line.trim())return line;const words=HAKKA_DICTIONARY.filter(item=>/[\u3400-\u9fff]/.test(item.hanzi)).sort((a,b)=>b.hanzi.length-a.hanzi.length);let result="";for(let index=0;index<line.length;){const match=words.find(item=>line.startsWith(item.hanzi,index));if(match){result+=match.sunoSpelling;index+=match.hanzi.length}else{result+=line[index];index++}}return result}
function updateConversion(){const source=document.getElementById("sourceLyrics").value;const accent=document.getElementById("accentSelect").value;const output=source.split("\n").map(line=>convertLine(line,accent)).join("\n");document.getElementById("convertedLyrics").textContent=output||"轉換後的歌詞會顯示在這裡…";document.getElementById("sourceCount").textContent=`${[...source].length} 字`;document.getElementById("outputCount").textContent=`${source?source.split("\n").length:0} 行`}
function showToast(message){const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("is-visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("is-visible"),2400)}
async function copyText(text,message){if(!text){showToast("目前沒有可複製的內容");return}try{await navigator.clipboard.writeText(text)}catch(error){const field=document.createElement("textarea");field.value=text;field.style.position="fixed";field.style.opacity="0";document.body.append(field);field.select();document.execCommand("copy");field.remove()}showToast(message)}
function renderIdea(index){const idea=ideas[(index+ideas.length)%ideas.length];document.getElementById("ideaTitle").textContent=idea.title;document.getElementById("ideaConcept").textContent=idea.concept;document.getElementById("stylePrompt").textContent=idea.style;document.getElementById("ideaLyrics").textContent=idea.lyrics;document.getElementById("ideaNumber").textContent=`NO. ${String((index%ideas.length)+1).padStart(3,"0")}`;document.getElementById("ideaTheme").value=idea.theme;document.getElementById("ideaGenre").value=idea.genre}
function renderTemplates(){const grid=document.getElementById("templateGrid");ideas.slice(0,4).forEach((idea,index)=>{const card=document.createElement("article");card.className="template-card";card.tabIndex=0;card.setAttribute("role","button");card.setAttribute("aria-label",`套用靈感：${idea.title}`);card.innerHTML=`<div class="template-card__meta"><span>SEED 0${index+1}</span><span>↗</span></div><h4></h4><p></p><span class="template-card__genre"></span>`;card.querySelector("h4").textContent=idea.title;card.querySelector("p").textContent=idea.concept;card.querySelector(".template-card__genre").textContent=idea.genre;const apply=()=>{ideaIndex=index;renderIdea(index);document.getElementById("ideaAccent").value=idea.accent||"四縣腔";document.getElementById("inspiration").scrollIntoView({behavior:"smooth"});showToast("已套用創作靈感")};card.addEventListener("click",apply);card.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();apply()}});grid.append(card)})}
function init(){renderFilters();renderDictionary();renderIdea(0);renderTemplates();document.getElementById("rulesText").textContent=promptRules;document.getElementById("dictionarySearch").addEventListener("input",renderDictionary);document.getElementById("sourceLyrics").addEventListener("input",updateConversion);document.getElementById("accentSelect").addEventListener("change",updateConversion);document.getElementById("loadExample").addEventListener("click",()=>{document.getElementById("sourceLyrics").value="[Verse]\n亻厓係客家人\n世世代代講客話";updateConversion();showToast("已載入歌詞範例")});document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(item=>{const selected=item===tab;item.classList.toggle("is-active",selected);item.setAttribute("aria-selected",String(selected))});const isRules=tab.dataset.tab==="rules";document.getElementById("convertPanel").hidden=isRules;document.getElementById("rulesPanel").hidden=!isRules}));document.getElementById("copyLyrics").addEventListener("click",()=>copyText(getPlainSunoText(),"已複製 Suno 演唱文本"));document.getElementById("copyPrompt").addEventListener("click",()=>{const source=document.getElementById("sourceLyrics").value;copyText(`${promptRules}\n\n${source}`,"已複製完整 AI 轉換指令")});document.getElementById("copyRules").addEventListener("click",()=>copyText(promptRules,"已複製轉換規則"));document.getElementById("ideaForm").addEventListener("submit",event=>{event.preventDefault();const theme=document.getElementById("ideaTheme").value;const genre=document.getElementById("ideaGenre").value;let choices=ideas.map((idea,index)=>({idea,index})).filter(item=>item.idea.theme===theme&&item.idea.genre===genre);if(!choices.length)choices=ideas.map((idea,index)=>({idea,index})).filter(item=>item.idea.genre===genre);if(!choices.length)choices=ideas.map((idea,index)=>({idea,index})).filter(item=>item.idea.theme===theme);const choice=choices[Math.floor(Math.random()*choices.length)];ideaIndex=choice.index;renderIdea(ideaIndex);showToast("新的創作靈感已展開")});document.getElementById("copyStyle").addEventListener("click",()=>copyText(document.getElementById("stylePrompt").textContent,"已複製 Suno Style Prompt"));document.getElementById("copyIdeaLyrics").addEventListener("click",()=>copyText(document.getElementById("ideaLyrics").textContent,"已複製示範歌詞"));document.addEventListener("keydown",event=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();document.getElementById("dictionarySearch").focus()}})}

const CURRENT_DRAFT_KEY="hakka_suno_current_draft";
const SAVED_SONGS_KEY="hakka_suno_saved_songs";
let currentOutputMode="pure";
function getPlainSunoText(){const source=document.getElementById("sourceLyrics").value;return source.split("\n").map(line=>convertLine(line,document.getElementById("accentSelect").value)).join("\n")}
function escapeHtml(value){return value.replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[char]))}
function getBilingualLyrics(){const source=document.getElementById("sourceLyrics").value;const translated=source.split("\n").map(line=>convertLine(line,document.getElementById("accentSelect").value));const rows=[];source.split("\n").forEach((line,index)=>{if(/^\s*\[.*\]\s*$/.test(line)){rows.push(line)}else if(line){rows.push(line,`  ${translated[index]}`)}else{rows.push("")}});return rows.join("\n")}
function renderOutputMode(){const output=document.getElementById("convertedLyrics");const source=document.getElementById("sourceLyrics").value;const translated=getPlainSunoText();const buttons=document.querySelectorAll("[data-output-mode]");buttons.forEach(button=>{const active=button.dataset.outputMode===currentOutputMode;button.classList.toggle("is-active",active);button.setAttribute("aria-pressed",String(active))});if(!source){output.textContent="轉換後的歌詞會顯示在這裡…";return}if(currentOutputMode==="pure"){output.textContent=translated;document.getElementById("outputHint").textContent="純 Suno 演唱文本・可貼入 Lyrics";return}const sourceLines=source.split("\n");const translatedLines=translated.split("\n");output.innerHTML=sourceLines.map((line,index)=>{if(/^\s*\[.*\]\s*$/.test(line))return `<span class="lyric-section">${escapeHtml(line)}</span>`;if(!line)return "<span class=\"lyric-gap\">&nbsp;</span>";return `<span class="lyric-original">${escapeHtml(line)}</span><span class="lyric-translation">${escapeHtml(translatedLines[index]||"")}</span>`}).join("");document.getElementById("outputHint").textContent="雙行字幕對照・結構標籤只顯示一次"}
function getCurrentWork(){return{title:document.getElementById("draftTitle").value.trim()||"未命名客語創作",dialect:document.getElementById("accentSelect").selectedOptions[0].textContent,accent:document.getElementById("accentSelect").value,stylePrompt:document.getElementById("workbenchStylePrompt").value.trim()||document.getElementById("stylePrompt").textContent.trim(),styleNote:document.getElementById("draftStyleNote").value.trim(),sourceLyrics:document.getElementById("sourceLyrics").value,sunoLyrics:getPlainSunoText()}}
function saveAutoDraft(){try{const draft={title:document.getElementById("draftTitle").value,accent:document.getElementById("accentSelect").value,stylePrompt:document.getElementById("workbenchStylePrompt").value,styleNote:document.getElementById("draftStyleNote").value,sourceLyrics:document.getElementById("sourceLyrics").value,updatedAt:new Date().toISOString()};localStorage.setItem(CURRENT_DRAFT_KEY,JSON.stringify(draft));document.getElementById("draftStatus").textContent=`已自動暫存・${new Date().toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit"})}`}catch(error){document.getElementById("draftStatus").textContent="暫存失敗，請確認瀏覽器儲存空間"}}
function restoreAutoDraft(){try{const saved=localStorage.getItem(CURRENT_DRAFT_KEY);if(!saved)return;const draft=JSON.parse(saved);document.getElementById("draftTitle").value=draft.title||"";document.getElementById("accentSelect").value=draft.accent||"sixian";document.getElementById("workbenchStylePrompt").value=draft.stylePrompt||"";document.getElementById("draftStyleNote").value=draft.styleNote||"";document.getElementById("sourceLyrics").value=draft.sourceLyrics||"";updateConversion();renderOutputMode();document.getElementById("draftStatus").textContent="已還原上次編輯內容"}catch(error){document.getElementById("draftStatus").textContent="無法讀取先前的暫存內容"}}
function readSavedSongs(){try{const songs=JSON.parse(localStorage.getItem(SAVED_SONGS_KEY)||"[]");return Array.isArray(songs)?songs:[]}catch(error){return[]}}
function persistSavedSongs(songs){try{localStorage.setItem(SAVED_SONGS_KEY,JSON.stringify(songs));return true}catch(error){showToast("儲存失敗，請確認瀏覽器儲存空間");return false}}
function renderSavedSongs(){const songs=readSavedSongs();const grid=document.getElementById("draftGrid");grid.innerHTML="";document.getElementById("draftCount").textContent=`${songs.length} 件作品`;document.getElementById("draftEmpty").hidden=songs.length>0;songs.forEach(song=>{const card=document.createElement("article");card.className="saved-song-card";const heading=document.createElement("div");heading.className="saved-song-card__heading";const title=document.createElement("h4");title.textContent=song.title||"未命名客語創作";const badge=document.createElement("span");badge.className="tag";badge.textContent=song.dialect||"四縣腔";heading.append(title,badge);const date=document.createElement("p");date.className="saved-song-card__date";date.textContent=new Date(song.createdAt).toLocaleDateString("zh-TW");const style=document.createElement("p");style.className="saved-song-card__style";style.textContent=song.stylePrompt||"尚未填寫 Style Prompt";const preview=document.createElement("pre");preview.className="saved-song-card__preview";preview.textContent=(song.sourceLyrics||"").split("\n").slice(0,2).join("\n")||"尚未輸入歌詞";const actions=document.createElement("div");actions.className="saved-song-card__actions";const load=document.createElement("button");load.type="button";load.className="button button--secondary";load.textContent="載入編輯";load.addEventListener("click",()=>loadSavedSong(song.id));const copy=document.createElement("button");copy.type="button";copy.className="button button--secondary";copy.textContent="複製演唱文本";copy.addEventListener("click",()=>copyText(`${song.sunoLyrics||""}\n\nStyle Prompt: ${song.stylePrompt||""}`,"已複製演唱文本與 Style Prompt"));const remove=document.createElement("button");remove.type="button";remove.className="button button--delete";remove.textContent="刪除";remove.addEventListener("click",()=>{if(!confirm(`確定刪除「${song.title}」嗎？`))return;const remaining=readSavedSongs().filter(item=>item.id!==song.id);if(persistSavedSongs(remaining)){renderSavedSongs();showToast("草稿已刪除")}});actions.append(load,copy,remove);card.append(heading,date,style,preview,actions);grid.append(card)})}
function loadSavedSong(id){const song=readSavedSongs().find(item=>item.id===id);if(!song)return;document.getElementById("draftTitle").value=song.title||"";document.getElementById("accentSelect").value=song.accent||"sixian";document.getElementById("workbenchStylePrompt").value=song.stylePrompt||"";document.getElementById("draftStyleNote").value=song.styleNote||"";document.getElementById("sourceLyrics").value=song.sourceLyrics||"";updateConversion();renderOutputMode();saveAutoDraft();document.getElementById("workbench").scrollIntoView({behavior:"smooth"});showToast("已載入草稿，可繼續編輯")}
function saveSongToLibrary(){const work=getCurrentWork();const song={id:window.crypto&&crypto.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`,title:work.title,dialect:work.dialect,accent:work.accent,createdAt:new Date().toISOString(),stylePrompt:work.stylePrompt,styleNote:work.styleNote,sourceLyrics:work.sourceLyrics,sunoLyrics:work.sunoLyrics};const songs=readSavedSongs();songs.unshift(song);if(persistSavedSongs(songs)){renderSavedSongs();showToast("作品已儲存至草稿匣")}}
function downloadWorkText(){const work=getCurrentWork();const content=[`歌名：${work.title}`,`腔調：${work.dialect}`,`Suno Style Prompt：${work.stylePrompt}`,`Style Prompt 備註：${work.styleNote||"無"}`,"","純 Suno 演唱文本","--------------------",work.sunoLyrics,"","雙語對照歌詞","--------------------",getBilingualLyrics()].join("\n");const blob=new Blob(["\uFEFF",content],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob);const anchor=document.createElement("a");anchor.href=url;anchor.download=`${(work.title||"未命名客語創作").replace(/[\\/:*?"<>|]/g,"_")}.txt`;document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);showToast("已下載歌詞文字檔")}
document.addEventListener("DOMContentLoaded",init);
document.addEventListener("DOMContentLoaded",()=>{
  document.getElementById("clearDictionarySearch").addEventListener("click",()=>{document.getElementById("dictionarySearch").value="";renderDictionary();document.getElementById("dictionarySearch").focus()});
  document.getElementById("copyConversion").addEventListener("click",()=>copyText(document.getElementById("conversionResult").textContent,"已複製 Suno 拼寫"));
  restoreAutoDraft();
  renderSavedSongs();
  renderOutputMode();
  document.getElementById("sourceLyrics").addEventListener("input",()=>{renderOutputMode();saveAutoDraft()});
  document.getElementById("accentSelect").addEventListener("change",()=>{renderOutputMode();saveAutoDraft()});
  ["draftTitle","workbenchStylePrompt","draftStyleNote"].forEach(id=>document.getElementById(id).addEventListener("input",saveAutoDraft));
  document.getElementById("loadExample").addEventListener("click",()=>{renderOutputMode();saveAutoDraft()});
  document.querySelectorAll("[data-output-mode]").forEach(button=>button.addEventListener("click",()=>{currentOutputMode=button.dataset.outputMode;renderOutputMode()}));
  document.getElementById("copyBilingual").addEventListener("click",()=>copyText(getBilingualLyrics(),"已複製雙語對照歌詞，可直接貼入 Notion 或字幕檔"));
  document.getElementById("downloadLyrics").addEventListener("click",downloadWorkText);
  document.getElementById("saveDraft").addEventListener("click",saveSongToLibrary);
});
