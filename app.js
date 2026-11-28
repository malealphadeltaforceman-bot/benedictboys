/* The Benedict Boys — language toggle + mailto forms */
(function () {
  const I18N = {
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.episodes": "Episodes",
      "nav.guest": "Be a guest",
      "nav.contact": "Contact",
      "hero.kicker": "An international podcast",
      "hero.tagline": "From the Gulf to Tokyo — conversations in harmony with the world.",
      "hero.lede": "Science, culture, creativity, and everyday life. Two friends, a table in Pensacola, and another opening in Tokyo. Curious, warm, smart, and playful.",
      "hero.listen": "Listen — coming soon",
      "hero.guest": "Be a guest",
      "home.formats.kicker": "How we broadcast",
      "home.formats.title": "Three shapes a conversation can take",
      "home.f1.t": "Interview",
      "home.f1.b": "A long, careful talk. We listen first. We do not ask for a lecture.",
      "home.f2.t": "Field episode",
      "home.f2.b": "Tape from a street, a workshop, a quiet room — including from Tokyo.",
      "home.f3.t": "Science deep-dive",
      "home.f3.b": "Plain language first, then the real terms. Both are signs of respect.",
      "home.hosts.kicker": "The table",
      "home.hosts.title": "The hosts",
      "home.hosts.note": "Produced by Mirai Productions LLC, a Florida company owned by David Patchanian.",
      "home.eps.kicker": "Coming soon",
      "home.eps.title": "The first three episodes",
      "home.ep1.t": "Episode 1 · The pilot",
      "home.ep2.t": "Episode 2 · Johnny Godowski",
      "home.ep3.t": "Episode 3 · Guest to be announced",
      "home.eps.more": "See the episodes",
      "eps.kicker": "Episodes",
      "eps.title": "Coming soon",
      "eps.lede": "The first three episodes are planned and coming soon. Nothing has been recorded yet, so this page has no dates or listen links.",
      "eps.soon": "Coming soon",
      "ep1.kicker": "Episode 1 · Coming soon",
      "ep1.t": "The pilot",
      "ep1.b": "David Patchanian and Julian Wiesbaden, on topics they both know well: extreme sports, medicine, and technology innovation.",
      "ep2.kicker": "Episode 2 · Coming soon",
      "ep2.t": "Johnny Godowski",
      "ep2.b": "Guest. An expert in robotics, possibly with some biblical archaeology topics too.",
      "ep3.kicker": "Episode 3 · Coming soon",
      "ep3.t": "Guest to be announced",
      "ep3.b": "A guest from Tokyo, whom David will meet and invite.",
      "guest.ep2.t": "Episode 2",
      "guest.ep2.b": "Johnny Godowski is the guest on episode 2. He is an expert in robotics, possibly with some biblical archaeology topics too.",
      "home.cta.title": "The table is being set",
      "home.cta.b": "The first three episodes are coming soon. If you have a story that belongs here, or you simply want to say hello, write to us.",
      "about.lead": "The Benedict Boys is a conversation show about the things worth paying attention to.",
      "guest.lead": "We are looking for makers, scientists, teachers, musicians, and people who have learned something slowly. English, Japanese, or both.",
      "contact.lead": "A public show inbox will open with the domain. Until then, this form composes an email in your own mail app — nothing is stored on our server.",
      "form.send": "Open email draft",
      "form.reset": "Clear",
      "jp.banner": "Japanese text on this site is a draft awaiting native review (要ネイティブ確認)."
    },
    ja: {
      "nav.home": "ホーム",
      "nav.about": "番組について",
      "nav.episodes": "エピソード",
      "nav.guest": "ゲスト希望",
      "nav.contact": "連絡先",
      "hero.kicker": "国際的なポッドキャスト",
      "hero.tagline": "メキシコ湾から東京へ。世界と調和する対話を。",
      "hero.lede": "科学、文化、創造、そして日々の暮らし。二人の友人、ペンサコーラのテーブル、そして東京に開かれるもうひとつのテーブル。好奇心があり、あたたかく、知的で、遊び心のある番組です。",
      "hero.listen": "聴取 — まもなく",
      "hero.guest": "ゲストを希望する",
      "home.formats.kicker": "放送のかたち",
      "home.formats.title": "対話の、三つの形",
      "home.f1.t": "インタビュー",
      "home.f1.b": "丁寧な長い対話。まず耳をすませます。講演はお願いしません。",
      "home.f2.t": "フィールド",
      "home.f2.b": "街、工房、静かな部屋の音。東京からの録音も含みます。",
      "home.f3.t": "科学の深掘り",
      "home.f3.b": "まず日常の言葉で、それから正確な言葉で。どちらも敬意です。",
      "home.hosts.kicker": "テーブル",
      "home.hosts.title": "ホスト",
      "home.hosts.note": "制作は、David Patchanian が所有するフロリダ州の会社、ミライ・プロダクションズ LLC です。",
      "home.eps.kicker": "まもなく",
      "home.eps.title": "最初の3回",
      "home.ep1.t": "第1回 · パイロット",
      "home.ep2.t": "第2回 · Johnny Godowski",
      "home.ep3.t": "第3回 · ゲストは後日発表",
      "home.eps.more": "エピソードを見る",
      "eps.kicker": "エピソード",
      "eps.title": "まもなく",
      "eps.lede": "最初の3回は決まっていて、まもなく公開です。まだ録音はないので、このページに日付も聴取リンクもありません。",
      "eps.soon": "まもなく",
      "ep1.kicker": "第1回 · まもなく",
      "ep1.t": "パイロット",
      "ep1.b": "David Patchanian と Julian Wiesbaden。二人がよく知る話題、エクストリームスポーツ、医学、そして技術のイノベーションについて。",
      "ep2.kicker": "第2回 · まもなく",
      "ep2.t": "Johnny Godowski",
      "ep2.b": "ゲスト。ロボティクスの専門家。聖書考古学の話題も、もしかすると含まれます。",
      "ep3.kicker": "第3回 · まもなく",
      "ep3.t": "ゲストは後日発表",
      "ep3.b": "東京からのゲスト。David が会い、招く予定です。",
      "guest.ep2.t": "第2回",
      "guest.ep2.b": "Johnny Godowski は第2回のゲストです。ロボティクスの専門家で、聖書考古学の話題も、もしかすると含まれます。",
      "home.cta.title": "いま、テーブルを整えています",
      "home.cta.b": "最初の3回は、まもなくです。このテーブルにふさわしい話をお持ちの方、また、ただのご挨拶も、どうぞ。",
      "about.lead": "「ザ・ベネディクト・ボーイズ」は、注意を向けるに値するものについて話す、対話の番組です。",
      "guest.lead": "ものづくりをする人、科学者、教師、音楽家、時間をかけて何かを学んできた人を探しています。英語、日本語、または両方で。",
      "contact.lead": "番組の公開メールアドレスは、ドメイン取得後に開設します。それまでは、このフォームがお使いのメールアプリで下書きを開きます。サーバーには保存されません。",
      "form.send": "メール下書きを開く",
      "form.reset": "クリア",
      "jp.banner": "このサイトの日本語は草案です。ネイティブチェック待ちです（要ネイティブ確認）。"
    }
  };

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  function apply(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === "ja" ? "ja" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = lang === "ja" ? "EN" : "日本語";
    btn && btn.setAttribute("aria-label", lang === "ja" ? "Switch to English" : "日本語に切り替える");
    try { localStorage.setItem("bb-lang", lang); } catch (e) {}
  }

  const saved = (function () {
    try { return localStorage.getItem("bb-lang"); } catch (e) { return null; }
  })();
  apply(saved === "ja" ? "ja" : "en");

  const btn = document.getElementById("lang-toggle");
  if (btn) {
    btn.addEventListener("click", function () {
      const next = document.documentElement.lang === "ja" ? "en" : "ja";
      apply(next);
    });
  }

  const form = document.getElementById("guest-form") || document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const data = new FormData(form);
      const lines = [];
      data.forEach((value, key) => { lines.push(key + ": " + value); });
      const subject = form.dataset.subject || "The Benedict Boys";
      const body = lines.join("\n");
      const mailto = "mailto:hello@thebenedictboys.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      window.location.href = mailto;
    });
  }
})();
