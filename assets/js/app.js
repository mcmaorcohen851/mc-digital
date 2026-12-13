/* MC Digital — לוגיקת האתר: ניווט, אנימציות, פורטפוליו, טופס */
(function () {
  "use strict";

  /* =========================================================
   * הגדרות — עדכן כאן בלבד
   * ======================================================= */
  var WHATSAPP = "972548058710";
  var EMAIL = "mcmaorcohen851@gmail.com";
  // הטופס נשלח דרך FormSubmit (חינם, בלי חשבון) ישירות לאימייל.
  // בשליחה הראשונה FormSubmit שולח מייל אימות חד-פעמי — ללחוץ על הקישור שבו.
  var FORMSUBMIT_URL = "https://formsubmit.co/ajax/" + EMAIL;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
   * Preloader
   * ======================================================= */
  document.documentElement.classList.add("fx-loading");
  window.addEventListener("load", function () {
    setTimeout(function () {
      document.documentElement.classList.remove("fx-loading");
      document.documentElement.classList.add("fx-ready");
    }, 0);
  });
  // ביטחון: גם אם load מתעכב
  setTimeout(function () {
    document.documentElement.classList.remove("fx-loading");
    document.documentElement.classList.add("fx-ready");
  }, 3500);

  /* =========================================================
   * ניווט מובייל
   * ======================================================= */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") links.classList.remove("open");
    });
  }

  /* =========================================================
   * פס התקדמות גלילה
   * ======================================================= */
  var progress = document.querySelector(".fx-progress");
  if (progress) {
    window.addEventListener("scroll", function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    }, { passive: true });
  }

  /* =========================================================
   * זוהר עכבר
   * ======================================================= */
  var glow = document.querySelector(".fx-cursor");
  if (glow && !reduced) {
    var gx = 0, gy = 0, cx = 0, cy = 0, glowOn = false;
    document.addEventListener("pointermove", function (e) {
      gx = e.clientX; gy = e.clientY;
      if (!glowOn) { glow.classList.add("on"); glowOn = true; }
    });
    (function loop() {
      cx += (gx - cx) * 0.12; cy += (gy - cy) * 0.12;
      glow.style.transform = "translate(" + (cx - 260) + "px," + (cy - 260) + "px)";
      requestAnimationFrame(loop);
    })();
  }

  /* =========================================================
   * טקסט מתחלף (typewriter) בהירו
   * ======================================================= */
  var typeEl = document.getElementById("type-target");
  if (typeEl) {
    var PHRASES = [
      "אתרי תדמית שמוכרים",
      "אפליקציות מובייל",
      "חנויות אונליין",
      "קמפיינים ממומנים",
      "אוטומציות AI",
      "משחקים ומוצרים דיגיטליים"
    ];
    if (reduced) {
      typeEl.textContent = PHRASES[0];
    } else {
      var pi = 0, ci = 0, deleting = false;
      (function type() {
        var word = PHRASES[pi];
        typeEl.textContent = word.slice(0, ci);
        var delay = deleting ? 35 : 70;
        if (!deleting && ci === word.length) { delay = 1600; deleting = true; }
        else if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % PHRASES.length; delay = 350; }
        ci += deleting ? -1 : 1;
        setTimeout(type, delay);
      })();
    }
  }

  /* =========================================================
   * תיק עבודות — נתונים ורינדור
   * ======================================================= */
  var PROJECTS = [
    {
      id: "funky-music", size: "xl", isNew: true, home: true,
      name: "פאנקי מיוזיק — אתר לבית ספר למוזיקה",
      cat: "web", catLabel: "אתר תדמית",
      desc: "הירו מונפש עם תווים שזורמים לקצב, מסלולי לימוד לפי כלי וגיל, וקביעת שיעור ניסיון בלחיצה אחת. מהיר, נגיש ומוכן להעברה לוורדפרס.",
      img: "assets/img/new/funky-music.jpg",
      alt: "אתר פאנקי מיוזיק — עמוד הבית עם הכותרת 'שיעור אחד. בלי התחייבות.'"
    },
    {
      id: "funky-app", isNew: true, home: true,
      name: "פאנקי מיוזיק — אפליקציית ניהול לבית הספר",
      cat: "apps", catLabel: "אפליקציית ניהול",
      desc: "יומן שיעורים וחדרים, סימון נוכחות מהטלפון של המורה, שיעורי השלמה וחישוב תשלומים למורים — במקום אקסלים והודעות וואטסאפ.",
      img: "assets/img/apps/funky-app.jpg",
      alt: "אפליקציית הניהול של פאנקי מיוזיק — יומן שיעורים שבועי (נתוני הדגמה)"
    },
    {
      id: "safenet", size: "wide", home: true,
      name: "SafeNet IL — אפליקציית הגנת ילדים ברשת",
      cat: "apps", catLabel: "אפליקציות",
      desc: "ניטור חכם של 40+ אפליקציות מסרים בטלפון הילד, זיהוי בריונות ואיומים בזמן אמת עם AI, והתראות מיידיות להורה.",
      img: "assets/img/projects/safenet.svg", bg: "#0c0a18",
      alt: "אפליקציית SafeNet IL — מסך ניטור הודעות עם התראות AI"
    },
    {
      id: "elbox", size: "wide", isNew: true, home: true,
      name: "ELBOX — אתר למפעל כבלים ורתמות חשמל",
      cat: "web", catLabel: "אתרי תדמית",
      desc: "אתר תעשייתי דו-לשוני עם וידאו קולנועי, קטלוג מוצרים ומחולל \"בנו כבל\" שמייצר בקשה להצעת מחיר. עיצוב נקי שמדבר לקניינים ומהנדסים.",
      img: "assets/img/new/elbox.jpg",
      alt: "עמוד הבית של ELBOX — כבל חשמל בתקריב לצד כותרת כחולה"
    },
    {
      id: "shifts", home: true,
      name: "מערכת סידור משמרות לצוות תפעול",
      cat: "apps", catLabel: "אפליקציית ניהול",
      desc: "סידור עבודה חודשי דיגיטלי: עריכה בגרירה למנהלים, בקשות החלפה באישור מנהל, התראות וממשק API למערכות אחרות.",
      img: "assets/img/apps/shifts.jpg",
      alt: "מערכת סידור משמרות — לוח חודשי צבעוני עם בקשות החלפה (נתוני הדגמה)"
    },
    {
      id: "tablely", isNew: true, home: true,
      name: "Tablely — הזמנת שולחן במסעדות",
      cat: "apps", catLabel: "אב-טיפוס",
      desc: "חיפוש מסעדה והזמנה לסועדים, ולמסעדה: מפת שולחנות חיה, ציר זמן, דמי שמירת מקום ונתונים. גרסת הדגמה עובדת.",
      img: "assets/img/apps/tablely.jpg",
      alt: "Tablely — מפת שולחנות של מסעדה (נתוני הדגמה)"
    },
    {
      id: "ross365", size: "tall", isNew: true, home: true,
      name: "רוס 365 — סדרת מודעות לבית חכם",
      cat: "ads", catLabel: "קמפיינים",
      desc: "שלוש מודעות לפייסבוק ואינסטגרם לחברת שירות לבית חכם — מחיר, סקרנות ושירות. כל מודעה בודקת זווית אחרת מול אותו קהל.",
      fan: ["assets/img/new/ross365-ad-1.jpg", "assets/img/new/ross365-ad-2.jpg", "assets/img/new/ross365-ad-3.jpg"],
      bg: "#0b1a3a",
      alt: "שלוש מודעות של רוס 365 בפריסת מניפה"
    },
    {
      id: "dayaril", size: "wide", isNew: true, home: true,
      name: "עמודי בעלי מקצוע למועדון דיירים",
      cat: "web", catLabel: "עיצוב UI",
      desc: "כרטיס אישי לכל בעל מקצוע עם דירוג, ביקורות וכפתורי וואטסאפ וחיוג, ועמוד קטגוריה עם סינון. מתוכנן קודם כל למובייל.",
      img: "assets/img/new/dayaril-pro.jpg",
      alt: "שלושה מסכי מובייל של עמודי בעלי מקצוע עם כרטיסי דירוג"
    },
    {
      id: "maarechet-nihul-suita", home: true,
      name: "מערכת ניהול לסוויטת התארגנות",
      cat: "auto", catLabel: "מערכת ניהול",
      desc: "יומן, כרטיס כלה, מקדמות, לידים, תבניות וואטסאפ וחתימת הסכם מהטלפון — הכל בעברית ועובד גם בלי אינטרנט.",
      img: "assets/img/hatzar-hakala/calendar-desktop.jpg",
      alt: "מערכת ניהול לסוויטת התארגנות — יומן חודשי עם אירועים",
      link: "maarechet-nihul-suita.html"
    },
    {
      id: "shivukit", isNew: true, home: true,
      name: "שיווקית — שיווק אוטומטי לעסקים קטנים",
      cat: "auto", catLabel: "אוטומציה / AI",
      desc: "מעלים סרטון מהטלפון, ה-AI עורך, כותב פוסטים ומתזמן לרשתות — ובעל העסק רק מאשר. כולל לוח תוכן ודוחות.",
      img: "assets/img/apps/shivukit.jpg",
      alt: "שיווקית — מסך הבית עם נתוני צפיות ותוכן מתוזמן (נתוני הדגמה)"
    },
    {
      id: "tamlil", home: true,
      name: "תמליל — תמלול וסיכום שיחות בעברית",
      cat: "apps", catLabel: "אפליקציית AI",
      desc: "מעלים הקלטה ומקבלים תמלול עם חותמות זמן, הפרדה בין דוברים, סיכום ומשימות — וייצוא ל-Word או כתוביות.",
      img: "assets/img/apps/tamlil.jpg",
      alt: "תמליל — עמוד הבית של אפליקציית התמלול בעברית"
    },
    {
      id: "sefer-brachot", size: "wide", home: true,
      name: "ספר ברכות דיגיטלי לבר/בת מצווה",
      cat: "web", catLabel: "מוצר דיגיטלי",
      desc: "האורחים סורקים QR ומשאירים ברכה בווידאו, תמונה או טקסט. בסוף — ספר מזכרת לדפדוף, PDF לוואטסאפ וקבצים להדפסה.",
      img: "assets/img/sefer-brachot/spread-cover.jpg",
      alt: "ספר ברכות דיגיטלי — עמוד פתיחה עם ברכות אורחים",
      link: "sefer-brachot-digitali.html"
    },
    {
      id: "shai-sabag", home: true,
      name: "שי סבג — חנות מדבקות ועיטוף לרכב",
      cat: "web", catLabel: "חנות אונליין",
      desc: "קטלוג מלא למדבקות רכב בהתאמה אישית: מאות מוצרים, סינון לפי דגם, עגלת קניות ותבנית WooCommerce מותאמת.",
      img: "assets/img/projects/shai-sabag-live.jpg",
      alt: "חנות המדבקות של שי סבג — עמוד הבית של הקטלוג",
      link: "https://shai-sabag-coatings.netlify.app"
    },
    {
      id: "bot-torim", size: "wide", home: true,
      name: "בוט וואטסאפ לקביעת תורים למספרות",
      cat: "auto", catLabel: "בוט וואטסאפ",
      desc: "קביעת תור בוואטסאפ 24/7 עם סנכרון ליומן, תזכורות אוטומטיות ורשימת המתנה שממלאת ביטולים.",
      img: "assets/img/bot-torim/calendar-week.jpg",
      alt: "בוט וואטסאפ לקביעת תורים — יומן ניהול שבועי",
      link: "bot-torim-lemisparot.html"
    },
    {
      id: "moran-dahan", size: "wide", home: true,
      name: "מורן דהן — קמפיין תכשיטים + דשבורד",
      cat: "ads", catLabel: "קמפיינים",
      desc: "אסטרטגיית מודעות בפייסבוק ואינסטגרם, קריאייטיב בווידאו AI ודשבורד אנליטיקס למעקב תוצאות.",
      img: "assets/img/projects/moran-dahan-live.jpg",
      alt: "דשבורד קמפיין מורן דהן — גרפים ומדדי ביצוע"
    },
    {
      id: "magiim",
      name: "מגיעים! — אישורי הגעה והזמנות דיגיטליות",
      cat: "apps", catLabel: "מוצר דיגיטלי",
      desc: "הזמנה מעוצבת, אישורי הגעה בקישור אישי, תזכורות וואטסאפ וניהול מוזמנים לחתונה, בר/בת מצווה וברית.",
      img: "assets/img/apps/magiim.jpg",
      alt: "מגיעים — אישורי הגעה והזמנה דיגיטלית לאירועים"
    },
    {
      id: "crm",
      name: "CRM לניהול לידים, משימות ופרויקטים",
      cat: "apps", catLabel: "מערכת ניהול",
      desc: "קנבן בגרירה, תצוגת טבלה, לוח שנה, אוטומציות והתראות — וחיבור ל-AI שמעדכן משימות לבד.",
      img: "assets/img/apps/crm.jpg",
      alt: "מערכת CRM — קנבן לידים (נתוני הדגמה)"
    },
    {
      id: "safeinvoice",
      name: "מערכת קבלות לעוסק פטור",
      cat: "apps", catLabel: "מערכת ניהול",
      desc: "הפקת קבלה ממותגת ב-PDF, מעקב אחרי תקרת העוסק הפטור, ניהול לקוחות וייצוא מסודר לרואה החשבון.",
      img: "assets/img/apps/safeinvoice.jpg",
      alt: "מערכת קבלות לעוסק פטור — לוח בקרה (נתוני הדגמה)"
    },
    {
      id: "snapprint",
      name: "צלם-הדפס — מתמונה למודל תלת-ממד",
      cat: "apps", catLabel: "אב-טיפוס",
      desc: "מעלים תמונה ומקבלים מחזיק מפתחות, מגנט או כיסוי מוכן להדפסת תלת-ממד — עם בדיקות הדפסה וחישוב עלות.",
      img: "assets/img/apps/snapprint.jpg",
      alt: "צלם-הדפס — תצוגת תלת-ממד של מחזיק מפתחות בצורת חתול"
    },
    {
      id: "bandolero",
      name: "Bandolero — חנות שעונים ואביזרים",
      cat: "web", catLabel: "חנות אונליין",
      desc: "עיצוב יוקרתי בירוק עמוק, קטלוג לפי מותג וקטגוריה, מועדפים ופנייה ישירה בוואטסאפ.",
      img: "assets/img/apps/bandolero.jpg",
      alt: "Bandolero — עמוד הבית של חנות השעונים"
    },
    {
      id: "elbox-tasks",
      name: "ELBOX — לוח משימות לצוות המפעל",
      cat: "apps", catLabel: "אפליקציית צוות",
      desc: "לוח משימות פנימי בעיצוב המותג, עם כניסה מאובטחת רק לאנשי הצוות שהוזמנו.",
      img: "assets/img/apps/elbox-tasks.jpg",
      alt: "ELBOX — מסך הכניסה ללוח המשימות של הצוות"
    },
    {
      id: "granicline",
      name: "גרניקלין — קמפיין וואטסאפ וסרטונים",
      cat: "ads", catLabel: "קמפיינים",
      desc: "קמפיין בפייסבוק ואינסטגרם שמוביל ישר לשיחת וואטסאפ, עם סדרת סרטוני מודעה בעברית ודוח יומי אוטומטי.",
      img: "assets/img/apps/granicline.jpg",
      alt: "מודעת וידאו של גרניקלין — ניקוי בלחץ מים"
    },
    {
      id: "nitzan-card",
      name: "ניצן כהן — כרטיס ביקור דיגיטלי",
      cat: "web", catLabel: "כרטיס ביקור דיגיטלי",
      desc: "שמירת איש קשר בלחיצה, חיוג, וואטסאפ וניווט — עם קוד QR מוכן להדפסה.",
      img: "assets/img/apps/nitzan-card.jpg",
      alt: "כרטיס ביקור דיגיטלי של ניצן כהן, פיננסים וביטוח"
    },
    {
      id: "magic-garden", size: "wide",
      name: "Magic Garden — משחק ילדים",
      cat: "games", catLabel: "משחקים",
      desc: "משחק אסוף-וגדל: בקיעת ביצים, גינה מתפתחת, סטריקים יומיים וחנות עם שער הורים.",
      img: "assets/img/projects/magic-garden.svg", bg: "#10241a",
      alt: "משחק Magic Garden — גינה קסומה עם יצורים"
    },
    {
      id: "boomerang",
      name: "בומרנג — בדיקת פיצוי על טיסות",
      cat: "apps", catLabel: "אב-טיפוס",
      desc: "בודקים אם מגיע פיצוי על טיסה שבוטלה או התעכבה, ומפיקים מכתב דרישה מוכן לשליחה.",
      img: "assets/img/apps/boomerang.jpg",
      alt: "בומרנג — מסך הפתיחה של אפליקציית פיצויי טיסה"
    },
    {
      id: "nihul-kesafim",
      name: "ניהול כספים — מי חייב למי",
      cat: "apps", catLabel: "אפליקציה",
      desc: "מעקב פשוט אחרי הלוואות וחובות: מי חייב, כמה ועד מתי — עם סיכומים, חיפוש וסינון.",
      img: "assets/img/apps/nihul-kesafim.jpg",
      alt: "אפליקציית ניהול כספים — מעקב חובות והלוואות"
    },
    {
      id: "morning-sandwich",
      name: "הכריך של הבוקר — אפליקציה משפחתית",
      cat: "apps", catLabel: "אפליקציה",
      desc: "כל ילד בוחר בערב את הכריך למחר, וההורים מקבלים רשימה מסודרת לבוקר. קליל, צבעוני ומותאם לטלפון.",
      img: "assets/img/apps/morning-sandwich.jpg",
      alt: "הכריך של הבוקר — מסך בחירת הילד (שמות להדגמה)"
    },
    {
      id: "luxora",
      name: "LUXORA — קטלוג דילים יוקרתי",
      cat: "web", catLabel: "אתר אפיליאציה",
      desc: "קטלוג מוצרים דינמי, עמודי מוצר ומערכת קישורים חכמה שמייצרת הכנסה מכל הפניה.",
      img: "assets/img/projects/luxora-live.jpg",
      alt: "אתר LUXORA — קטלוג דילים"
    },
    {
      id: "meta-ads-mcp", size: "wide",
      name: "Meta Ads MCP — אוטומציית קמפיינים",
      cat: "auto", catLabel: "אוטומציה / AI",
      desc: "כלי שמחבר AI ישירות ל-Meta Marketing API: ניהול קמפיינים, משיכת ביצועים ואופטימיזציה בפקודה אחת.",
      img: "assets/img/projects/meta-ads-mcp.svg", bg: "#0c0a18",
      alt: "Meta Ads MCP — טרמינל ניהול קמפיינים"
    },
    {
      id: "data-tools",
      name: "ערכת כלי נתונים לשיווק ומחקר",
      cat: "auto", catLabel: "אוטומציה / AI",
      desc: "סדרת כלים אוטומטיים: בדיקת SEO לעמוד, צילום אתרים, זיהוי כלי שיווק באתר, איסוף פרטי קשר ציבוריים ועוד.",
      img: "assets/img/apps/data-tools.jpg",
      alt: "אייקונים של ערכת כלי הנתונים"
    }
  ];

  var grid = document.getElementById("work-grid");
  if (grid) {
    var onlyHome = grid.hasAttribute("data-home");
    var html = "";
    PROJECTS.forEach(function (p, i) {
      if (onlyHome && !p.home) return;
      var media;
      if (p.fan) {
        media = '<div class="m-fan">' + p.fan.map(function (src, k) {
          return '<img src="' + src + '" alt="' + (k === 0 ? p.alt : "") + '" loading="lazy" width="320" height="400">';
        }).join("") + "</div>";
      } else {
        media = '<img src="' + p.img + '" alt="' + p.alt + '" loading="lazy" width="800" height="500">' +
          (p.device ? '<div class="m-device"><img src="' + p.device + '" alt="" loading="lazy" width="300" height="650"></div>' : "");
      }
      var ext = p.link && /^https?:/.test(p.link);
      var tag = p.link ? "a" : "article";
      var attrs = p.link ? ' href="' + p.link + '"' + (ext ? ' target="_blank" rel="noopener"' : "") : "";
      html +=
        "<" + tag + attrs + ' class="work-card s-' + (p.size || "sm") + '" data-cat="' + p.cat + '" style="--i:' + (i % 6) + '">' +
          '<div class="work-media"' + (p.bg ? ' style="--m-bg:' + p.bg + '"' : "") + ">" + media + "</div>" +
          '<div class="work-body">' +
            '<div class="work-meta"><span class="work-tag">' + p.catLabel + "</span>" +
            (p.isNew ? '<span class="work-new">חדש</span>' : "") + "</div>" +
            "<h3>" + p.name + "</h3>" +
            "<p>" + p.desc + "</p>" +
            (p.link ? '<span class="work-link">' + (ext ? "לאתר החי" : "לעמוד הפרויקט") + " ←</span>" : "") +
          "</div>" +
        "</" + tag + ">";
    });
    grid.innerHTML = html;
  }

  /* =========================================================
   * סצנת הפתיחה הקולנועית — גלילה מפצלת את הכותרת ומפוצצת את הקובייה
   * ======================================================= */
  var cine = document.querySelector(".cine");
  if (cine) {
    var stage = cine.querySelector(".cine-stage");
    var canvas = cine.querySelector(".cine-sparks");
    var flash = cine.querySelector(".cine-flash");
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
    var parts = [], exploded = false, mx = 0, my = 0, smx = 0, smy = 0;
    var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

    function size() {
      W = stage.clientWidth; H = stage.clientHeight;
      canvas.width = W * DPR; canvas.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    size(); window.addEventListener("resize", size);

    /* סרט "Core Ignition" — רצף פריימים שמתקדם לפי הגלילה (קנבס, cover) */
    var film = cine.querySelector(".cine-film"), poster = cine.querySelector(".cine-poster");
    var fctx = film && film.getContext("2d");
    var mob = window.matchMedia("(max-width: 760px)").matches;
    var FN = film ? +(mob ? film.dataset.framesM : film.dataset.framesD) : 0;
    var fbase = film ? film.dataset.path + (mob ? "m/" : "d/") : "";
    var frames = new Array(FN), want = 0, lastDrawn = null, fdirty = true;
    var fsrc = function (i) { return fbase + ("00" + (i + 1)).slice(-3) + ".webp"; };
    function fsize() {
      if (!film) return;
      var d = Math.min(window.devicePixelRatio || 1, 1.5);
      film.width = Math.round(film.clientWidth * d); film.height = Math.round(film.clientHeight * d); fdirty = true; fdraw();
    }
    function fnearest(i) {
      for (var d = 0; d < FN; d++) {
        var a = frames[i - d], b = frames[i + d];
        if (a && a.ok) return a; if (b && b.ok) return b;
      }
      return null;
    }
    function fdraw() {
      if (!film || !FN) return;
      var im = fnearest(Math.round(want * (FN - 1)));
      if (!im || (im === lastDrawn && !fdirty)) return;
      var cw = film.width, ch = film.height, sc = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
      var dw = im.naturalWidth * sc, dh = im.naturalHeight * sc;
      fctx.drawImage(im, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      lastDrawn = im; fdirty = false;
    }
    if (film && !reduced) {
      // סדר טעינה: פריים ראשון, ואז רזולוציה הולכת ומתעדנת — כדי שהגלילה תעבוד כבר מההתחלה
      var order = [0], seen = { 0: 1 };
      [16, 8, 4, 2, 1].forEach(function (st) { for (var i = 0; i < FN; i += st) if (!seen[i]) { seen[i] = 1; order.push(i); } });
      if (!seen[FN - 1]) order.push(FN - 1);
      var qi = 0, active = 0;
      var pump = function () {
        while (active < 6 && qi < order.length) {
          (function (i) {
            var im = new Image(); im.decoding = "async"; active++;
            im.onload = function () { im.ok = true; active--; if (i === 0) stage.classList.add("film-ready"); fdirty = true; fdraw(); pump(); };
            im.onerror = function () { active--; pump(); };
            im.src = fsrc(i); frames[i] = im;
          })(order[qi++]);
        }
      };
      pump();
      fsize(); window.addEventListener("resize", fsize);
    } else if (poster && film) {
      // תנועה מופחתת: מציגים את הפריים האחרון — הסוכנות המלאה
      poster.removeAttribute("srcset"); poster.src = fbase + ("00" + FN).slice(-3) + ".webp";
    }

    function spark(x, y, speed, life, big) {
      var a = Math.random() * Math.PI * 2, v = speed * (0.3 + Math.random());
      parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (big ? 0 : 0.4), life: life, max: life,
        r: big ? 1.6 + Math.random() * 3.2 : 0.6 + Math.random() * 1.6, hue: 18 + Math.random() * 28 });
    }
    function burst() {
      var n = W < 700 ? 180 : 380;
      for (var i = 0; i < n; i++) spark(W / 2, H * 0.55, 9 + Math.random() * 10, 60 + Math.random() * 90, Math.random() < 0.25);
      if (flash && !reduced) { flash.classList.remove("go"); void flash.offsetWidth; flash.classList.add("go"); }
    }

    var p = 0;
    function update() {
      var r = cine.getBoundingClientRect();
      var total = cine.offsetHeight - window.innerHeight;
      p = clamp(-r.top / (total || 1), 0, 1);
      var s = clamp((p - 0.02) / 0.24, 0, 1); s = 1 - Math.pow(1 - s, 3);
      var boom = clamp((p - 0.3) / 0.04, 0, 1);
      var q = clamp((p - 0.76) / 0.12, 0, 1);
      want = clamp(p / 0.8, 0, 1); fdraw();
      stage.style.setProperty("--p", p.toFixed(4));
      stage.style.setProperty("--s", s.toFixed(4));
      stage.style.setProperty("--boom", boom.toFixed(3));
      stage.style.setProperty("--q", q.toFixed(3));
      stage.classList.toggle("panel-on", q > 0.5);
      if (boom > 0.05 && !exploded) { exploded = true; burst(); }
      if (p < 0.24) exploded = false;
    }
    if (!reduced) {
      window.addEventListener("scroll", update, { passive: true });
      update();
      document.addEventListener("pointermove", function (e) {
        mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5;
      }, { passive: true });

      (function loop() {
        smx += (mx - smx) * 0.06; smy += (my - smy) * 0.06;
        stage.style.setProperty("--mx", smx.toFixed(3)); stage.style.setProperty("--my", smy.toFixed(3));
        ctx.clearRect(0, 0, W, H);
        var visible = cine.getBoundingClientRect().bottom > 0;
        if (visible) {
          // גחלים עולות כל הזמן; אחרי הפיצוץ — יותר
          var rate = exploded ? 3 : 1;
          for (var k = 0; k < rate; k++) if (parts.length < 700 && Math.random() < 0.6) {
            parts.push({ x: Math.random() * W, y: H + 10, vx: (Math.random() - 0.5) * 0.6, vy: -(0.6 + Math.random() * 1.8),
              life: 200 + Math.random() * 200, max: 400, r: 0.5 + Math.random() * 1.8, hue: 20 + Math.random() * 25, ember: true });
          }
          ctx.globalCompositeOperation = "lighter";
          for (var i = parts.length - 1; i >= 0; i--) {
            var o = parts[i];
            o.x += o.vx + smx * (o.ember ? 1.2 : 0); o.y += o.vy;
            if (!o.ember) { o.vx *= 0.965; o.vy = o.vy * 0.965 + 0.06; }
            else { o.vx += (Math.random() - 0.5) * 0.08; }
            o.life--;
            if (o.life <= 0 || o.y < -20 || o.x < -50 || o.x > W + 50) { parts.splice(i, 1); continue; }
            var t = o.life / o.max, al = Math.min(1, t * 1.6);
            ctx.strokeStyle = "hsla(" + o.hue + ",100%," + (55 + t * 30) + "%," + al + ")";
            ctx.lineWidth = o.r; ctx.lineCap = "round";
            ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(o.x - o.vx * (o.ember ? 2 : 3.2), o.y - o.vy * (o.ember ? 2 : 3.2)); ctx.stroke();
            if (o.r > 2) { ctx.fillStyle = "hsla(" + o.hue + ",100%,70%," + al * 0.25 + ")"; ctx.beginPath(); ctx.arc(o.x, o.y, o.r * 3, 0, 6.283); ctx.fill(); }
          }
          ctx.globalCompositeOperation = "source-over";
        }
        requestAnimationFrame(loop);
      })();
    }
  }

  /* כרטיסי העבודות "מתפוצצים" פנימה מהמרכז */
  var bgrid = document.getElementById("work-grid");
  if (bgrid && "IntersectionObserver" in window && !reduced) {
    var cards = bgrid.querySelectorAll(".work-card");
    var gr = bgrid.getBoundingClientRect();
    var cx = gr.left + gr.width / 2, cy = gr.top + Math.min(gr.height, 900) / 2;
    cards.forEach(function (c, i) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--bx", (cx - (r.left + r.width / 2)) * 0.85 + "px");
      c.style.setProperty("--by", (cy - (r.top + r.height / 2)) * 0.85 + "px");
      c.style.setProperty("--br", ((i % 2 ? 1 : -1) * (8 + (i * 7) % 14)) + "deg");
      c.style.setProperty("--bd", (i * 0.06) + "s");
    });
    bgrid.classList.add("burst-pre");
    var bio = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      bgrid.classList.add("burst-go");
      requestAnimationFrame(function () { requestAnimationFrame(function () { bgrid.classList.remove("burst-pre"); }); });
      setTimeout(function () { bgrid.classList.remove("burst-go"); }, 2200);
      bio.disconnect();
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    bio.observe(bgrid);
  }

  /* פילטר קטגוריות */
  var filterBar = document.querySelector(".filter-bar");
  if (filterBar && grid) {
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filterBar.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var cat = btn.dataset.cat;
      grid.classList.toggle("filtered", cat !== "all");
      grid.querySelectorAll(".work-card").forEach(function (card) {
        card.classList.toggle("hidden", cat !== "all" && card.dataset.cat !== cat);
      });
    });
  }

  /* =========================================================
   * חשיפות בגלילה + מוני מספרים
   * ======================================================= */
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, target = +el.dataset.count, cur = 0;
        var step = Math.max(1, Math.ceil(target / 50));
        (function inc() {
          cur = Math.min(target, cur + step);
          el.textContent = cur + (el.dataset.suffix || "");
          if (cur < target) requestAnimationFrame(inc);
        })();
        cio.unobserve(el);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll("[data-count]").forEach(function (el) { cio.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
    document.querySelectorAll("[data-count]").forEach(function (el) {
      el.textContent = el.dataset.count + (el.dataset.suffix || "");
    });
  }

  /* =========================================================
   * טופס יצירת קשר — Formspree או mailto fallback
   * ======================================================= */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var msg = document.getElementById("form-msg");
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = "שולח…";

      data.append("_subject", "פנייה חדשה מהאתר — " + data.get("name"));
      data.append("_template", "table");
      data.append("_captcha", "false");

      // אירוע ליד ל-Google Analytics (אם מחובר)
      if (typeof gtag === "function") {
        gtag("event", "generate_lead", { method: "contact_form", project_type: data.get("type") });
      }

      fetch(FORMSUBMIT_URL, {
        method: "POST", body: data, headers: { Accept: "application/json" }
      }).then(function (res) {
        if (!res.ok) throw new Error();
        return res.json();
      }).then(function () {
        form.reset();
        msg.className = "form-msg ok";
        msg.textContent = "ההודעה נשלחה! נחזור אליך תוך 24 שעות.";
      }).catch(function () {
        // fallback: פתיחת טיוטת מייל
        var body =
          "שם: " + data.get("name") + "\n" +
          "טלפון: " + data.get("phone") + "\n" +
          "אימייל: " + data.get("email") + "\n" +
          "סוג פרויקט: " + data.get("type") + "\n\n" +
          data.get("message");
        window.location.href = "mailto:" + EMAIL +
          "?subject=" + encodeURIComponent("פנייה חדשה מהאתר — " + data.get("name")) +
          "&body=" + encodeURIComponent(body);
        msg.className = "form-msg ok";
        msg.textContent = "נפתחה טיוטת מייל — רק ללחוץ שליחה 📩";
      }).finally(function () {
        btn.disabled = false; btn.textContent = "שלחו ונחזור אליכם";
      });
    });
  }

  /* ---------- סרטון המותג: טיזר שקט כשבמסך, לחיצה טוענת ומנגנת את המלא ---------- */
  var brandFilm = document.querySelector("[data-film]");
  if (brandFilm) {
    var brandTeaser = brandFilm.querySelector(".film-teaser"), brandFull = null;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        var on = es[es.length - 1].isIntersecting;
        if (brandFull) { if (!on && !document.fullscreenElement) brandFull.pause(); return; }
        if (reduced) return;
        if (on) {
          if (!brandTeaser.src) brandTeaser.src = brandTeaser.getAttribute("data-src");
          var p = brandTeaser.play(); if (p) p.catch(function () {});
        } else brandTeaser.pause();
      }, { threshold: .25 }).observe(brandFilm);
    }
    brandFilm.querySelector(".film-play").addEventListener("click", function () {
      brandFull = document.createElement("video");
      brandFull.src = brandFilm.getAttribute("data-film");
      brandFull.poster = brandTeaser.poster; brandFull.controls = true; brandFull.playsInline = true;
      brandFull.setAttribute("aria-label", "סרטון המותג של MC Digital");
      brandTeaser.pause(); brandTeaser.remove(); this.remove();
      brandFilm.appendChild(brandFull); brandFull.focus();
      var p = brandFull.play(); if (p) p.catch(function () {});
      if (window.gtag) window.gtag("event", "video_start", { video_title: "pitzuach" });
      brandFull.addEventListener("ended", function () {
        if (window.gtag) window.gtag("event", "video_complete", { video_title: "pitzuach" });
      });
    });
  }

  /* =========================================================
   * קישורי וואטסאפ — נבנים מהמספר המוגדר למעלה
   * ======================================================= */
  var waText = encodeURIComponent("היי מאור! ראיתי את האתר של MC Digital ואשמח לשמוע פרטים");

  document.querySelectorAll("[data-wa]").forEach(function (a) {
    // data-wa="טקסט" — הודעה ייעודית לדף (למשל דף מוצר). ריק = ההודעה הכללית
    var custom = a.getAttribute("data-wa");
    a.href = "https://wa.me/" + WHATSAPP + "?text=" + (custom ? encodeURIComponent(custom) : waText);
    a.addEventListener("click", function () {
      if (typeof gtag === "function") gtag("event", "generate_lead", { method: "whatsapp" });
    });
  });

  /* שנה נוכחית בפוטר */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
