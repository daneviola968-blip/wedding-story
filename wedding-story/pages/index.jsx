import React, { useState, useRef } from "react";
import Head from "next/head";

// ─── DATA ────────────────────────────────────────────────────────────────────

const CHAPTERS = [
  { id: 1,  icon: "👁",  title: "初次相遇" },
  { id: 2,  icon: "💫", title: "心动开始" },
  { id: 3,  icon: "🌿", title: "感情升温" },
  { id: 4,  icon: "🤝", title: "确认彼此" },
  { id: 5,  icon: "☀️", title: "共同经历的快乐" },
  { id: 6,  icon: "⛈", title: "一起面对困难" },
  { id: 7,  icon: "🌱", title: "彼此理解与成长" },
  { id: 8,  icon: "💍", title: "决定走向婚姻" },
  { id: 9,  icon: "🕊", title: "婚礼这一天的意义" },
  { id: 10, icon: "✨", title: "写给未来的承诺" },
];

const STYLES = [
  { id: "lyric",  em: "🌸", nm: "温柔抒情",    ds: "诗意流淌，意象丰富" },
  { id: "cinema", em: "🎬", nm: "电影旁白感",  ds: "镜头感强，有张力" },
  { id: "daily",  em: "🍵", nm: "轻松日常",    ds: "平实温暖，贴近生活" },
  { id: "lit",    em: "📖", nm: "高级文艺",    ds: "克制留白，余韵深长" },
  { id: "host",   em: "🎙", nm: "婚礼主持稿",  ds: "仪式感强，铿锵有力" },
  { id: "letter", em: "💌", nm: "写给彼此的信", ds: "私密真诚，直抵心底" },
];

const LENGTHS = [
  { id: "s", label: "精简 80字" },
  { id: "m", label: "适中 150字" },
  { id: "l", label: "详细 250字" },
];

const STEPS = ["基础信息", "关系起点", "恋爱经历", "个性细节", "婚礼信息"];

const LOVE_TAGS   = ["甜蜜腻味", "搞笑日常", "治愈温暖", "电影感", "文艺气质", "轰轰烈烈", "细水长流"];
const REL_TAGS    = ["校园相识", "职场相识", "朋友变恋人", "相亲", "网络认识", "旅途偶遇", "有过异地恋"];
const PERS_TAGS   = ["理性沉稳", "幽默风趣", "细心体贴", "活泼开朗", "文艺敏感", "踏实可靠", "自律上进", "温柔包容", "有点迷糊", "天然呆"];

const DEF = {
  nameA: "", nameB: "", nickA: "", nickB: "", cityMeet: "", weddingDate: "", weddingCity: "",
  loveStyle: [], relType: [],
  meetWay: "", meetDate: "", meetPlace: "", firstImpA: "", firstImpB: "",
  whoLiked: "", whoConfessed: "", confessWay: "", togetherDate: "",
  firstDate: "", trip: "", mostRomantic: "", specialDay: "",
  hardship: "", quarrel: "", makeup: "", touching: "", proposal: "", marriageWhy: "",
  tagsA: [], tagsB: [], habitA: "", habitB: "", touchA: "", touchB: "", phraseA: "", phraseB: "",
  whoActive: "", whoCaresWho: "", dailyThing: "", nicknames: "", rituals: "", secret: "",
  weddingTheme: "", weddingFeel: "", guestMsg: "", futureExpect: "", wishes: "", endingTone: "",
  wordsToAvoid: "",
};

// ─── PROMPT BUILDERS ──────────────────────────────────────────────────────────

function buildSystem(form, style, length) {
  const lmap = { s: "约80字", m: "约150字", l: "约250字" };
  const smap = {
    lyric:  "温柔抒情风格：语言如流水，善用意象与比喻，有诗意但不晦涩",
    cinema: "电影旁白感：镜头感强，善用画面描述，张力与克制并存",
    daily:  "轻松日常风格：口语化，真实亲切，像两个人自己在讲故事",
    lit:    "高级文艺风格：克制留白，字字有重量，余韵绵长",
    host:   "婚礼主持稿风格：仪式感强，铿锵有力，适合现场朗诵",
    letter: "写给彼此的信：第一人称或对话感，私密真诚，直接说给对方听",
  };
  const avoid = form.wordsToAvoid ? `\n\n禁忌词/不要出现的表达：${form.wordsToAvoid}` : "";
  return `你是一位顶级婚礼文案写手，擅长把真实的爱情故事写成打动人心的章节文案。

写作原则：
- 严格基于用户提供的真实信息，不虚构未提及的情节
- 信息模糊时可做温柔扩展，但不要脱离事实框架
- 绝对不要写成千篇一律的婚礼模板套话
- 要有画面感、细节感、人物感
- 10章之间要有叙事递进，不要重复主题

文风要求：${smap[style]}
每章字数：${lmap[length]}${avoid}

只输出故事正文，不要章节标题，不要序号，不要多余说明。`;
}

function buildUser(form, ch) {
  const raw = {
    "新郎": `${form.nameA}${form.nickA ? "（昵称：" + form.nickA + "）" : ""}`,
    "新娘": `${form.nameB}${form.nickB ? "（昵称：" + form.nickB + "）" : ""}`,
    "相遇城市": form.cityMeet,
    "爱情风格": form.loveStyle.join("、"),
    "关系类型": form.relType.join("、"),
    "相识方式": form.meetWay,
    "初次见面时间": form.meetDate,
    "初次见面地点": form.meetPlace,
    "新娘对新郎第一印象": form.firstImpA,
    "新郎对新娘第一印象": form.firstImpB,
    "谁先心动": form.whoLiked,
    "谁先表白": form.whoConfessed,
    "表白方式": form.confessWay,
    "在一起日期": form.togetherDate,
    "第一次约会": form.firstDate,
    "最难忘旅行": form.trip,
    "最浪漫的事": form.mostRomantic,
    "最有纪念意义一天": form.specialDay,
    "一起经历的困难": form.hardship,
    "第一次争吵": form.quarrel,
    "如何和好": form.makeup,
    "最感动的事": form.touching,
    "求婚故事": form.proposal,
    "决定结婚契机": form.marriageWhy,
    "新郎性格": form.tagsA.join("、"),
    "新娘性格": form.tagsB.join("、"),
    "新郎小习惯": form.habitA,
    "新娘小习惯": form.habitB,
    "最打动新娘的一点": form.touchA,
    "最打动新郎的一点": form.touchB,
    "新郎常说的话": form.phraseA,
    "新娘常说的话": form.phraseB,
    "谁更主动": form.whoActive,
    "谁照顾谁": form.whoCaresWho,
    "最常做的事": form.dailyThing,
    "专属昵称": form.nicknames,
    "仪式感小习惯": form.rituals,
    "专属默契": form.secret,
    "婚礼日期": form.weddingDate,
    "婚礼城市": form.weddingCity,
    "婚礼主题风格": form.weddingTheme,
    "想传达的感觉": form.weddingFeel,
    "对宾客想说的": form.guestMsg,
    "对未来的期待": form.futureExpect,
    "共同心愿": form.wishes,
    "结尾情感倾向": form.endingTone,
  };
  const info = Object.entries(raw)
    .filter(([, v]) => v && v.length > 0)
    .map(([k, v]) => `${k}：${v}`)
    .join("\n");

  const focus = {
    1:  "聚焦：相识方式、初次见面场景、彼此的第一印象，写出那个命运交汇的瞬间。",
    2:  "聚焦：谁先心动、那种微妙悸动是怎么产生的，写出内心最初被触动的感受。",
    3:  "聚焦：感情如何慢慢升温，第一次约会，日常中靠近的细节，写出那段暧昧又甜蜜的时光。",
    4:  "聚焦：谁先表白、表白方式、确认关系那一刻，写出两颗心终于交汇的郑重。",
    5:  "聚焦：甜蜜日常，难忘旅行，最浪漫的事，专属昵称和小仪式，写出在一起最幸福的时光。",
    6:  "聚焦：一起面对的困难、争吵与低谷，写出风雨中两人如何相互支撑。",
    7:  "聚焦：经历困难后的和好，对彼此更深的理解，各自的成长，写出爱让人变得更好的力量。",
    8:  "聚焦：求婚故事，决定结婚的契机，那个最重要的答应，写出迈向婚姻的庄重一步。",
    9:  "聚焦：婚礼的意义，想对宾客说的话，想传达的情感，写出这一天对两人的重量。",
    10: "聚焦：对未来生活的期待，共同的心愿，写给彼此的郑重承诺，用最美的方式收尾。",
  };

  return `新人信息：\n${info}\n\n本章任务：第${ch.id}章《${ch.title}》\n${focus[ch.id]}\n直接输出正文。`;
}

// ─── API CALL (calls our Next.js server route) ────────────────────────────────

async function callAPI(system, user) {
  const res = await fetch("/api/claude", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ system, user }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "请求失败");
  return data.text;
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function TagPicker({ options, value, onChange, multi = true }) {
  const toggle = (t) => {
    if (multi) onChange(value.includes(t) ? value.filter((x) => x !== t) : [...value, t]);
    else onChange(value === t ? "" : t);
  };
  return (
    <div className="tags">
      {options.map((t) => (
        <span key={t} className={`tag ${(multi ? value.includes(t) : value === t) ? "on" : ""}`} onClick={() => toggle(t)}>
          {t}
        </span>
      ))}
    </div>
  );
}

function Fld({ label, opt, name, form, onChange, ta, ph }) {
  return (
    <div className="fld">
      <label>
        {label}
        {opt && <span className="opt"> （选填）</span>}
      </label>
      {ta
        ? <textarea name={name} value={form[name] || ""} onChange={onChange} placeholder={ph || ""} />
        : <input    name={name} value={form[name] || ""} onChange={onChange} placeholder={ph || ""} />
      }
    </div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export default function Home() {
  const [fsec,    setFsec]    = useState(0);
  const [aStep,   setAStep]   = useState(0);
  const [form,    setForm]    = useState(DEF);
  const [style,   setStyle]   = useState("lyric");
  const [length,  setLength]  = useState("m");
  const [stories, setStories] = useState({});
  const [loading, setLoading] = useState({});
  const [editing, setEditing] = useState({});
  const [draft,   setDraft]   = useState({});
  const [genning, setGenning] = useState(false);
  const [prog,    setProg]    = useState(0);
  const [toast,   setToast]   = useState("");
  const [error,   setError]   = useState("");
  const outRef = useRef(null);

  const showToast = (m) => { setToast(m); setTimeout(() => setToast(""), 2400); };
  const fc = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const ts = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const secOk = [
    !!(form.nameA && form.nameB),
    !!(form.meetWay && form.togetherDate),
    !!(form.firstDate || form.touching || form.proposal),
    true, true,
  ];
  const canGen = secOk[0] && secOk[1];

  const genAll = async () => {
    setGenning(true); setProg(0); setError("");
    const sys = buildSystem(form, style, length);
    const out = {};
    for (let i = 0; i < CHAPTERS.length; i++) {
      const ch = CHAPTERS[i];
      try {
        out[ch.id] = (await callAPI(sys, buildUser(form, ch))).trim();
      } catch (e) {
        out[ch.id] = `（生成失败，请点击重新生成：${e.message}）`;
      }
      setProg(i + 1);
    }
    setStories(out); setGenning(false); setAStep(2);
    setTimeout(() => outRef.current?.scrollIntoView({ behavior: "smooth" }), 150);
  };

  const regen = async (ch) => {
    setLoading((l) => ({ ...l, [ch.id]: true }));
    try {
      const t = await callAPI(buildSystem(form, style, length), buildUser(form, ch));
      setStories((s) => ({ ...s, [ch.id]: t.trim() }));
      showToast(`《${ch.title}》已重新生成`);
    } catch (e) {
      showToast("生成失败，请稍后重试");
    }
    setLoading((l) => ({ ...l, [ch.id]: false }));
  };

  const startEdit  = (id) => { setDraft((d) => ({ ...d, [id]: stories[id] })); setEditing((e) => ({ ...e, [id]: true })); };
  const saveEdit   = (id) => { setStories((s) => ({ ...s, [id]: draft[id] })); setEditing((e) => ({ ...e, [id]: false })); showToast("已保存 ✓"); };
  const cancelEdit = (id) => setEditing((e) => ({ ...e, [id]: false }));

  const copyAll = async () => {
    const t = CHAPTERS.map((ch) => `【第${ch.id}章 · ${ch.title}】\n\n${stories[ch.id] || ""}`).join("\n\n─────────\n\n");
    await navigator.clipboard.writeText(t);
    showToast("已复制全部文案 ✓");
  };

  const dlTxt = () => {
    const t = CHAPTERS.map((ch) => `【第${ch.id}章 · ${ch.title}】\n\n${stories[ch.id] || ""}`).join("\n\n━━━━━━━━━━\n\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([t], { type: "text/plain;charset=utf-8" }));
    a.download = `${form.nameA}&${form.nameB}的婚礼故事.txt`;
    a.click();
  };

  // ── FORM SECTIONS ──────────────────────────────────────────────────────────

  const SECS = [
    // 0 基础信息
    <div key="s0">
      <div className="fg">
        <Fld label="新郎姓名 *" name="nameA" form={form} onChange={fc} ph="例：陈明" />
        <Fld label="新娘姓名 *" name="nameB" form={form} onChange={fc} ph="例：李红" />
        <Fld label="新郎昵称"   name="nickA" form={form} onChange={fc} ph="例：明明" opt />
        <Fld label="新娘昵称"   name="nickB" form={form} onChange={fc} ph="例：红红" opt />
        <Fld label="相遇城市"   name="cityMeet"    form={form} onChange={fc} ph="例：成都" opt />
        <Fld label="婚礼日期"   name="weddingDate" form={form} onChange={fc} ph="例：2025年6月8日" opt />
        <Fld label="婚礼城市"   name="weddingCity" form={form} onChange={fc} ph="例：上海" opt />
      </div>
      <div className="div" />
      <div className="fld" style={{ marginBottom: 14 }}>
        <label>你们的爱情风格 <span className="opt">（可多选）</span></label>
        <TagPicker options={LOVE_TAGS} value={form.loveStyle} onChange={ts("loveStyle")} />
      </div>
      <div className="fld">
        <label>关系经历 <span className="opt">（可多选）</span></label>
        <TagPicker options={REL_TAGS} value={form.relType} onChange={ts("relType")} />
      </div>
    </div>,

    // 1 关系起点
    <div key="s1">
      <div className="fg">
        <Fld label="相识方式 *"    name="meetWay"  form={form} onChange={fc} ph="例：大学同学、朋友介绍" />
        <Fld label="初次见面时间"  name="meetDate" form={form} onChange={fc} ph="例：2019年9月" opt />
        <Fld label="初次见面地点"  name="meetPlace"form={form} onChange={fc} ph="例：图书馆" opt />
      </div>
      <div className="div" />
      <div className="fg">
        <Fld label="新娘对新郎的第一印象" name="firstImpA" form={form} onChange={fc} ph="例：觉得他很沉默，有点难以接近" ta opt />
        <Fld label="新郎对新娘的第一印象" name="firstImpB" form={form} onChange={fc} ph="例：觉得她很有气场" ta opt />
      </div>
      <div className="div" />
      <div className="fg">
        <div className="fld">
          <label>谁先心动 <span className="opt">（选填）</span></label>
          <TagPicker options={["新郎先", "新娘先", "同时心动"]} value={form.whoLiked} onChange={ts("whoLiked")} multi={false} />
        </div>
        <div className="fld">
          <label>谁先表白 <span className="opt">（选填）</span></label>
          <TagPicker options={["新郎先", "新娘先", "彼此都在等"]} value={form.whoConfessed} onChange={ts("whoConfessed")} multi={false} />
        </div>
        <Fld label="表白方式"    name="confessWay"   form={form} onChange={fc} ph="例：发了一封很长的消息" opt />
        <Fld label="在一起日期 *" name="togetherDate" form={form} onChange={fc} ph="例：2020年情人节" />
      </div>
    </div>,

    // 2 恋爱经历
    <div key="s2">
      <div className="fg">
        <Fld label="第一次约会"         name="firstDate"    form={form} onChange={fc} ph="例：一起看了部电影，傻乎乎迷路了" ta opt />
        <Fld label="最难忘的旅行"       name="trip"         form={form} onChange={fc} ph="例：去云南，看到了一生难忘的星空" ta opt />
        <Fld label="一起做过最浪漫的事" name="mostRomantic" form={form} onChange={fc} ph="例：半夜驱车一小时去看流星" ta opt />
        <Fld label="最有纪念意义的一天" name="specialDay"   form={form} onChange={fc} ph="例：一起拿到录取通知书的那天" ta opt />
      </div>
      <div className="div" />
      <div className="fg">
        <Fld label="一起经历的最大困难"   name="hardship" form={form} onChange={fc} ph="例：异地两年，各自备考" ta opt />
        <Fld label="第一次争吵是因为什么" name="quarrel"  form={form} onChange={fc} ph="例：因为误会冷战了一周" ta opt />
        <Fld label="是怎么和好的"         name="makeup"   form={form} onChange={fc} ph="例：他站在楼下等了三小时" ta opt />
        <Fld label="对方做过最让你感动的事" name="touching" form={form} onChange={fc} ph="例：生病时她连夜赶来" ta opt />
      </div>
      <div className="div" />
      <div className="fg">
        <Fld label="求婚故事"         name="proposal"    form={form} onChange={fc} ph="例：纪念日那天，他在餐厅藏了戒指……" ta opt />
        <Fld label="决定结婚的契机"   name="marriageWhy" form={form} onChange={fc} ph="例：那次他生病，我突然意识到离不开他了" ta opt />
      </div>
    </div>,

    // 3 个性细节
    <div key="s3">
      <div className="fg">
        <div className="fld">
          <label>新郎性格 <span className="opt">（可多选）</span></label>
          <TagPicker options={PERS_TAGS} value={form.tagsA} onChange={ts("tagsA")} />
        </div>
        <div className="fld">
          <label>新娘性格 <span className="opt">（可多选）</span></label>
          <TagPicker options={PERS_TAGS} value={form.tagsB} onChange={ts("tagsB")} />
        </div>
        <Fld label="新郎小习惯/癖好" name="habitA" form={form} onChange={fc} ph="例：睡前一定要看书" opt />
        <Fld label="新娘小习惯/癖好" name="habitB" form={form} onChange={fc} ph="例：出门要喷香水才安心" opt />
        <Fld label="最打动新娘的一点" name="touchA" form={form} onChange={fc} ph="例：他从不失言，说到做到" opt />
        <Fld label="最打动新郎的一点" name="touchB" form={form} onChange={fc} ph="例：她永远愿意耐心听我说话" opt />
        <Fld label="新郎常说的一句话" name="phraseA" form={form} onChange={fc} ph="例：你别担心，有我" opt />
        <Fld label="新娘常说的一句话" name="phraseB" form={form} onChange={fc} ph="例：随便，你决定" opt />
      </div>
      <div className="div" />
      <div className="fg">
        <div className="fld">
          <label>平时谁更主动 <span className="opt">（选填）</span></label>
          <TagPicker options={["新郎", "新娘", "差不多"]} value={form.whoActive} onChange={ts("whoActive")} multi={false} />
        </div>
        <div className="fld">
          <label>谁负责照顾谁 <span className="opt">（选填）</span></label>
          <TagPicker options={["新郎照顾新娘", "新娘照顾新郎", "互相照顾"]} value={form.whoCaresWho} onChange={ts("whoCaresWho")} multi={false} />
        </div>
        <Fld label="两人最常做的事"     name="dailyThing" form={form} onChange={fc} ph="例：一起做饭、睡前各玩手机但不关灯" opt />
        <Fld label="专属昵称"           name="nicknames"  form={form} onChange={fc} ph="例：宝贝/笨蛋/小熊" opt />
        <Fld label="属于两人的仪式感"   name="rituals"    form={form} onChange={fc} ph="例：每次出门必须亲一下才走" opt />
        <Fld label="只有彼此知道的默契" name="secret"     form={form} onChange={fc} ph="例：无聊了互发同一个表情包" opt />
      </div>
    </div>,

    // 4 婚礼信息
    <div key="s4">
      <div className="fg">
        <Fld label="婚礼主题风格"     name="weddingTheme"  form={form} onChange={fc} ph="例：法式庄园 / 森系自然 / 极简白" opt />
        <Fld label="婚礼想传达的感觉" name="weddingFeel"   form={form} onChange={fc} ph="例：温馨、感恩、电影感" opt />
        <Fld label="想对宾客表达什么" name="guestMsg"      form={form} onChange={fc} ph="例：感谢大家一路见证" ta opt />
        <Fld label="对彼此未来的期待" name="futureExpect"  form={form} onChange={fc} ph="例：想买一间有院子的房子，养猫，慢慢变老" ta opt />
        <Fld label="想一起实现的愿望" name="wishes"        form={form} onChange={fc} ph="例：去北欧看极光，开一家小书店" opt />
      </div>
      <div className="div" />
      <div className="fld" style={{ marginBottom: 14 }}>
        <label>故事结尾情感倾向 <span className="opt">（选填）</span></label>
        <TagPicker options={["感动落泪", "温暖治愈", "庄重仪式感", "轻松幸福", "充满力量"]} value={form.endingTone} onChange={ts("endingTone")} multi={false} />
      </div>
      <div className="fld" style={{ marginBottom: 0 }}>
        <label>不想出现的词语 <span className="opt">（选填）</span></label>
        <input name="wordsToAvoid" value={form.wordsToAvoid || ""} onChange={fc} placeholder="例：相濡以沫、执子之手（太老套了）" />
      </div>
      <div className="priv">
        <strong>🔒 隐私说明：</strong>您填写的信息通过加密传输，仅在本次会话中用于生成文案。关闭页面后服务器不保存任何信息。
      </div>
    </div>,
  ];

  const SEC_SUBTITLES = [
    "两位主角的基础身份信息",
    "你们相遇、心动与在一起的故事",
    "恋爱中那些真实发生过的事",
    "让故事有温度的性格与相处细节",
    "婚礼氛围与对未来的期许",
  ];

  // ── RENDER ──────────────────────────────────────────────────────────────────

  return (
    <>
      <Head>
        <title>我们的故事 · 婚礼文案生成器</title>
        <meta name="description" content="根据你们的真实经历，生成10章专属爱情故事文案" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="wrap">

        {/* Header */}
        <div className="hdr">
          <div className="ring">
            <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="25" cy="25" r="21" stroke="#b8924a" strokeWidth="1" opacity=".35" />
              <circle cx="25" cy="25" r="15" stroke="#b8924a" strokeWidth=".6" opacity=".5" />
              <text x="25" y="30" textAnchor="middle" fontSize="13" fill="#b8924a" opacity=".8">♡</text>
            </svg>
          </div>
          <h1 className="sf">我们的故事</h1>
          <p>WEDDING STORY GENERATOR · 专属爱情章节文案</p>
          <div className="hdr-line" />
        </div>

        {/* Stepper */}
        {aStep < 2 && (
          <div className="steps" style={{ marginBottom: 44 }}>
            {["填写信息", "生成配置", "故事文案"].map((s, i) => (
              <React.Fragment key={i}>
                <div className={`sdot ${aStep === i ? "act" : aStep > i ? "done" : ""}`}>
                  {aStep > i ? "✓" : i + 1}
                  <span className="slabel">{s}</span>
                </div>
                {i < 2 && <div className={`sline ${aStep > i ? "done" : ""}`} />}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* ── STEP 0: FORM ── */}
        {aStep === 0 && (
          <>
            <div className="sec-nav">
              {STEPS.map((s, i) => (
                <button key={i}
                  className={`snav ${fsec === i ? "act" : secOk[i] && fsec !== i ? "done" : ""}`}
                  onClick={() => setFsec(i)}>
                  {secOk[i] && fsec !== i ? "✓ " : ""}{i + 1}. {s}
                </button>
              ))}
            </div>

            <div className="card">
              <div style={{ marginBottom: 22 }}>
                <h2 className="sf ch2">
                  <span className="cnum">{fsec + 1}</span>
                  {STEPS[fsec]}
                </h2>
                <p className="csub">{SEC_SUBTITLES[fsec]}</p>
              </div>
              {SECS[fsec]}
            </div>

            <div className="nav">
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {fsec > 0 && <button className="btn btn-s" onClick={() => setFsec((p) => p - 1)}>← 上一项</button>}
                {fsec < 4 && <button className="btn btn-p" onClick={() => setFsec((p) => p + 1)}>下一项 →</button>}
              </div>
              <button className="btn btn-p" disabled={!canGen} onClick={() => setAStep(1)}
                title={!canGen ? "请至少填写姓名和在一起日期" : ""}>
                {canGen ? "进入生成配置 →" : "请先填写必填项 *"}
              </button>
            </div>
          </>
        )}

        {/* ── STEP 1: CONFIG ── */}
        {aStep === 1 && (
          <>
            <div className="card">
              <div style={{ marginBottom: 20 }}>
                <h2 className="sf ch2">选择文案风格</h2>
                <p className="csub">选一种最像你们故事气质的表达方式</p>
              </div>
              <div className="sty-grid">
                {STYLES.map((s) => (
                  <div key={s.id} className={`sty ${style === s.id ? "on" : ""}`} onClick={() => setStyle(s.id)}>
                    <div className="em">{s.em}</div>
                    <div className="nm">{s.nm}</div>
                    <div className="ds">{s.ds}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div style={{ marginBottom: 16 }}>
                <h2 className="sf ch2">每章字数</h2>
                <p className="csub">婚礼大屏展示选精简，相册纪念册选详细</p>
              </div>
              <div className="pill-row">
                {LENGTHS.map((l) => (
                  <button key={l.id} className={`pill ${length === l.id ? "on" : ""}`} onClick={() => setLength(l.id)}>
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {error && <div className="err">⚠️ {error}</div>}

            {!genning ? (
              <div className="nav">
                <button className="btn btn-s" onClick={() => setAStep(0)}>← 返回修改</button>
                <button className="btn btn-p" onClick={genAll}>✨ 开始生成10章故事</button>
              </div>
            ) : (
              <div className="card gen-ov">
                <div className="sring" />
                <h3 className="sf">正在为你们写下这段故事……</h3>
                <p>第 {prog} / {CHAPTERS.length} 章：{prog > 0 ? `《${CHAPTERS[prog - 1]?.title}》` : "准备中"}</p>
                <div className="pbar">
                  <div className="pfill" style={{ width: `${(prog / CHAPTERS.length) * 100}%` }} />
                </div>
              </div>
            )}
          </>
        )}

        {/* ── STEP 2: OUTPUT ── */}
        {aStep === 2 && (
          <div ref={outRef}>
            <div className="out-meta">
              <div>
                <h2 className="sf">{form.nameA} &amp; {form.nameB} 的故事</h2>
                <small>
                  {STYLES.find((s) => s.id === style)?.nm} · {LENGTHS.find((l) => l.id === length)?.label} · 共10章
                </small>
              </div>
              <button className="btn btn-s" style={{ fontSize: ".7rem" }} onClick={() => setAStep(1)}>
                ↺ 调整风格
              </button>
            </div>

            {CHAPTERS.map((ch) => (
              <div className="ch-card" key={ch.id}>
                <div className="ch-head">
                  <div className="ch-title">
                    <div className="ch-num">{ch.id}</div>
                    <div className="ch-name sf">{ch.icon} {ch.title}</div>
                  </div>
                  <div className="ch-acts">
                    {!editing[ch.id] && (
                      <>
                        <button className={`ico ${loading[ch.id] ? "spin" : ""}`} onClick={() => regen(ch)} title="重新生成">
                          {loading[ch.id] ? "⟳" : "↻"}
                        </button>
                        <button className="ico" onClick={() => startEdit(ch.id)} title="手动编辑">✏️</button>
                        <button className="ico" title="复制本章" onClick={async () => {
                          await navigator.clipboard.writeText(stories[ch.id] || "");
                          showToast(`《${ch.title}》已复制`);
                        }}>⎘</button>
                      </>
                    )}
                  </div>
                </div>
                <div className="ch-body">
                  {loading[ch.id] ? (
                    <>
                      <div className="skel" style={{ width: "88%" }} />
                      <div className="skel" style={{ width: "72%" }} />
                      <div className="skel" style={{ width: "80%" }} />
                    </>
                  ) : editing[ch.id] ? (
                    <>
                      <textarea className="ch-ta" value={draft[ch.id] || ""}
                        onChange={(e) => setDraft((d) => ({ ...d, [ch.id]: e.target.value }))} />
                      <div className="edit-acts">
                        <button className="btn btn-r" style={{ padding: "6px 15px", fontSize: ".73rem" }} onClick={() => saveEdit(ch.id)}>保存</button>
                        <button className="btn btn-s" style={{ padding: "6px 15px", fontSize: ".73rem" }} onClick={() => cancelEdit(ch.id)}>取消</button>
                      </div>
                    </>
                  ) : (
                    <p>{stories[ch.id] || "..."}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="exp-bar">
              <span>共 {CHAPTERS.length} 章故事已就绪</span>
              <div className="exp-btns">
                <button className="btn btn-s" style={{ padding: "8px 16px", fontSize: ".72rem" }} onClick={copyAll}>
                  📋 复制全部
                </button>
                <button className="btn btn-p" style={{ padding: "8px 16px", fontSize: ".72rem" }} onClick={dlTxt}>
                  ↓ 下载 TXT
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
