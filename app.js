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
      "route.pcola.t": "Pensacola",
      "route.pcola.b": "The twilight-zone testbed. David and Julian met here. Johnny stays, and keeps the home table.",
      "route.de.t": "Germany",
      "route.de.b": "Julian lives here. Once David is in Tokyo, the two of them are both abroad.",
      "route.tyo.t": "Tokyo",
      "route.tyo.b": "From 8 December 2026, David will be here for about 85 days. Where he goes after Tokyo is not decided.",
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
      "host.david": "He brings the international guests. He and Julian met in Pensacola. From 8 December 2026 he will be in Tokyo for about 85 days. Where he goes after Tokyo is not decided. Founder of Chance Robotics LLC. Photo to come.",
      "host.julian": "Lives in Germany. He and David met in Pensacola. A longer bio, and a photograph, are still to come.",
      "host.johnny": "A robot scientist: science, guests, and a deep well of knowledge and experience. He stays in Pensacola and keeps the home base of the testbed.",
      "host.more": "More about the show",
      "home.eps.kicker": "Coming soon",
      "home.eps.title": "The first three",
      "ep1.kicker": "Episode 1 · Coming soon",
      "ep1.t": "The pilot",
      "ep1.b": "David and Julian open the show on ground they both know: extreme sports, medicine, and technology innovation.",
      "ep2.kicker": "Episode 2 · Coming soon",
      "ep2.t": "Johnny leads",
      "ep2.b": "Host. A robotics deep dive from Johnny Godowski, possibly with some biblical archaeology too.",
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
      "about.lead": "Three hosts. A testbed in Pensacola. A table that travels. David and Julian met there. Julian lives in Germany. Johnny stays. David heads to Tokyo.",
      "about.mission": "Build the skills and the knowledge in Pensacola, then take them abroad, meet people, and gradually bring them into the fold. Any two hosts can record on schedule. Guests join when arranged. The compass does not move: humanity’s harmony with all of creation, not destruction.",
      "about.produce": "The show is produced by Mirai Productions LLC, a Florida company owned by David Patchanian. The hosts are David Patchanian, Julian Wiesbaden, and Johnny Godowski.",
      "about.name.t": "Why “The Benedict Boys”?",
      "about.name.b": "[placeholder — the team will write the origin of the name here.]",
      "about.tokyo.t": "Tokyo, from 8 December 2026",
      "about.tokyo.b": "From 8 December 2026 David will spend about 85 days in Tokyo, opening an international guest culture with new friends in Japan. Julian is already abroad, in Germany. Johnny keeps Pensacola. Where David goes after Tokyo is not decided. Some episodes will be recorded in the field: a workshop, a street, a quiet room.",
      "about.jp": "A native speaker will review every public Japanese line before we treat it as final. Drafts on this site are marked as such.",
      "about.david": "Host. He and Julian met in Pensacola. Founder of Chance Robotics. In Tokyo from 8 December 2026 for about 85 days. Where he goes after that is not decided.",
      "about.johnny": "Host. A robot scientist: knowledge, experience, and new guests. He stays in Pensacola, the home base of the testbed.",
      "about.photos": "Bios and photographs are placeholders until the team supplies them.",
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
      "footer.fine": "Produced by Mirai Productions LLC, a Florida company owned by David Patchanian. Hosted by David Patchanian, Julian Wiesbaden, and Johnny Godowski. Why “The Benedict Boys”? [placeholder — the team will write the origin of the name here.] Japanese copy is a draft for native review. Temporary site on GitHub Pages; intended domain thebenedictboys.com after funding.",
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
      "route.pcola.t": "ペンサコーラ",
      "route.pcola.b": "トワイライトゾーンの実験場。David と Julian はここで出会いました。Johnny は残り、ホームのテーブルを守ります。",
      "route.de.t": "ドイツ",
      "route.de.b": "Julian が暮らす場所。David が東京に着くと、この二人はどちらも海外にいます。",
      "route.tyo.t": "東京",
      "route.tyo.b": "2026年12月8日から約85日間、David がここにいます。東京のあと、次の場所はまだ決まっていません。",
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
      "host.david": "国際的なゲストを迎えます。Julian とはペンサコーラで出会いました。2026年12月8日から約85日間、東京にいます。東京のあと、次の場所はまだ決まっていません。Chance Robotics LLC の創業者。写真はこれから。",
      "host.julian": "ドイツに住んでいます。David とはペンサコーラで出会いました。より長い紹介と写真は、これから。",
      "host.johnny": "ロボットの科学者。科学とゲスト、そして深い知識と経験。ペンサコーラに残り、実験場の拠点を守ります。",
      "host.more": "番組について、もっと",
      "home.eps.kicker": "まもなく",
      "home.eps.title": "最初の三回",
      "ep1.kicker": "第1回 · まもなく",
      "ep1.t": "パイロット",
      "ep1.b": "David と Julian が、二人がよく知る場所から番組を開きます。エクストリームスポーツ、医学、そして技術のイノベーション。",
      "ep2.kicker": "第2回 · まもなく",
      "ep2.t": "Johnny が導く",
      "ep2.b": "ホスト。Johnny Godowski によるロボティクスの深掘り。聖書考古学の話題も、もしかすると含まれます。",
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
      "about.lead": "ホストは三人。実験場はペンサコーラ。テーブルは旅をします。David と Julian はそこで出会いました。Julian はドイツに住み、Johnny は残り、David は東京へ向かいます。",
      "about.mission": "技と知識はペンサコーラで築き、それから海外へ運び、人に会い、少しずつ輪に招き入れます。ホストはいつでも二人で収録できます。ゲストは、手配ができてから加わります。羅針盤は動きません。創造のすべてとの調和であって、破壊ではない。",
      "about.produce": "制作は、David Patchanian が所有するフロリダ州の会社、ミライ・プロダクションズ LLC。ホストは David Patchanian、Julian Wiesbaden、Johnny Godowski。",
      "about.name.t": "なぜ “The Benedict Boys”？",
      "about.name.b": "[プレースホルダ — 名前の由来は、チームがここに書きます。]",
      "about.tokyo.t": "東京、2026年12月8日から",
      "about.tokyo.b": "2026年12月8日から約85日間、David は東京にいて、日本の新しい友人とともに、国際的なゲストの文化を開きます。Julian はすでに海外、ドイツにいます。Johnny はペンサコーラを守ります。東京のあと、David の次の場所はまだ決まっていません。一部の回は現場で録ります。工房、街、静かな部屋。",
      "about.jp": "公開する日本語は、ネイティブの確認を経てから最終版にします。このサイトの草案には、その旨を記しています。",
      "about.david": "ホスト。Julian とはペンサコーラで出会いました。Chance Robotics の創業者。2026年12月8日から約85日間、東京にいます。そのあと、次の場所はまだ決まっていません。",
      "about.johnny": "ホスト。ロボットの科学者。知識と経験、そして新しいゲスト。ペンサコーラに残り、実験場の拠点を守ります。",
      "about.photos": "紹介文と写真は、チームが用意するまでの仮のものです。",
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
      "footer.fine": "制作は、David Patchanian が所有するフロリダ州の会社、ミライ・プロダクションズ LLC。ホストは David Patchanian、Julian Wiesbaden、Johnny Godowski。なぜ “The Benedict Boys”？ [プレースホルダ — 名前の由来は、チームがここに書きます。] 日本語はネイティブ確認前の草案です。仮のサイトは GitHub Pages。予定ドメイン thebenedictboys.com は、資金のあと。",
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
