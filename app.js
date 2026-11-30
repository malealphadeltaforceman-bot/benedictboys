/* The Benedict Boys — language, mailto drafts, and the unwired launch list. */
(function () {
  const I18N = {
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.episodes": "Episodes",
      "nav.guest": "Be a guest",
      "nav.contact": "Contact",
      "hero.kicker": "Pensacola · Germany · Tokyo",
      "hero.tagline": "Signals from the twilight zone.",
      "hero.lede": "Three hosts. Any two can sit down and record. Guests join when the chair is set. The skills are built in Pensacola, then carried out into the world.",
      "hero.listen": "Listen — coming soon",
      "hero.guest": "Be a guest",
      "sub.label": "Subscribe on",
      "sub.apple": "Apple Podcasts",
      "sub.spotify": "Spotify",
      "sub.youtube": "YouTube",
      "home.mission.kicker": "The testbed",
      "home.mission.title": "Build it in Pensacola. Carry it out.",
      "home.mission.b": "Pensacola is the twilight-zone testbed: where David, Julian, and Johnny build their skills and knowledge, then take that work abroad, meet people, and gradually bring them into the fold. Any two of the three can record on schedule. A guest joins when one is arranged. The compass is unchanged: harmony with the world, not destruction.",
      "route.pcola.who": "Johnny",
      "route.pcola.t": "Pensacola",
      "route.pcola.b": "The twilight-zone testbed. David and Julian met here. Johnny stays, and keeps the home table.",
      "route.de.who": "Julian",
      "route.de.t": "Wiesbaden, Germany",
      "route.de.b": "Julian is based in Wiesbaden, Germany. He and David met in Pensacola. Once David is in Tokyo, the two of them are both abroad.",
      "route.tyo.who": "David",
      "route.tyo.t": "Tokyo",
      "route.tyo.b": "David is heading here.",
      "home.formats.kicker": "How we tape",
      "home.formats.title": "Three shapes a conversation can take",
      "home.f1.t": "Interview",
      "home.f1.b": "A long talk. We listen first. We do not ask for a lecture.",
      "home.f2.t": "Field episode",
      "home.f2.b": "Tape from a street, a workshop, a quiet room — including Tokyo.",
      "home.f3.t": "Science deep-dive",
      "home.f3.b": "Plain language first, then the real terms. Both are a kind of respect.",
      "home.hosts.kicker": "The table",
      "home.hosts.title": "Three hosts",
      "home.hosts.note": "Produced by Mirai Productions LLC, a Florida company owned by David Patchanian.",
      "host.role": "Host",
      "host.david": "He brings the international guests. He and Julian met in Pensacola. He is heading to Tokyo. Founder of Chance Robotics LLC. Photo to come.",
      "host.julian": "The medicine voice of the show. Based in Wiesbaden, Hesse, Germany, he works with Helios Kliniken and has medical training through Carl Remigius Medical School. He and David met in Pensacola. He is the Germany stop on the route.",
      "host.johnny": "The robotics and engineering voice, based in Pensacola. A robotics design engineer with a B.S. in electrical engineering, he worked at IHMC on FastRunner, a DARPA-funded, ostrich-inspired running robot, and later spent about four years at Boardwalk Robotics on 3D design studies for the Nadia humanoid. He designed passive exoskeletons and is a co-inventor on two U.S. patents. He keeps the home base of the testbed, and episode 2 is his deep dive.",
      "host.more": "More about the show",
      "home.eps.kicker": "Coming soon",
      "home.eps.title": "The first three",
      "ep1.kicker": "Episode 1 · Coming soon",
      "ep1.t": "The pilot",
      "ep1.b": "David and Julian open the show on ground they both know: extreme sports, medicine, and technology innovation.",
      "ep2.kicker": "Episode 2 · Coming soon",
      "ep2.t": "Johnny leads",
      "ep2.b": "Host. A robotics deep dive from Johnny C. Godowski, possibly with some biblical archaeology too.",
      "ep3.kicker": "Episode 3 · Coming soon",
      "ep3.t": "Guest to be announced",
      "ep3.b": "A guest from Tokyo. David will meet them and invite them. The name comes later.",
      "eps.soon": "Coming soon",
      "eps.kicker": "Episodes",
      "eps.title": "Nothing to press yet.",
      "eps.lede": "Three episodes are planned. None have been recorded, so there are no dates and no listen links. When the audio exists, it will live here.",
      "notify.kicker": "Launch list",
      "notify.title": "Hear it first.",
      "notify.b": "The list is not wired up yet. We do not save or send anything you type.",
      "notify.email": "Email",
      "notify.send": "Notify me",
      "notify.status": "Not wired up yet. Your address was not saved or sent.",
      "home.cta.title": "Pull up a chair.",
      "home.cta.b": "The first three episodes are coming soon. If you have a story that belongs at this table, or you only want to say hello, write to us.",
      "about.kicker": "About",
      "about.title": "Signals from the twilight zone.",
      "about.lead": "Three hosts. A testbed in Pensacola. A table that travels. David and Julian met there. Julian is based in Wiesbaden, Germany. Johnny stays. David heads to Tokyo.",
      "about.mission": "Build the skills and the knowledge in Pensacola, then take them abroad, meet people, and gradually bring them into the fold. Any two hosts can record on schedule. Guests join when arranged. The compass does not move: humanity’s harmony with all of creation, not destruction.",
      "about.produce": "The show is produced by Mirai Productions LLC, a Florida company owned by David Patchanian. The hosts are David Patchanian, Julian Comprix, and Johnny C. Godowski.",
      "about.name.t": "Why “The Benedict Boys”?",
      "about.name.b": "[placeholder — the team will write the origin of the name here.]",
      "about.tokyo.t": "Tokyo",
      "about.tokyo.b": "David is heading to Tokyo, to open an international guest culture with new friends in Japan. Julian is already abroad, in Wiesbaden, Germany. Johnny keeps Pensacola. Some episodes will be recorded in the field: a workshop, a street, a quiet room.",
      "about.jp": "A native speaker will review every public Japanese line before we treat it as final. Drafts on this site are marked as such.",
      "about.david": "Host. He and Julian met in Pensacola. Founder of Chance Robotics. He is heading to Tokyo.",
      "about.johnny": "Johnny C. Godowski is the robotics and engineering voice of the show, and he keeps Pensacola, the home base of the testbed. A robotics design engineer with a B.S. in electrical engineering and further study in mechanical and civil engineering, he spent years at the Florida Institute for Human and Machine Cognition on FastRunner, a DARPA-funded, ostrich-inspired running robot. The project was featured three times on the Discovery Channel and on FOX’s Nature Knows Best. He built a hand tool for the Atlas humanoid on IHMC’s DARPA Robotics Challenge team, and he is a co-inventor of the FastRunner Limb Articulation System (US 9,283,673, assigned to IHMC). He designed passive exoskeletons, including a self-locking knee and an Achilles linkage, and a prototype was worn and demonstrated by a veteran with Segs4Vets. In 2011 that work made him a Final Four finalist for the Cade Prize for Innovation and Invention. He is also a co-inventor of the Vestibular Dynamic Inclinometer (US 9,524,268, assigned to the UF Research Foundation). About four years at Boardwalk Robotics, an IHMC spin-off, went to 3D design studies for the Nadia humanoid. Earlier he was a supervisory design and drafting intern at McDonnell Douglas Astronautics on a rocket project, did architectural 3D modeling at the University of Florida, and became a licensed private pilot. He is now in CNC machining and welding and fabrication at Pensacola State College, the first student in its Operation Next program, and a research mentor with Xobotix Technologies. What he brings to the microphone is bio-inspired, elastic-wave robotics: exoskeletons that help people walk, flapping-flight aircraft, extreme-sports gear, legged vehicles, disaster-relief humanoids, and missions in space. He loves teaching and public speaking, which is why episode 2 is his robotics deep dive.",
      "guest.kicker": "Be a guest",
      "guest.title": "Bring the thing that took you years.",
      "guest.lead": "Makers, scientists, teachers, musicians, and people who learned something slowly. English, Japanese, or both.",
      "guest.body": "A conversation, not a lecture. We will send a one-page sheet, a short questionnaire, and — after an attorney reviews it — a recording release. You will see a cut that features you, on a timetable we agree in writing.",
      "guest.note": "This form does not use a server. It opens a draft in your mail app to hello@thebenedictboys.com. That inbox opens when the domain is registered. If a draft fails, write to the host who invited you.",
      "guest.expect": "What to expect",
      "guest.m1": "A published interview is typically 45–70 minutes.",
      "guest.m2": "Remote or in person.",
      "guest.m3": "Please record a local backup if you can.",
      "guest.m4": "No surprise video if we agreed to audio only.",
      "guest.jp.t": "日本語でもどうぞ",
      "guest.jp.b": "ゲストのご相談は日本語で書いていただいて構いません。公開する日本語は、ネイティブの確認を経てから使います。",
      "guest.ep2.t": "How a guest fits",
      "guest.ep2.b": "Any two of the three hosts can record. A guest joins when one is arranged. Episode 2 is a host conversation: Johnny leads a robotics deep dive. The Tokyo guest for episode 3 is still to be announced.",
      "contact.kicker": "Contact",
      "contact.title": "Write it in your own mail app.",
      "contact.lead": "A public inbox opens with the domain. Until then, this form only composes a draft. Nothing is stored on a server.",
      "contact.address": "Intended address: hello@thebenedictboys.com. Intended site: thebenedictboys.com. Both wait on funding and a domain registration. This GitHub Pages edition is the temporary home.",
      "contact.news.t": "Newsletter",
      "contact.news.b": "A real list opens after funding. We will not buy one. To reach a person now, use the form and choose Newsletter interest. The box on this page is not that list.",
      "contact.social.t": "Show handles",
      "contact.social.b": "Still being claimed. Prefer @thebenedictboys. On YouTube, @TheBenedictBoys is taken.",
      "contact.hosts": "Hosts",
      "form.send": "Open email draft",
      "form.reset": "Clear",
      "notfound.kicker": "404",
      "notfound.title": "This page missed the table.",
      "notfound.back": "Back to the show",
      "footer.place": "Pensacola · Germany · Tokyo",
      "footer.rss": "RSS",
      "footer.yt": "On YouTube, @TheBenedictBoys is taken. Other show handles are still being claimed.",
      "footer.fine": "Produced by Mirai Productions LLC, a Florida company owned by David Patchanian. Hosted by David Patchanian, Julian Comprix, and Johnny C. Godowski. Why “The Benedict Boys”? [placeholder — the team will write the origin of the name here.] Japanese copy is a draft for native review. Temporary site on GitHub Pages; intended domain thebenedictboys.com after funding.",
      "jp.banner": "Japanese text on this site is a draft awaiting native review (要ネイティブ確認)."
    },
    ja: {
      "nav.home": "ホーム",
      "nav.about": "番組について",
      "nav.episodes": "エピソード",
      "nav.guest": "ゲストになる",
      "nav.contact": "連絡",
      "hero.kicker": "ペンサコーラ · ドイツ · 東京",
      "hero.tagline": "トワイライトゾーンからの合図。",
      "hero.lede": "ホストは三人。いつでも二人で録れる。ゲストは、席が決まってから加わる。技はペンサコーラで築き、それから世界へ運ぶ。",
      "hero.listen": "聴く — まもなく",
      "hero.guest": "ゲストになる",
      "sub.label": "登録",
      "sub.apple": "Apple Podcasts",
      "sub.spotify": "Spotify",
      "sub.youtube": "YouTube",
      "home.mission.kicker": "実験場",
      "home.mission.title": "ペンサコーラで鍛え、外へ運ぶ。",
      "home.mission.b": "ペンサコーラはトワイライトゾーンの実験場です。David、Julian、Johnny がここで技と知識を築き、それを海外へ運び、人に会い、少しずつ輪に招き入れます。三人のうち、いつでも二人で収録できます。ゲストは、手配ができてから参加します。羅針盤は変わりません。世界との調和であって、破壊ではない。",
      "route.pcola.who": "Johnny",
      "route.pcola.t": "ペンサコーラ",
      "route.pcola.b": "トワイライトゾーンの実験場。David と Julian はここで出会いました。Johnny は残り、ホームのテーブルを守ります。",
      "route.de.who": "Julian",
      "route.de.t": "ヴィースバーデン、ドイツ",
      "route.de.b": "Julian の拠点は、ドイツのヴィースバーデンです。David とはペンサコーラで出会いました。David が東京に向かうと、この二人はどちらも海外にいます。",
      "route.tyo.who": "David",
      "route.tyo.t": "東京",
      "route.tyo.b": "David はここへ向かいます。",
      "home.formats.kicker": "録り方",
      "home.formats.title": "対話の、三つの形",
      "home.f1.t": "インタビュー",
      "home.f1.b": "長い対話。まず耳をすませます。講演はお願いしません。",
      "home.f2.t": "フィールド",
      "home.f2.b": "街、工房、静かな部屋の音。東京からの録音も含みます。",
      "home.f3.t": "科学の深掘り",
      "home.f3.b": "まず日常の言葉で、それから正確な言葉で。どちらも敬意です。",
      "home.hosts.kicker": "テーブル",
      "home.hosts.title": "三人のホスト",
      "home.hosts.note": "制作は、David Patchanian が所有するフロリダ州の会社、ミライ・プロダクションズ LLC です。",
      "host.role": "ホスト",
      "host.david": "国際的なゲストを迎えます。Julian とはペンサコーラで出会いました。東京へ向かいます。Chance Robotics LLC の創業者。写真はこれから。",
      "host.julian": "番組の医学の声。ドイツ、ヘッセン州ヴィースバーデンを拠点に、Helios Kliniken に関わり、Carl Remigius Medical School で医学の訓練を受けています。David とはペンサコーラで出会いました。旅路では、ドイツの停留所です。",
      "host.johnny": "番組のロボティクスと工学の声。拠点はペンサコーラ。電気工学の学士を持つロボティクス設計エンジニアです。フロリダ人間・機械認知研究所（IHMC）では、ダチョウに着想を得た走行ロボットで、DARPA の資金による FastRunner に取り組み、その後 IHMC 発の Boardwalk Robotics で約4年、人型ロボット Nadia の3D設計研究に携わりました。パッシブ型外骨格を設計し、米国特許2件の共同発明者です。実験場の拠点を守り、第2回はその深掘りです。",
      "host.more": "番組について、もっと",
      "home.eps.kicker": "まもなく",
      "home.eps.title": "最初の三回",
      "ep1.kicker": "第1回 · まもなく",
      "ep1.t": "パイロット",
      "ep1.b": "David と Julian が、二人がよく知る場所から番組を開きます。エクストリームスポーツ、医学、そして技術のイノベーション。",
      "ep2.kicker": "第2回 · まもなく",
      "ep2.t": "Johnny が導く",
      "ep2.b": "ホスト。ジョニー・C・ゴドウスキーによるロボティクスの深掘り。聖書考古学の話題も、もしかすると含まれます。",
      "ep3.kicker": "第3回 · まもなく",
      "ep3.t": "ゲストは後日発表",
      "ep3.b": "東京からのゲスト。David が会い、招きます。名前はこれから。",
      "eps.soon": "まもなく",
      "eps.kicker": "エピソード",
      "eps.title": "まだ、再生するものはありません。",
      "eps.lede": "三つのエピソードは決まっています。まだ録音はないので、日付も聴取リンクもありません。音声ができたら、ここに置きます。",
      "notify.kicker": "公開のお知らせ",
      "notify.title": "最初に聴く。",
      "notify.b": "このリストはまだ接続されていません。入力したものは保存も送信もしません。",
      "notify.email": "メール",
      "notify.send": "知らせてほしい",
      "notify.status": "まだ接続されていません。アドレスは保存も送信もされていません。",
      "home.cta.title": "席をどうぞ。",
      "home.cta.b": "最初の三回は、まもなくです。このテーブルにふさわしい話がある方も、ただ挨拶をしたい方も、書いてください。",
      "about.kicker": "番組について",
      "about.title": "トワイライトゾーンからの合図。",
      "about.lead": "ホストは三人。実験場はペンサコーラ。テーブルは旅をします。David と Julian はそこで出会いました。Julian はドイツのヴィースバーデンを拠点にし、Johnny は残り、David は東京へ向かいます。",
      "about.mission": "技と知識はペンサコーラで築き、それから海外へ運び、人に会い、少しずつ輪に招き入れます。ホストはいつでも二人で収録できます。ゲストは、手配ができてから加わります。羅針盤は動きません。創造のすべてとの調和であって、破壊ではない。",
      "about.produce": "制作は、David Patchanian が所有するフロリダ州の会社、ミライ・プロダクションズ LLC。ホストは David Patchanian、ジュリアン・コンプリックス、ジョニー・C・ゴドウスキー。",
      "about.name.t": "なぜ “The Benedict Boys”？",
      "about.name.b": "[プレースホルダ — 名前の由来は、チームがここに書きます。]",
      "about.tokyo.t": "東京",
      "about.tokyo.b": "David は東京へ向かい、日本の新しい友人とともに、国際的なゲストの文化を開きます。Julian はすでに海外、ドイツのヴィースバーデンにいます。Johnny はペンサコーラを守ります。一部の回は現場で録ります。工房、街、静かな部屋。",
      "about.jp": "公開する日本語は、ネイティブの確認を経てから最終版にします。このサイトの草案には、その旨を記しています。",
      "about.david": "ホスト。Julian とはペンサコーラで出会いました。Chance Robotics の創業者。東京へ向かいます。",
      "about.johnny": "ジョニー・C・ゴドウスキーは、番組のロボティクスと工学の声です。ペンサコーラに残り、実験場の拠点を守ります。電気工学の学士に加え、機械工学と土木工学を長く学んだロボティクス設計エンジニアです。フロリダ人間・機械認知研究所（IHMC）では何年も、ダチョウに着想を得た走行ロボット、DARPA の資金による FastRunner に取り組みました。この計画はディスカバリー・チャンネルで3回、FOX の Nature Knows Best で紹介されました。IHMC の DARPA ロボティクス・チャレンジのチームでは、人型ロボット Atlas のための手工具を作りました。FastRunner Limb Articulation System（米国特許第9,283,673号、権利者は IHMC）の共同発明者です。パッシブ型外骨格も設計し、セルフロック式の膝やアキレス腱のリンク機構などを含みます。試作は Segs4Vets の退役軍人が装着して実演しました。2011年、その仕事で Cade Prize for Innovation and Invention の最終候補（Final Four）になりました。前庭動的傾斜計 Vestibular Dynamic Inclinometer（米国特許第9,524,268号、権利者は UF Research Foundation）の共同発明者でもあります。IHMC から生まれた Boardwalk Robotics では約4年、人型ロボット Nadia の3D設計研究に取り組みました。それ以前は、マクドネル・ダグラス・アストロノーティクスでロケット計画の設計・製図の監督インターンをし、フロリダ大学で建築の3Dモデリングに携わり、自家用操縦士の免許を持っています。いまはペンサコーラ州立大学で CNC 加工と溶接・加工を学び、同校 Operation Next プログラムの最初の学生です。Xobotix Technologies では研究メンターを務めています。マイクの前に置くのは、生物に着想を得た弾性波ロボティクスです。歩行を助ける外骨格、羽ばたき飛行の機体、エクストリームスポーツの装備、脚式の乗り物、災害救助の人型ロボット、そして宇宙ミッション。教えることと講演を好み、第2回は彼が導くロボティクスの深掘りです。",
      "guest.kicker": "ゲストになる",
      "guest.title": "何年もかかって身につけたことを、持ってきてください。",
      "guest.lead": "つくる人、科学者、教師、音楽家、そして時間をかけて何かを学んだ人。英語、日本語、または両方で。",
      "guest.body": "講演ではなく、対話です。一枚の案内、短い質問票、そして弁護士の確認を経た録音の同意書をお送りします。あなたが映るカットは、書面で決めた日程で見ていただきます。",
      "guest.note": "このフォームはサーバーを使いません。お使いのメールアプリで、hello@thebenedictboys.com 宛の下書きを開きます。その受信箱は、ドメイン取得後に開きます。下書きが開かないときは、招待したホストに書いてください。",
      "guest.expect": "当日まで",
      "guest.m1": "公開するインタビューは、だいたい45〜70分です。",
      "guest.m2": "遠隔、または対面。",
      "guest.m3": "できれば、手元でも録音を残してください。",
      "guest.m4": "音声だけと決めたら、不意の映像はありません。",
      "guest.jp.t": "日本語でもどうぞ",
      "guest.jp.b": "ゲストのご相談は日本語で書いていただいて構いません。公開する日本語は、ネイティブの確認を経てから使います。",
      "guest.ep2.t": "ゲストの入り方",
      "guest.ep2.b": "三人のホストのうち、いつでも二人で収録できます。ゲストは、手配ができてから加わります。第2回はゲスト回ではありません。Johnny がロボティクスの深掘りを導きます。第3回の東京のゲストは、まだ発表されていません。",
      "contact.kicker": "連絡",
      "contact.title": "ご自身のメールアプリで、書いてください。",
      "contact.lead": "公開の受信箱は、ドメインと一緒に開きます。それまでは、このフォームは下書きを作るだけです。サーバーには何も残りません。",
      "contact.address": "予定のアドレスは hello@thebenedictboys.com。予定のサイトは thebenedictboys.com。どちらも、資金とドメイン登録を待っています。いまの居場所は、この GitHub Pages です。",
      "contact.news.t": "便り",
      "contact.news.b": "本物のリストは、資金のあとで開きます。リストは買いません。今すぐ人に届けるなら、上のフォームで「便りの希望」を選んでください。このページの箱は、そのリストではありません。",
      "contact.social.t": "番組のアカウント",
      "contact.social.b": "まだ取得の途中です。@thebenedictboys を優先します。YouTube の @TheBenedictBoys は、すでに使われています。",
      "contact.hosts": "ホスト",
      "form.send": "メール下書きを開く",
      "form.reset": "クリア",
      "notfound.kicker": "404",
      "notfound.title": "このページは、テーブルに着いていません。",
      "notfound.back": "番組に戻る",
      "footer.place": "ペンサコーラ · ドイツ · 東京",
      "footer.rss": "RSS",
      "footer.yt": "YouTube の @TheBenedictBoys は、すでに使われています。ほかの番組アカウントは、まだ取得の途中です。",
      "footer.fine": "制作は、David Patchanian が所有するフロリダ州の会社、ミライ・プロダクションズ LLC。ホストは David Patchanian、ジュリアン・コンプリックス、ジョニー・C・ゴドウスキー。なぜ “The Benedict Boys”？ [プレースホルダ — 名前の由来は、チームがここに書きます。] 日本語はネイティブ確認前の草案です。仮のサイトは GitHub Pages。予定ドメイン thebenedictboys.com は、資金のあと。",
      "jp.banner": "このサイトの日本語は草案です。ネイティブチェック待ちです（要ネイティブ確認）。"
    }
  };

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  function langNow() {
    return document.documentElement.lang === "ja" ? "ja" : "en";
  }

  function apply(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === "ja" ? "ja" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    const btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.textContent = lang === "ja" ? "EN" : "日本語";
      btn.setAttribute("aria-label", lang === "ja" ? "Switch to English" : "日本語に切り替える");
    }
    try { localStorage.setItem("bb-lang", lang); } catch (e) {}
  }

  const saved = (function () {
    try { return localStorage.getItem("bb-lang"); } catch (e) { return null; }
  })();
  apply(saved === "ja" ? "ja" : "en");

  const toggle = document.getElementById("lang-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      apply(langNow() === "ja" ? "en" : "ja");
    });
  }

  const header = document.querySelector("header.site");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const mailForm = document.getElementById("guest-form") || document.getElementById("contact-form");
  if (mailForm) {
    mailForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const data = new FormData(mailForm);
      const lines = [];
      data.forEach((value, key) => { lines.push(key + ": " + value); });
      const subject = mailForm.dataset.subject || "The Benedict Boys";
      const mailto = "mailto:hello@thebenedictboys.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = mailto;
    });
  }

  const notify = document.getElementById("notify-form");
  if (notify) {
    notify.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const status = notify.querySelector("[data-status]");
      if (status) {
        const dict = I18N[langNow()] || I18N.en;
        status.hidden = false;
        status.textContent = dict["notify.status"] || "";
      }
      notify.reset();
    });
  }
})();
