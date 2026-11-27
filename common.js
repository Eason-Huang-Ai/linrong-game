
/* Automatic Viewport & Device Layout Detection */
function updateDeviceLayout() {
  const w = window.innerWidth || document.documentElement.clientWidth;
  const h = window.innerHeight || document.documentElement.clientHeight;
  const root = document.documentElement;
  root.dataset.device = w <= 600 ? "mobile" : (w <= 1024 ? "tablet" : "desktop");
  root.dataset.orientation = w >= h ? "landscape" : "portrait";
}
updateDeviceLayout();
window.addEventListener("resize", updateDeviceLayout);
window.addEventListener("orientationchange", () => setTimeout(updateDeviceLayout, 120));


const PHRASE_ZHUYIN = {
  "倒下": ["ㄉㄠˇ","ㄒㄧㄚˋ"], "行徑": ["ㄒㄧㄥˊ","ㄐㄧㄥˋ"], "落葉": ["ㄌㄨㄛˋ","ㄧㄝˋ"],
  "壅塞": ["ㄩㄥ","ㄙㄜˋ"], "阻塞": ["ㄗㄨˇ","ㄙㄜˋ"], "處所": ["ㄔㄨˋ","ㄙㄨㄛˇ"],
  "重新": ["ㄔㄨㄥˊ","ㄒㄧㄣ"], "重複": ["ㄔㄨㄥˊ","ㄈㄨˋ"], "重要": ["ㄓㄨㄥˋ","ㄧㄠˋ"],
  "重量": ["ㄓㄨㄥˋ","ㄌㄧㄤˋ"], "重大": ["ㄓㄨㄥˋ","ㄉㄚˋ"], "超重": ["ㄔㄠ","ㄓㄨㄥˋ"],
  "背對": ["ㄅㄟˋ","ㄉㄨㄟˋ"], "背包": ["ㄅㄟ","ㄅㄠ"], "跟著": ["ㄍㄣ","ㄓㄜ˙"],
  "拿著": ["ㄋㄚˊ","ㄓㄜ˙"], "沿著": ["ㄧㄢˊ","ㄓㄜ˙"], "順著": ["ㄕㄨㄣˋ","ㄓㄜ˙"],
  "覺得": ["ㄐㄩㄝˊ","ㄉㄜ˙"], "記得": ["ㄐㄧˋ","ㄉㄜ˙"], "獲得": ["ㄏㄨㄛˋ","ㄉㄜˊ"],
  "應該": ["ㄧㄥ","ㄍㄞ"], "應對": ["ㄧㄥˋ","ㄉㄨㄟˋ"], "切斷": ["ㄑㄧㄝ","ㄉㄨㄢˋ"],
  "疏散": ["ㄕㄨ","ㄙㄢˋ"], "當作": ["ㄉㄤˋ","ㄗㄨㄛˋ"], "作為": ["ㄗㄨㄛˋ","ㄨㄟˊ"],
  "因為": ["ㄧㄣ","ㄨㄟˋ"], "為什麼": ["ㄨㄟˋ","ㄕㄣˊ","ㄇㄜ˙"], "朝火": ["ㄔㄠˊ","ㄏㄨㄛˇ"],
  "什麼": ["ㄕㄣˊ","ㄇㄜ˙"], "怎麼": ["ㄗㄣˇ","ㄇㄜ˙"], "準備": ["ㄓㄨㄣˇ","ㄅㄟˋ"],
  "瞄準": ["ㄇㄧㄠˊ","ㄓㄨㄣˇ"], "安全": ["ㄢ","ㄑㄩㄢˊ"], "乾粉": ["ㄍㄢ","ㄈㄣˇ"],
  "乾糧": ["ㄍㄢ","ㄌㄧㄤˊ"], "餅乾": ["ㄅㄧㄥˇ","ㄍㄢ"], "打瞌睡": ["ㄉㄚˇ","ㄎㄜ","ㄕㄨㄟˋ"],
  "抽搐": ["ㄔㄡ","ㄔㄨˋ"], "抽屜": ["ㄔㄡ","ㄊㄧˋ"], "計算": ["ㄐㄧˋ","ㄙㄨㄢˋ"],
  "傳來": ["ㄔㄨㄢˊ","ㄌㄞˊ"], "傳送": ["ㄔㄨㄢˊ","ㄙㄨㄥˋ"], "傳統": ["ㄔㄨㄢˊ","ㄊㄨㄥˇ"],
  "轉告": ["ㄓㄨㄢˇ","ㄍㄠˋ"], "發現": ["ㄈㄚ","ㄒㄧㄢˋ"], "發生": ["ㄈㄚ","ㄕㄥ"],
  "學校": ["ㄒㄩㄝˊ","ㄒㄧㄠˋ"], "校園": ["ㄒㄧㄠˋ","ㄩㄢˊ"], "看漫畫": ["ㄎㄢˋ","ㄇㄢˋ","ㄏㄨㄚˋ"],
  "看看": ["ㄎㄢˋ","ㄎㄢˋ"], "查看": ["ㄔㄚˊ","ㄎㄢˋ"], "集結": ["ㄐㄧˊ","ㄐㄧㄝˊ"],
  "到處": ["ㄉㄠˋ","ㄔㄨˋ"], "高處": ["ㄍㄠ","ㄔㄨˋ"], "還放": ["ㄏㄞˊ","ㄈㄤˋ"],
  "還有": ["ㄏㄞˊ","ㄧㄡˇ"], "還是": ["ㄏㄞˊ","ㄕˋ"], "沒有": ["ㄇㄟˊ","ㄧㄡˇ"],
  "都": ["ㄉㄡ"], "都會": ["ㄉㄡ","ㄏㄨㄟˋ"], "都是": ["ㄉㄡ","ㄕˋ"], "都叫": ["ㄉㄡ","ㄐㄧㄠˋ"],
  "全部都": ["ㄑㄩㄢˊ","ㄅㄨˋ","ㄉㄡ"]
};

const CHAR_ZHUYIN = {
  "一":"ㄧ","二":"ㄦˋ","三":"ㄙㄢ","四":"ㄙˋ","五":"ㄨˇ","六":"ㄌㄧㄡˋ","七":"ㄑㄧ","八":"ㄅㄚ","九":"ㄐㄧㄡˇ","十":"ㄕˊ","百":"ㄅㄞˇ","千":"ㄑㄧㄢ","萬":"ㄨㄢˋ",
  "林":"ㄌㄧㄣˊ","榮":"ㄖㄨㄥˊ","國":"ㄍㄨㄛˊ","小":"ㄒㄧㄠˇ","防":"ㄈㄤˊ","災":"ㄗㄞ","定":"ㄉㄧㄥˋ","向":"ㄒㄧㄤˋ","越":"ㄩㄝˋ","野":"ㄧㄝˇ","闖":"ㄔㄨㄤˇ","關":"ㄍㄨㄢ","遊":"ㄧㄡˊ","戲":"ㄒㄧˋ",
  "起":"ㄑㄧˇ","點":"ㄉㄧㄢˇ","第":"ㄉㄧˋ","教":"ㄐㄧㄠˋ","學":"ㄒㄩㄝˊ","目":"ㄇㄨˋ","標":"ㄅㄧㄠ","生":"ㄕㄥ","能":"ㄋㄥˊ","認":"ㄖㄣˋ","識":"ㄕˋ","校":"ㄒㄧㄠˋ","園":"ㄩㄢˊ","與":"ㄩˇ","社":"ㄕㄜˋ","區":"ㄑㄩ","在":"ㄗㄞˋ","地":"ㄉㄧˋ","場":"ㄔㄤˇ","所":"ㄙㄨㄛˇ","並":"ㄅㄧㄥˋ","知":"ㄓ","道":"ㄉㄠˋ","其":"ㄑㄧˊ","的":"ㄉㄜ˙","聯":"ㄌㄧㄢˊ","性":"ㄒㄧㄥˋ",
  "利":"ㄌㄧˋ","用":"ㄩㄥˋ","指":"ㄓˇ","北":"ㄅㄟˇ","針":"ㄓㄣ","南":"ㄋㄢˊ","找":"ㄓㄠˇ","到":"ㄉㄠˋ","借":"ㄐㄧㄝˋ","由":"ㄧㄡˊ","組":"ㄗㄨˇ","合":"ㄏㄜˊ","作":"ㄗㄨㄛˋ","完":"ㄨㄢˊ","成":"ㄔㄥˊ","任":"ㄖㄣˋ","務":"ㄨˋ","線":"ㄒㄧㄢˋ","索":"ㄙㄨㄛˇ","面":"ㄇㄧㄢˋ","對":"ㄉㄨㄟˋ","司":"ㄙ","令":"ㄌㄧㄥˋ","台":"ㄊㄞˊ","背":"ㄅㄟˋ","師":"ㄕ","辦":"ㄅㄢˋ","公":"ㄍㄨㄥ","室":"ㄕˋ","往":"ㄨㄤˇ","西":"ㄒㄧ","方":"ㄈㄤ","移":"ㄧˊ","動":"ㄉㄨㄥˋ","約":"ㄩㄝ","尺":"ㄔˇ",
  "網":"ㄨㄤˇ","球":"ㄑㄧㄡˊ","運":"ㄩㄣˋ","後":"ㄏㄡˋ","請":"ㄑㄧㄥˇ","個":"ㄍㄜ˙","字":"ㄗˋ","輸":"ㄕㄨ","入":"ㄖㄨˋ","你":"ㄋㄧˇ","名":"ㄇㄧㄥˊ","稱":"ㄔㄥ","震":"ㄓㄣˋ","搖":"ㄧㄠˊ","晃":"ㄏㄨㄤˋ","停":"ㄊㄧㄥˊ","止":"ㄓˇ","華":"ㄏㄨㄚˊ","跟":"ㄍㄣ","著":"ㄓㄜ˙","班":"ㄅㄢ","級":"ㄐㄧˊ","疏":"ㄕㄨ","散":"ㄙㄢˋ","集":"ㄐㄧˊ","結":"ㄐㄧㄝˊ","操":"ㄘㄠ","及":"ㄐㄧˊ","此":"ㄘˇ","時":"ㄕˊ","他":"ㄊㄚ","突":"ㄊㄨˊ","然":"ㄖㄢˊ","想":"ㄒㄧㄤˇ","心":"ㄒㄧㄣ","愛":"ㄞˋ","手":"ㄕㄡˇ","錶":"ㄅㄧㄠˇ","還":"ㄏㄞˊ","放":"ㄈㄤˋ","抽":"ㄔㄡ","屜":"ㄊㄧˋ","裡":"ㄌㄧˇ","應":"ㄧㄥ","該":"ㄍㄞ","怎":"ㄗㄣˇ","麼":"ㄇㄜ˙","做":"ㄗㄨㄛˋ","才":"ㄘㄞˊ","正":"ㄓㄥˋ","確":"ㄑㄩㄝˋ",
  "趁":"ㄔㄣˋ","老":"ㄌㄠˇ","沒":"ㄇㄟˊ","開":"ㄎㄞ","始":"ㄕˇ","趕":"ㄍㄢˇ","快":"ㄎㄨㄞˋ","跑":"ㄆㄠˇ","回":"ㄏㄨㄟˊ","拿":"ㄋㄚˊ","再":"ㄗㄞˋ","來":"ㄌㄞˊ","旁":"ㄆㄤˊ","邊":"ㄅㄧㄢ","同":"ㄊㄨㄥˊ","幫":"ㄅㄤ","忙":"ㄇㄤˊ","佔":"ㄓㄢˋ","位":"ㄨㄟˋ","子":"ㄗ˙","自":"ㄗˋ","己":"ㄐㄧˇ","偷":"ㄊㄡ","溜":"ㄌㄧㄡ","取":"ㄑㄩˇ","先":"ㄒㄧㄢ","蹲":"ㄉㄨㄣ","下":"ㄒㄧㄚˋ","安":"ㄢ","靜":"ㄐㄧㄥˋ","等":"ㄉㄥˇ","待":"ㄉㄞˋ","絕":"ㄐㄩㄝˊ","不":"ㄅㄨˋ","可":"ㄎㄜˇ","私":"ㄙ","站":"ㄓㄢˋ","緣":"ㄩㄢˊ","大":"ㄉㄚˋ","聲":"ㄕㄥ","喊":"ㄏㄢˇ","叫":"ㄐㄧㄠˋ","解":"ㄐㄧㄝˇ","析":"ㄒㄧ","常":"ㄔㄤˊ","伴":"ㄅㄢˋ","隨":"ㄙㄨㄟˊ","餘":"ㄩˊ","建":"ㄐㄧㄢˋ","築":"ㄓㄨˊ","仍":"ㄖㄥˊ","有":"ㄧㄡˇ","掉":"ㄉㄧㄠˋ","落":"ㄌㄨㄛˋ","物":"ㄨˋ","風":"ㄈㄥ","險":"ㄒㄧㄢˇ","抵":"ㄉㄧˇ","達":"ㄉㄚˊ","空":"ㄎㄨㄥ","曠":"ㄎㄨㄤˋ","必":"ㄅㄧˋ","保":"ㄅㄠˇ","持":"ㄔˊ","全":"ㄑㄩㄢˊ","員":"ㄩㄢˊ",
  "獲":"ㄏㄨㄛˋ","得":"ㄉㄜˊ","新":"ㄒㄧㄣ","東":"ㄉㄨㄥ","電":"ㄉㄧㄢˋ","擊":"ㄐㄧˊ","器":"ㄑㄧˋ","打":"ㄉㄚˇ","卡":"ㄎㄚˇ","川":"ㄔㄨㄢ","堂":"ㄊㄤˊ","如":"ㄖㄨˊ","果":"ㄍㄨㄛˇ","走":"ㄗㄡˇ","廊":"ㄌㄤˊ","或":"ㄏㄨㄛˋ","外":"ㄨㄞˋ","看":"ㄎㄢˋ","人":"ㄖㄣˊ","躺":"ㄊㄤˇ","發":"ㄈㄚ","現":"ㄒㄧㄢˋ","出":"ㄔㄨ","哪":"ㄋㄚˇ","幾":"ㄐㄧˇ","種":"ㄓㄨㄥˇ","狀":"ㄓㄨㄤˋ","態":"ㄊㄞˋ","代":"ㄉㄞˋ","危":"ㄨㄟˊ","須":"ㄒㄩ","立":"ㄌㄧˋ","刻":"ㄎㄜˋ","去":"ㄑㄩˋ","求":"ㄑㄧㄡˊ","救":"ㄐㄧㄡˋ","只":"ㄓˇ","是":"ㄕˋ","趴":"ㄆㄚ","瞌":"ㄎㄜ","睡":"ㄕㄨㄟˋ","聽":"ㄊㄧㄥ","課":"ㄎㄜˋ","鐘":"ㄓㄨㄥ","就":"ㄐㄧㄡˋ","會":"ㄏㄨㄟˋ","身":"ㄕㄣ","倒":"ㄉㄠˇ","醒":"ㄒㄧㄥˇ","呼":"ㄏㄨ","吸":"ㄒㄧ","體":"ㄊㄧˇ","搐":"ㄔㄨˋ","量":"ㄌㄧㄤˋ","流":"ㄌㄧㄡˊ","血":"ㄒㄧㄝˇ","水":"ㄕㄨㄟˇ","壺":"ㄏㄨˊ","休":"ㄒㄧㄡ","息":"ㄒㄧˊ","很":"ㄏㄣˇ","喝":"ㄏㄜ","坐":"ㄗㄨㄛˋ","翻":"ㄈㄢ","漫":"ㄇㄢˋ","畫":"ㄏㄨㄚˋ","書":"ㄕㄨ","覺":"ㄐㄩㄝˊ","無":"ㄨˊ","聊":"ㄌㄧㄠˊ",
  "當":"ㄉㄤ","意":"ㄧˋ","異":"ㄧˋ","急":"ㄐㄧˊ","症":"ㄓㄥˋ","嚴":"ㄧㄢˊ","重":"ㄓㄨㄥˋ","護":"ㄏㄨˋ","理":"ㄌㄧˇ","要":"ㄧㄠˋ","協":"ㄒㄧㄝˊ","助":"ㄓㄨˋ","最":"ㄗㄨㄟˋ","官":"ㄍㄨㄢ","工":"ㄍㄨㄥ","了":"ㄌㄜ˙","臟":"ㄗㄤˋ","座":"ㄗㄨㄛˋ","竹":"ㄓㄨˊ","編":"ㄅㄧㄢ","前":"ㄑㄧㄢˊ","這":"ㄓㄜˋ",
  "太":"ㄊㄞˋ","魯":"ㄌㄨˇ","閣":"ㄍㄜˊ","族":"ㄗㄨˊ","家":"ㄐㄧㄚ","屋":"ㄨ","棟":"ㄉㄨㄥˋ","原":"ㄩㄢˊ","住":"ㄓㄨˋ","民":"ㄇㄧㄣˊ","傳":"ㄔㄨㄢˊ","統":"ㄊㄨㄥˇ","以":"ㄧˇ","項":"ㄒㄧㄤˋ","避":"ㄅㄧˋ","難":"ㄋㄢˋ","則":"ㄗㄜˊ","排":"ㄆㄞˊ","序":"ㄒㄩˋ","題":"ㄊㄧˊ","掩":"ㄧㄢˇ","穩":"ㄨㄣˇ","強":"ㄑㄧㄤˊ","烈":"ㄌㄧㄝˋ","且":"ㄑㄧㄝˇ","高":"ㄍㄠ","品":"ㄆㄧㄣˇ","燈":"ㄉㄥ","具":"ㄐㄩˋ","容":"ㄖㄨㄥˊ","易":"ㄧˋ","奔":"ㄅㄣ","反":"ㄈㄢˇ","而":"ㄦˊ","跌":"ㄉㄧㄝˊ","被":"ㄅㄟˋ","砸":"ㄗㄚˊ","傷":"ㄕㄤ","因":"ㄧㄣ","頭":"ㄊㄡˊ","頸":"ㄐㄧㄥˇ","部":"ㄅㄨˋ","離":"ㄌㄧˊ","宗":"ㄗㄨㄥ","信":"ㄒㄧㄣˋ","仰":"ㄧㄤˇ","注":"ㄓㄨˋ","行":"ㄒㄧㄥˊ","徑":"ㄐㄧㄥˋ",
  "碧":"ㄅㄧˋ","雲":"ㄩㄣˊ","寺":"ㄙˋ","間":"ㄐㄧㄢ","適":"ㄕˋ","臨":"ㄌㄧㄣˊ","揮":"ㄏㄨㄟ","中":"ㄓㄨㄥ","洗":"ㄒㄧˇ","釋":"ㄕˋ","迦":"ㄐㄧㄚ","摩":"ㄇㄛˊ","尼":"ㄋㄧˊ","佛":"ㄈㄛˊ","香":"ㄒㄧㄤ","爐":"ㄌㄨˊ","花":"ㄏㄨㄚ","蓮":"ㄌㄧㄢˊ","山":"ㄕㄢ","遇":"ㄩˋ","豪":"ㄏㄠˊ","雨":"ㄩˇ","谷":"ㄍㄨˇ","轟":"ㄏㄨㄥ","隆":"ㄌㄨㄥˊ","溪":"ㄒㄧ","變":"ㄅㄧㄢˋ","濁":"ㄓㄨㄛˊ","驟":"ㄗㄡˋ","減":"ㄐㄧㄢˇ","甚":"ㄕㄣˋ","至":"ㄓˋ","聞":"ㄨㄣˊ","濃":"ㄋㄨㄥˊ","厚":"ㄏㄡˋ","泥":"ㄋㄧˊ","土":"ㄊㄨˇ","腥":"ㄒㄧㄥ","味":"ㄨㄟˋ","石":"ㄕˊ","順":"ㄕㄨㄣˋ","河":"ㄏㄜˊ","游":"ㄧㄡˊ","兩":"ㄌㄧㄤˇ","側":"ㄘㄜˋ","處":"ㄔㄨˋ","撤":"ㄔㄜˋ","遠":"ㄩㄢˇ","坡":"ㄆㄛ","留":"ㄌㄧㄡˊ","觀":"ㄍㄨㄢ","察":"ㄔㄚˊ","化":"ㄏㄨㄚˋ","過":"ㄍㄨㄛˋ","躲":"ㄉㄨㄛˇ","底":"ㄉㄧˇ","兆":"ㄓㄠˋ","沿":"ㄧㄢˊ","溝":"ㄍㄡ","衝":"ㄔㄨㄥ","門":"ㄇㄣˊ","從":"ㄘㄨㄥˊ","路":"ㄌㄨˋ","示":"ㄕˋ","上":"ㄕㄤˋ",
  "圳":"ㄗㄨㄣˋ","設":"ㄕㄜˋ","置":"ㄓˋ","主":"ㄓㄨˇ","途":"ㄊㄨˊ","測":"ㄘㄜˋ","溫":"ㄨㄣ","度":"ㄉㄨˋ","寬":"ㄎㄨㄢ","計":"ㄐㄧˋ","算":"ㄙㄨㄢˋ","多":"ㄉㄨㄛ","少":"ㄕㄠˇ","魚":"ㄩˊ","話":"ㄏㄨㄚˋ","壅":"ㄩㄥ","塞":"ㄙㄜˋ","通":"ㄊㄨㄥ","報":"ㄅㄠˋ","平":"ㄆㄧㄥˊ","查":"ㄔㄚˊ","詢":"ㄒㄩㄣˊ","親":"ㄑㄧㄣ","友":"ㄧㄡˇ","況":"ㄎㄨㄤˋ","列":"ㄌㄧㄝˋ","複":"ㄈㄨˋ","選":"ㄒㄩㄢˇ","勾":"ㄍㄡ","呈":"ㄔㄥˊ","內":"ㄋㄟˋ","政":"ㄓㄥˋ","消":"ㄒㄧㄠ","署":"ㄕㄨˇ","尋":"ㄒㄩㄣˊ","功":"ㄍㄨㄥ","改":"ㄍㄞˇ","簡":"ㄐㄧㄢˇ","訊":"ㄒㄩㄣˋ","即":"ㄐㄧˊ","軟":"ㄖㄨㄢˇ","送":"ㄙㄨㄥˋ","撥":"ㄅㄛ","轉":"ㄓㄨㄢˇ","告":"ㄍㄠˋ","我":"ㄨㄛˇ","已":"ㄧˇ","服":"ㄈㄨˊ","專":"ㄓㄨㄢ","語":"ㄩˇ","音":"ㄧㄣ","言":"ㄧㄢˊ","經":"ㄐㄧㄥ","樓":"ㄌㄡˊ","形":"ㄒㄧㄥˊ","火":"ㄏㄨㄛˇ","車":"ㄔㄜ","附":"ㄈㄨˋ","近":"ㄐㄧㄣˋ","距":"ㄐㄩˋ","白":"ㄅㄞˊ","色":"ㄙㄜˋ","牌":"ㄆㄞˊ","檢":"ㄐㄧㄢˇ",
  "颱":"ㄊㄞˊ","導":"ㄉㄠˇ","致":"ㄓˋ","崩":"ㄅㄥ","塌":"ㄊㄚ","為":"ㄨㄟˋ","載":"ㄗㄞˋ","資":"ㄗ","商":"ㄕㄤ","店":"ㄉㄧㄢˋ","讓":"ㄖㄤˋ","居":"ㄐㄩ","購":"ㄍㄡˋ","買":"ㄇㄞˇ","活":"ㄏㄨㄛˊ","搭":"ㄉㄚ","據":"ㄐㄩˋ","扮":"ㄅㄢˋ","演":"ㄧㄢˇ","特":"ㄊㄜˋ","搜":"ㄙㄡ","隊":"ㄉㄨㄟˋ","假":"ㄐㄧㄚˇ","限":"ㄒㄧㄢˋ","包":"ㄅㄠ","挑":"ㄊㄧㄠ","足":"ㄗㄨˊ","夠":"ㄍㄡˋ","準":"ㄓㄨㄣˇ","備":"ㄅㄟˋ","天":"ㄊㄧㄢ","份":"ㄈㄣˋ","拖":"ㄊㄨㄛ","曳":"ㄧˋ","加":"ㄐㄧㄚ","互":"ㄏㄨˋ","左":"ㄗㄨㄛˇ","右":"ㄧㄡˋ","片":"ㄆㄧㄢˋ","圖":"ㄊㄨˊ","每":"ㄇㄟˇ","需":"ㄒㄩ","顯":"ㄒㄧㄢˇ","擇":"ㄗㄜˊ","總":"ㄗㄨㄥˇ","制":"ㄓˋ","尚":"ㄕㄤˋ","未":"ㄨㄟˋ","飲":"ㄧㄣˇ","乾":"ㄍㄢ","糧":"ㄌㄧㄤˊ","餅":"ㄅㄧㄥˇ","筒":"ㄊㄨㄥˇ","哨":"ㄕㄠˋ","醫":"ㄧ","藥":"ㄧㄠˋ","箱":"ㄒㄧㄤ","口":"ㄎㄡˇ","罩":"ㄓㄠˋ","衣":"ㄧ","毛":"ㄇㄠˊ","巾":"ㄐㄧㄣ","暖":"ㄋㄨㄢˇ","件":"ㄐㄧㄢˋ","證":"ㄓㄥˋ","影":"ㄧㄥˇ","本":"ㄅㄣˇ","金":"ㄐㄧㄣ","玩":"ㄨㄢˊ","偶":"ㄡˇ","機":"ㄐㄧ","樂":"ㄌㄜˋ","汽":"ㄑㄧˋ","超":"ㄔㄠ",
  "繞":"ㄖㄠˋ","收":"ㄕㄡ","宿":"ㄙㄨˋ","基":"ㄐㄧ","照":"ㄓㄠˋ","顧":"ㄍㄨˋ","朋":"ㄆㄥˊ","舉":"ㄐㄩˇ","慶":"ㄑㄧㄥˋ","派":"ㄆㄞˋ","販":"ㄈㄢˋ","售":"ㄕㄡˋ","各":"ㄍㄜˋ","鎮":"ㄓㄣˋ","垃":"ㄌㄜˋ","圾":"ㄙㄜˋ","尖":"ㄐㄧㄢ","兵":"ㄅㄧㄥ","今":"ㄐㄧㄣ","廚":"ㄔㄨˊ","房":"ㄈㄤˊ","見":"ㄐㄧㄢˋ","響":"ㄒㄧㄤˇ","接":"ㄐㄧㄝ","冒":"ㄇㄠˋ","疑":"ㄧˊ","似":"ㄙˋ","插":"ㄔㄚ","煙":"ㄧㄢ","霧":"ㄨˋ","潑":"ㄆㄛ","拔":"ㄅㄚˊ","源":"ㄩㄢˊ","切":"ㄑㄧㄝ","斷":"ㄉㄨㄢˋ","靠":"ㄎㄠˋ","答":"ㄉㄚˊ","真":"ㄓㄣ","冷":"ㄌㄥˇ","聰":"ㄘㄨㄥ","明":"ㄇㄧㄥˊ","說":"ㄕㄨㄛ","非":"ㄈㄟ","碰":"ㄆㄥˋ","勢":"ㄕˋ","擴":"ㄎㄨㄛˋ","星":"ㄒㄧㄥ","彩":"ㄘㄞˇ","帶":"ㄉㄞˋ","祝":"ㄓㄨˋ","觸":"ㄔㄨˋ","滅":"ㄇㄧㄝˋ","喔":"ㄛ˙","域":"ㄩˋ","戰":"ㄓㄢˋ","粉":"ㄈㄣˇ","步":"ㄅㄨˋ","驟":"ㄗㄡˋ","訣":"ㄐㄩㄝˊ","拉":"ㄌㄚ","梢":"ㄕㄠ","瞄":"ㄇㄧㄠˊ","根":"ㄍㄣ","壓":"ㄧㄚ","握":"ㄨㄛˋ","把":"ㄅㄚˇ","掃":"ㄙㄠˇ","朝":"ㄔㄠˊ","射":"ㄕㄜˋ","亂":"ㄌㄨㄢˋ","噴":"ㄆㄣ","嘴":"ㄗㄨㄟˇ","焰":"ㄧㄢˋ","恭":"ㄍㄨㄥ","喜":"ㄒㄧˇ","啦":"ㄌㄚ˙","哦":"ㄛ˙",
  "追":"ㄓㄨㄟ","逐":"ㄓㄨˊ","熟":"ㄕㄨˊ","管":"ㄍㄨㄢˇ","遵":"ㄗㄨㄣ","守":"ㄕㄡˇ","秩":"ㄓˋ","迅":"ㄒㄩㄣˋ","速":"ㄙㄨˋ","樹":"ㄕㄨˋ","枝":"ㄓ","塑":"ㄙㄨˋ","膠":"ㄐㄧㄠ","袋":"ㄉㄞˋ","寶":"ㄅㄠˇ","瓶":"ㄆㄧㄥˊ","紙":"ㄓˇ","屑":"ㄒㄧㄝˋ","仔":"ㄗˇ","細":"ㄒㄧˋ","阻":"ㄗㄨˇ","障":"ㄓㄤˋ","礙":"ㄞˋ","恢":"ㄏㄨㄟ","復":"ㄈㄨˋ","暢":"ㄔㄤˋ","期":"ㄑㄧˊ","清":"ㄑㄧㄥ","除":"ㄔㄨˊ","積":"ㄐㄧ","畢":"ㄅㄧˋ","讚":"ㄗㄢˋ","棒":"ㄅㄤˋ","按":"ㄢˋ","鈕":"ㄋㄧㄡˇ","提":"ㄊㄧˊ","交":"ㄐㄧㄠ","驗":"ㄧㄢˋ","斤":"ㄐㄧㄣ","裝":"ㄓㄨㄤ","差":"ㄔㄚ","些":"ㄒㄧㄝ","齊":"ㄑㄧˊ","掃":"ㄙㄠˇ","描":"ㄇㄧㄠˊ","繼":"ㄐㄧˋ","續":"ㄒㄩˋ","板":"ㄅㄢˇ","碼":"ㄇㄚˇ","條":"ㄊㄧㄠˊ","試":"ㄕˋ","錯":"ㄘㄨㄛˋ","誤":"ㄨˋ","次":"ㄘˋ","重":"ㄔㄨㄥˊ","做":"ㄗㄨㄛˋ"
};

function z(text) {
  if (!text) return "";
  let out = "";
  let i = 0;
  const len = text.length;
  const phrases = Object.keys(PHRASE_ZHUYIN).sort((a,b) => b.length - a.length);
  while (i < len) {
    let matched = false;
    for (let p of phrases) {
      if (text.startsWith(p, i)) {
        const zArr = PHRASE_ZHUYIN[p];
        for (let k = 0; k < p.length; k++) {
          out += `<ruby>${p[k]}<rt>${zArr[k] || ""}</rt></ruby>`;
        }
        i += p.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    const ch = text[i];
    if (CHAR_ZHUYIN[ch]) out += `<ruby>${ch}<rt>${CHAR_ZHUYIN[ch]}</rt></ruby>`;
    else out += ch;
    i++;
  }
  return out;
}

/* Audio */
let soundEnabled = true;
let audioCtx = null;
function playTone(type) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    if (type === 'ok') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.start(now); osc.stop(now + 0.43);
    } else if (type === 'err') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(175, now + 0.12);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now); osc.stop(now + 0.3);
    } else if (type === 'win') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'triangle'; o.connect(g); g.connect(audioCtx.destination);
        o.frequency.setValueAtTime(f, now + idx * 0.11);
        g.gain.setValueAtTime(0.18, now + idx * 0.11);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.11 + 0.35);
        o.start(now + idx * 0.11); o.stop(now + idx * 0.11 + 0.36);
      });
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now); osc.stop(now + 0.09);
    }
  } catch (e) {}
}

/* Global Zhuyin & Sound preference */
let zhuyinOn = localStorage.getItem("lr_zhuyin") !== "0";
function initTopbar(stageLabel, stageTitle, icon) {
  document.body.classList.toggle("hide-zhuyin", !zhuyinOn);
  const top = document.getElementById("topbar");
  if (top) {
    top.innerHTML = `
      <div class="brand">
        <div class="brand-badge">${icon}</div>
        <div>
          <div class="brand-title">林榮國小防災定向越野闖關</div>
          <div class="stage-pill">${stageLabel}</div>
        </div>
      </div>
      <div class="controls">
        <button class="ctrl-btn ${zhuyinOn ? "active" : ""}" id="btnZhuyin" onclick="toggleZhuyin()">${zhuyinOn ? "ㄅㄆ 開" : "ㄅㄆ 關"}</button>
        <button class="ctrl-btn active" id="btnSound" onclick="toggleSound()">🔊 音效</button>
        <button class="ctrl-btn" onclick="location.reload()">🔄 重做本關</button>
      </div>
    `;
  }
  const banner = document.getElementById("stageBanner");
  if (banner) {
    banner.innerHTML = `
      <div class="stage-icon">${icon}</div>
      <div>
        <span class="stage-tag">${z(stageLabel)}</span>
        <h2 class="stage-title">${z(stageTitle)}</h2>
      </div>
    `;
  }
}

function toggleZhuyin() {
  zhuyinOn = !zhuyinOn;
  localStorage.setItem("lr_zhuyin", zhuyinOn ? "1" : "0");
  document.body.classList.toggle("hide-zhuyin", !zhuyinOn);
  const btn = document.getElementById("btnZhuyin");
  if (btn) {
    btn.textContent = zhuyinOn ? "ㄅㄆ 開" : "ㄅㄆ 關";
    btn.classList.toggle("active", zhuyinOn);
  }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  const btn = document.getElementById("btnSound");
  if (btn) {
    btn.textContent = soundEnabled ? "🔊 音效" : "🔇 靜音";
    btn.classList.toggle("active", soundEnabled);
  }
}

/* Reusable Question Renderers for Independent Stage Pages */
function renderFillBlank(cid, solved, label, question, accepted, placeholder, hint, onPass) {
  window["__ans_" + cid] = accepted;
  window["__hint_" + cid] = hint;
  window["__pass_" + cid] = onPass;
  return `
    <div class="q-box" id="${cid}">
      <div class="q-label">${z(label)}</div>
      <p class="q-text">${z(question)}</p>
      <div class="input-row">
        <input class="text-input" id="${cid}_inp" type="text"
          value="${solved ? accepted[0] : ""}" placeholder="${placeholder}" ${solved ? "disabled" : ""} />
        <button class="btn btn-primary" ${solved ? "disabled" : ""} onclick="checkFill('${cid}')">${z("送出答案")}</button>
      </div>
      <div class="feedback ${solved ? "ok show" : ""}" id="${cid}_fb">
        ${solved ? `✅ ${z("答對了！正確答案是「" + accepted[0] + "」！")}` : ""}
      </div>
    </div>
  `;
}

function checkFill(cid) {
  const inp = document.getElementById(cid + "_inp");
  const val = (inp.value || "").trim().replace(/\s+/g, "");
  const fb = document.getElementById(cid + "_fb");
  const accepted = window["__ans_" + cid];
  if (accepted.includes(val)) {
    playTone("ok");
    inp.disabled = true;
    fb.className = "feedback ok show";
    fb.innerHTML = `✅ ${z("答對了！正確答案是「" + accepted[0] + "」！")}`;
    if (window["__pass_" + cid]) window["__pass_" + cid]();
  } else {
    playTone("err");
    fb.className = "feedback err show";
    fb.innerHTML = `❌ ${z(window["__hint_" + cid])}`;
  }
}

function renderSingle(cid, solved, label, question, options, correctIdx, explain, onPass) {
  window["__exp_" + cid] = explain;
  window["__pass_" + cid] = onPass;
  const letters = ["A", "B", "C", "D"];
  return `
    <div class="q-box" id="${cid}">
      <div class="q-label">${z(label)}</div>
      <p class="q-text">${z(question)}</p>
      <div class="opt-list">
        ${options.map((opt, idx) => `
          <button class="opt-btn ${solved && idx === correctIdx ? "correct" : ""}"
            ${solved ? "disabled" : ""}
            onclick="checkSingle('${cid}', ${idx}, ${correctIdx})">
            <span class="opt-key">${letters[idx]}</span>
            <span>${z(opt)}</span>
          </button>
        `).join("")}
      </div>
      <div class="feedback ${solved ? "ok show" : ""}" id="${cid}_fb">
        ${solved ? `✅ ${z("答對了！")}<div class="feedback-explain">${z("解析：" + explain)}</div>` : ""}
      </div>
    </div>
  `;
}

function checkSingle(cid, chosen, correctIdx) {
  const fb = document.getElementById(cid + "_fb");
  const btns = document.querySelectorAll(`#${cid} .opt-btn`);
  if (chosen === correctIdx) {
    playTone("ok");
    btns.forEach((b, i) => {
      b.disabled = true;
      b.classList.remove("wrong");
      if (i === correctIdx) b.classList.add("correct");
    });
    const exp = window["__exp_" + cid];
    fb.className = "feedback ok show";
    fb.innerHTML = `✅ ${z("答對了！太棒了！")}` + (exp ? `<div class="feedback-explain">${z("解析：" + exp)}</div>` : "");
    if (window["__pass_" + cid]) window["__pass_" + cid]();
  } else {
    playTone("err");
    btns[chosen].classList.add("wrong");
    fb.className = "feedback err show";
    fb.innerHTML = `❌ ${z("還差一點點喔！請再想一想，重新選一個答案。")}`;
  }
}

function renderNextClue(clueText, nextStationName) {
  return `
    <div class="clue-box">
      <div class="clue-title">🎉 ${z("恭喜過關！獲得前往下一站的提示")}</div>
      <p class="clue-text">${z(clueText)}</p>
      <div class="scan-note">
        <span style="font-size:1.6rem;">📷</span>
        <span>${z("到達「" + nextStationName + "」後，請拿起平板掃描現場的 QR Code 繼續闖關！")}</span>
      </div>
    </div>
  `;
}
