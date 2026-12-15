/* Ask Shreyon — a small on-page helper.
   Runs entirely in the visitor's browser. No cookies, no storage, nothing sent anywhere.
   The answer engine is behind Brain.answer(), so a server-backed brain can replace it later
   without touching the rest of this file. */
(function () {
  "use strict";

  var MAIL = '<a href="mailto:support@shreyon.com">support@shreyon.com</a>';

  /* ---------------------------------------------------------------- answers */
  /* k = words that point at this answer. Longer, rarer words score higher. */
  var KB = [
    { id: "greet", k: ["hi", "hello", "hey", "namaste", "good morning", "good evening"],
      a: "Hello. I can tell you about Shreyon and the three apps we are building.\n\nWhat would you like to know?" },

    { id: "thanks", k: ["thanks", "thank you", "thankyou", "great", "ok thanks"],
      a: "You are welcome. Anything else you would like to know?" },

    { id: "bye", k: ["bye", "goodbye", "see you"],
      a: "Thank you for visiting. If anything comes up later, write to " + MAIL + "." },

    { id: "about", k: ["shreyon", "about", "company", "who are you", "what do you do", "what is shreyon", "innovation"],
      a: "Shreyon is an innovation company from India.\n\nWe turn everyday needs into thoughtful products. Our first products are three mobile apps, for work, for family money and for daily devotion.\n\nAfter apps we plan technology services, online selling, and interior and home solutions." },

    { id: "legal", k: ["cin", "registered", "registration number", "legal name", "pvt ltd", "private limited", "incorporated", "office address", "where are you based", "location"],
      a: "Shreyon Private Limited is an Indian company registered with the Ministry of Corporate Affairs.\n\nCIN: U47912KL2026PTC108835\nRegistered office: 16/336/B, Pootheril House, Ayyampilly, Kochi, Ernakulam 682501, Kerala, India\n\nWe work online, with people anywhere in India." },

    { id: "products", k: ["apps", "products", "what are you building", "three apps", "list"],
      a: "Three apps, all in development:\n\n• SalesVayra — for sales teams and their managers\n• FinPilot — money for Indian households\n• Nityaradhya — daily Hindu practice\n\nAsk me about any one of them, or open its page from the menu." },

    { id: "salesvayra", k: ["salesvayra", "sales vayra", "sales app", "field sales", "salesman", "medical rep", "distributor", "dealer"],
      a: "SalesVayra gives a sales team one organised place for the working day.\n\nCustomers and their history, plans and visits, products and quotations, orders and collections, targets and performance, plus team work like expenses, attendance and leave.\n\nIt is shaped for different ways of selling: channel sales, medical representatives, showroom teams and general sales.\n\nStill being built. Not in any app store yet.\n\n<a href=\"/apps/salesvayra/\">Read the full page</a>" },

    { id: "finpilot", k: ["finpilot", "fin pilot", "money app", "household", "family money", "budget", "savings app", "personal finance"],
      a: "FinPilot is being built as a financial operating system for Indian households.\n\nPersonal is the first part: income and spending, loans and cards, emergency savings, insurance, assets and goals, and what deserves attention first.\n\nMy Work and Living World are planned to follow.\n\nStill being built. Not in any app store yet.\n\n<a href=\"/apps/finpilot/\">Read the full page</a>" },

    { id: "nityaradhya", k: ["nityaradhya", "nithyaradhya", "prayer", "hindu", "devotional", "temple", "panchang", "astrology", "puja", "scripture"],
      a: "Nityaradhya is a companion for daily Hindu practice.\n\nPrayers with meanings, scripture and continued reading, lessons about Hindu tradition, the Hindu calendar and panchang, temples across India, puja guides and traditional astrology.\n\nThe core experience is planned to work offline, in English, Malayalam, Tamil and Hindi.\n\nStill being built. Not in any app store yet.\n\n<a href=\"/apps/nityaradhya/\">Read the full page</a>" },

    { id: "launch", k: ["when", "launch", "release", "available", "download", "play store", "app store", "ready", "date", "live"],
      a: "None of the three apps is available yet. They are all still being built, and there is no download anywhere.\n\nWe are not giving launch dates, because we would rather be right than quick. When an app reaches the Play Store, the link will be on its page here and we will write about it on the blog.\n\nWrite to " + MAIL + " if you would like to be told when that happens." },

    { id: "price", k: ["price", "cost", "fee", "how much", "charge", "free", "subscription", "pricing"],
      a: "Prices are not decided yet, because nothing is on sale yet.\n\nWhat we can say now: no ads in any of our apps, and we do not sell your information.\n\nFor anything more specific, write to " + MAIL + "." },

    { id: "contact", k: ["contact", "email", "reach", "write", "phone", "talk", "support", "help", "get in touch"],
      a: "Write to " + MAIL + ".\n\nA real person reads every mail. We reply as quickly as we can." },

    { id: "privacy", k: ["privacy", "data", "personal information", "sell my data", "tracking", "cookies", "safe", "security"],
      a: "Short version: no ads, and we do not sell your information or share it for advertising.\n\nThis website asks you for nothing. It has no sign-up, no forms and no cookies.\n\nEach app has its own policy:\n<a href=\"/privacy/\">Website privacy policy</a>\n<a href=\"/apps/salesvayra/privacy/\">SalesVayra</a> · <a href=\"/apps/finpilot/privacy/\">FinPilot</a> · <a href=\"/apps/nityaradhya/privacy/\">Nityaradhya</a>" },

    { id: "delete", k: ["delete", "remove my account", "erase", "close account", "forget me", "deletion"],
      a: "You can ask us to delete your account and everything in it, even without having the app installed.\n\nEmail " + MAIL + " with \"Delete my data\" in the subject. We confirm within 7 days and delete within 30.\n\n<a href=\"/data-deletion/\">Full steps</a>" },

    { id: "terms", k: ["terms", "conditions", "legal terms", "rules", "copyright"],
      a: "Our <a href=\"/terms/\">terms of use</a> cover this website. Each app will have its own terms shown inside the app and on its store page." },

    { id: "blog", k: ["blog", "news", "updates", "latest", "post", "article"],
      a: "We write on the <a href=\"/blog/\">blog</a> when there is something real to say — what we are building, what we got wrong and what we learned. Not often." },

    { id: "jobs", k: ["job", "jobs", "career", "hiring", "vacancy", "work with you", "internship", "apply", "resume"],
      a: "Nothing is advertised at the moment. We are very small.\n\nIf you would like to be remembered when that changes, write to " + MAIL + " and tell us what you do." },

    { id: "business", k: ["invest", "investor", "partner", "partnership", "collaborate", "business", "funding", "proposal", "work together"],
      a: "For anything on investment, partnership or working together, write to " + MAIL + " and it will reach the founder directly." },

    { id: "founder", k: ["founder", "who started", "owner", "ceo", "director", "team", "how many people"],
      a: "Shreyon is a very small, founder-led company in India. For anything you would like to ask directly, write to " + MAIL + "." },

    { id: "offline", k: ["offline", "internet", "network", "without internet", "data connection"],
      a: "Nityaradhya is being built so the core experience works without an internet connection.\n\nFor SalesVayra and FinPilot, offline behaviour is part of what we are still building. Nothing is confirmed yet." },

    { id: "ads", k: ["ads", "advertisement", "advertising", "commission", "sponsored"],
      a: "No ads in any of our apps.\n\nFor FinPilot we go further: no commissions. We are not paid by any bank or insurance company to show you anything." }
  ];

  /* Questions the helper must refuse, however they are asked. */
  var GUARDS = [
    { k: ["should i invest", "which fund", "mutual fund", "stock", "share market", "best investment", "how much should i save",
          "which insurance", "which policy", "should i buy", "loan advice", "financial advice", "tax advice", "where to invest"],
      a: "I cannot give financial advice, and neither will our apps.\n\nFinPilot is being built to help a family see its own money clearly and decide for itself. It will not recommend products, and we take no commission from anyone.\n\nFor money decisions, please speak to a qualified adviser you trust." },
    { k: ["medical", "doctor", "diagnosis", "medicine", "legal advice", "lawyer", "court case", "sue"],
      a: "That is outside anything I can help with. I only know about Shreyon and the apps we are building.\n\nPlease speak to a qualified professional." }
  ];

  var MISS = "I do not know that one — I only know about Shreyon and the apps we are building.\n\nFor anything else, write to " + MAIL + " and a person will answer you.";

  var CHIPS = ["What is Shreyon?", "Tell me about FinPilot", "When do the apps launch?", "How do I contact you?"];

  /* ---------------------------------------------------------------- matching */
  function norm(s) {
    return (" " + String(s).toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ") + " ");
  }

  function score(q, keys) {
    var total = 0;
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (q.indexOf(" " + key + " ") !== -1 || q.indexOf(" " + key) !== -1 && key.indexOf(" ") !== -1) {
        total += key.length >= 7 ? 5 : key.indexOf(" ") !== -1 ? 4 : key.length >= 5 ? 3 : 2;
      }
    }
    return total;
  }

  function localAnswer(text) {
    var q = norm(text);
    if (q.trim().length === 0) return MISS;

    for (var g = 0; g < GUARDS.length; g++) {
      if (score(q, GUARDS[g].k) > 0) return GUARDS[g].a;
    }

    var best = null, bestScore = 0;
    for (var i = 0; i < KB.length; i++) {
      var s = score(q, KB[i].k);
      if (s > bestScore) { bestScore = s; best = KB[i]; }
    }
    return bestScore >= 2 && best ? best.a : MISS;
  }

  /* Swap this for a server call later; everything below stays as it is. */
  var Brain = { answer: function (text) { return Promise.resolve(localAnswer(text)); } };

  /* ------------------------------------------------------------------- view */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function build() {
    var launch = el("button", "sh-launch");
    launch.type = "button";
    launch.setAttribute("aria-label", "Open the Shreyon help box");
    launch.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/></svg><span>Ask Shreyon</span>';

    var panel = el("div", "sh-panel");
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Ask Shreyon");
    panel.innerHTML =
      '<div class="sh-head">' +
        '<div><h2>Ask Shreyon</h2><p>An automated helper, not a person</p></div>' +
        '<button class="sh-x" type="button" aria-label="Close the help box">&times;</button>' +
      '</div>' +
      '<div class="sh-log" role="log" aria-live="polite"></div>' +
      '<div class="sh-chips"></div>' +
      '<form class="sh-form"><input type="text" autocomplete="off" placeholder="Type your question" aria-label="Your question"><button type="submit">Send</button></form>' +
      '<p class="sh-foot">This box runs in your browser. Nothing you type is stored or sent anywhere. For a real answer from a person, write to support@shreyon.com.</p>';

    document.body.appendChild(launch);
    document.body.appendChild(panel);

    var log = panel.querySelector(".sh-log"),
        chips = panel.querySelector(".sh-chips"),
        form = panel.querySelector(".sh-form"),
        input = form.querySelector("input"),
        closeBtn = panel.querySelector(".sh-x");

    function say(cls, html) {
      var m = el("div", "sh-msg " + cls, html);
      log.appendChild(m);
      log.scrollTop = log.scrollHeight;
    }

    function ask(text) {
      var t = String(text || "").trim();
      if (!t) return;
      say("sh-you", t.replace(/</g, "&lt;"));
      input.value = "";
      chips.innerHTML = "";
      Brain.answer(t).then(function (a) { say("sh-bot", a); });
    }

    CHIPS.forEach(function (c) {
      var b = el("button", null, c);
      b.type = "button";
      b.addEventListener("click", function () { ask(c); });
      chips.appendChild(b);
    });

    form.addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); });

    function open() {
      panel.hidden = false;
      launch.hidden = true;
      if (!log.children.length) {
        say("sh-bot", "Hello. I am a small automated helper on the Shreyon website.\n\nI can tell you about the company and the three apps we are building. Pick a question below or type your own.");
      }
      input.focus();
    }
    function close() { panel.hidden = true; launch.hidden = false; launch.focus(); }

    launch.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) close();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
