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
      "hero.lede": "Science, culture, creativity, and everyday life. Three friends, a table in Pensacola, and another opening in Tokyo. Curious, warm, smart, and playful.",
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
      "home.hosts.title": "Three working roles",
      "home.hosts.note": "These are working roles, not a legal ownership claim. The formal agreement among the three, and between Mirai Productions and Chance Robotics, is still being written.",
      "home.cta.title": "The table is being set",
      "home.cta.b": "Episode one is ahead. If you have a story that belongs here, or you simply want to say hello, write to us.",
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
      "hero.lede": "科学、文化、創造、そして日々の暮らし。ペンサコーラのテーブルと、東京に開かれるもうひとつのテーブル。好奇心があり、あたたかく、知的で、遊び心のある番組です。",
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
      "home.hosts.title": "いま担っている、三つの役割",
      "home.hosts.note": "これらは、いま実際に担っている役割であり、法的な権利や出資の主張ではありません。三人のあいだ、およびミライ・プロダクションズとチャンス・ロボティクスのあいだの正式な合意は、まだこれから書かれます。",
      "home.cta.title": "いま、テーブルを整えています",
      "home.cta.b": "第1回はこれから。このテーブルにふさわしい話をお持ちの方、また、ただのご挨拶も、どうぞ。",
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
