/* The Benedict Boys — language, mailto drafts, and the unwired launch list. */
(function () {
  const I18N = {
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.episodes": "Episodes",
      "nav.guest": "Be a guest",
      "nav.contact": "Contact",
      "hero.kicker": "Pensacola · Tokyo",
      "hero.tagline": "Two shores. One conversation worth staying for.",
      "hero.lede": "Science, culture, creativity, and the ordinary day. Two friends at a table in Pensacola, and another table opening in Tokyo. Curious, warm, smart, and a little playful.",
      "hero.listen": "Listen — coming soon",
      "hero.guest": "Be a guest",
      "sub.label": "Subscribe on",
      "sub.apple": "Apple Podcasts",
      "sub.spotify": "Spotify",
      "sub.youtube": "YouTube",
      "home.mission.kicker": "The compass",
      "home.mission.title": "Harmony, not destruction.",
      "home.mission.b": "A conversation show about the things worth a slow hour. Science, culture, creativity, and the texture of an ordinary day. Curious, warm, smart, and playful. The compass is simple: harmony with the world, not destruction. One table is in Pensacola. Another opens in Tokyo.",
      "home.formats.kicker": "How we tape",
      "home.formats.title": "Three shapes a conversation can take",
      "home.f1.t": "Interview",
      "home.f1.b": "A long talk. We listen first. We do not ask for a lecture.",
      "home.f2.t": "Field episode",
      "home.f2.b": "Tape from a street, a workshop, a quiet room — including Tokyo.",
      "home.f3.t": "Science deep-dive",
      "home.f3.b": "Plain language first, then the real terms. Both are a kind of respect.",
      "home.hosts.kicker": "The table",
      "home.hosts.title": "Two hosts",
      "home.hosts.note": "Produced by Mirai Productions LLC, a Florida company owned by David Patchanian.",
      "host.role": "Host",
      "host.david": "He brings the international guests. From 8 December 2026 he will be in Tokyo for about 85 days, opening the show’s guest culture with new friends in Japan. Founder of Chance Robotics LLC. Photo to come.",
      "host.julian": "A friend of David’s, at the table for the show.",
      "host.more": "More about the show",
      "home.eps.kicker": "Coming soon",
      "home.eps.title": "The first three",
      "ep1.kicker": "Episode 1 · Coming soon",
      "ep1.t": "The pilot",
      "ep1.b": "David and Julian open the show on ground they both know: extreme sports, medicine, and technology innovation.",
      "ep2.kicker": "Episode 2 · Coming soon",
      "ep2.t": "Johnny Godowski",
      "ep2.b": "Guest. An expert in robotics, possibly with some biblical archaeology too.",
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
      "about.title": "A show with a compass.",
      "about.lead": "The Benedict Boys sits down for the long version. Science, culture, creativity, and the texture of ordinary life — curious, warm, smart, and playful.",
      "about.mission": "The compass does not move: humanity’s harmony with all of creation, not destruction.",
      "about.produce": "The show is produced by Mirai Productions LLC, a Florida company owned by David Patchanian. The hosts are David Patchanian and Julian Wiesbaden. One table is in Pensacola, Florida. Another will open in Tokyo.",
      "about.name.t": "Why “The Benedict Boys”?",
      "about.name.b": "[placeholder — the team will write the origin of the name here.]",
      "about.tokyo.t": "Tokyo, from 8 December 2026",
      "about.tokyo.b": "David will spend about 85 days in Tokyo, opening an international guest culture with new friends in Japan. Some episodes will be recorded in the field: a workshop, a street, a quiet room.",
      "about.jp": "A native speaker will review every public Japanese line before we treat it as final. Drafts on this site are marked as such.",
      "about.david": "Host. Founder of Chance Robotics. In Tokyo from 8 December 2026 for about 85 days.",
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
      "guest.ep2.t": "Already in the chair",
      "guest.ep2.b": "Johnny Godowski is the guest on episode 2. He is an expert in robotics, possibly with some biblical archaeology too.",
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
      "footer.place": "Pensacola · Tokyo",
      "footer.rss": "RSS",
      "footer.yt": "On YouTube, @TheBenedictBoys is taken. Other show handles are still being claimed.",
      "footer.fine": "Produced by Mirai Productions LLC, a Florida company owned by David Patchanian. Hosted by David Patchanian and Julian Wiesbaden. Why “The Benedict Boys”? [placeholder — the team will write the origin of the name here.] Japanese copy is a draft for native review. Temporary site on GitHub Pages; intended domain thebenedictboys.com after funding.",
      "jp.banner": "Japanese text on this site is a draft awaiting native review (要ネイティブ確認)."
    },
    ja: {
      "nav.home": "ホーム",
      "nav.about": "番組について",
      "nav.episodes": "エピソード",
      "nav.guest": "ゲストになる",
      "nav.contact": "連絡",
      "hero.kicker": "ペンサコーラ · 東京",
      "hero.tagline": "二つの岸。長居したくなる、一つの対話。",
      "hero.lede": "科学、文化、創造、そして何でもない一日。ペンサコーラのテーブルに二人の友人。東京には、もう一つのテーブルが開きます。好奇心があり、あたたかく、知的で、少し遊び心がある。",
      "hero.listen": "聴く — まもなく",
      "hero.guest": "ゲストになる",
      "sub.label": "登録",
      "sub.apple": "Apple Podcasts",
      "sub.spotify": "Spotify",
      "sub.youtube": "YouTube",
      "home.mission.kicker": "羅針盤",
      "home.mission.title": "調和であって、破壊ではない。",
      "home.mission.b": "ゆっくり一時間を費やす価値のあるものについて話す、対話の番組です。科学、文化、創造、そして何でもない一日の手ざわり。好奇心があり、あたたかく、知的で、遊び心がある。羅針盤は単純です。世界との調和であって、破壊ではない。テーブルはペンサコーラに一つ。もう一つは東京に開きます。",
      "home.formats.kicker": "録り方",
      "home.formats.title": "対話の、三つの形",
      "home.f1.t": "インタビュー",
      "home.f1.b": "長い対話。まず耳をすませます。講演はお願いしません。",
      "home.f2.t": "フィールド",
      "home.f2.b": "街、工房、静かな部屋の音。東京からの録音も含みます。",
      "home.f3.t": "科学の深掘り",
      "home.f3.b": "まず日常の言葉で、それから正確な言葉で。どちらも敬意です。",
      "home.hosts.kicker": "テーブル",
      "home.hosts.title": "二人のホスト",
      "home.hosts.note": "制作は、David Patchanian が所有するフロリダ州の会社、ミライ・プロダクションズ LLC です。",
      "host.role": "ホスト",
      "host.david": "国際的なゲストを迎えます。2026年12月8日から約85日間東京にいて、日本の新しい友人とともに、番組のゲストの文化を開きます。Chance Robotics LLC の創業者。写真はこれから。",
      "host.julian": "David の友人。番組のテーブルに着きます。",
      "host.more": "番組について、もっと",
      "home.eps.kicker": "まもなく",
      "home.eps.title": "最初の三回",
      "ep1.kicker": "第1回 · まもなく",
      "ep1.t": "パイロット",
      "ep1.b": "David と Julian が、二人がよく知る場所から番組を開きます。エクストリームスポーツ、医学、そして技術のイノベーション。",
      "ep2.kicker": "第2回 · まもなく",
      "ep2.t": "Johnny Godowski",
      "ep2.b": "ゲスト。ロボティクスの専門家。聖書考古学の話題も、もしかすると含まれます。",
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
      "about.title": "羅針盤のある番組。",
      "about.lead": "ザ・ベネディクト・ボーイズは、長い話をするために座ります。科学、文化、創造、そして日常の手ざわり。好奇心があり、あたたかく、知的で、遊び心がある。",
      "about.mission": "羅針盤は動きません。創造のすべてとの調和であって、破壊ではない。",
      "about.produce": "制作は、David Patchanian が所有するフロリダ州の会社、ミライ・プロダクションズ LLC。ホストは David Patchanian と Julian Wiesbaden。テーブルはフロリダ州ペンサコーラに一つ。もう一つは東京に開きます。",
      "about.name.t": "なぜ “The Benedict Boys”？",
      "about.name.b": "[プレースホルダ — 名前の由来は、チームがここに書きます。]",
      "about.tokyo.t": "東京、2026年12月8日から",
      "about.tokyo.b": "David は約85日間東京にいて、日本の新しい友人とともに、国際的なゲストの文化を開きます。一部の回は現場で録ります。工房、街、静かな部屋。",
      "about.jp": "公開する日本語は、ネイティブの確認を経てから最終版にします。このサイトの草案には、その旨を記しています。",
      "about.david": "ホスト。Chance Robotics の創業者。2026年12月8日から約85日間、東京にいます。",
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
      "guest.ep2.t": "すでに席がある人",
      "guest.ep2.b": "Johnny Godowski は第2回のゲストです。ロボティクスの専門家で、聖書考古学の話題も、もしかすると含まれます。",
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
      "footer.place": "ペンサコーラ · 東京",
      "footer.rss": "RSS",
      "footer.yt": "YouTube の @TheBenedictBoys は、すでに使われています。ほかの番組アカウントは、まだ取得の途中です。",
      "footer.fine": "制作は、David Patchanian が所有するフロリダ州の会社、ミライ・プロダクションズ LLC。ホストは David Patchanian と Julian Wiesbaden。なぜ “The Benedict Boys”？ [プレースホルダ — 名前の由来は、チームがここに書きます。] 日本語はネイティブ確認前の草案です。仮のサイトは GitHub Pages。予定ドメイン thebenedictboys.com は、資金のあと。",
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
