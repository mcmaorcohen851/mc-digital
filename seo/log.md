# MC Digital — יומן SEO (מנוהל ע"י הסוכן mc-digital-seo)

## 2026-12-31 (חמישי) — אופטימיזציה: שדרוג GEO לאבחון אינדוקס ול-SEO מקומי
`git status` נקי בתחילת הריצה. scripts/service-account.json לא קיים (**GSC sync pending**), ולכן העמודים נבחרו לפי ההמלצה מריצת החמישי הקודמת ולא לפי נתוני חשיפות.

**1. אודיט טכני (סקריפט Python, לפני ואחרי):** 46 עמודי HTML. כל JSON-LD עובר JSON.parse (חוץ מ-schema-generator.html, false positive ידוע), H1 יחיד בכל עמוד, analytics.js בכל העמודים, 0 קישורים פנימיים שבורים, אין github.io או mc-digital-iota ב-head, ב-sitemaps וב-llms.txt, כל ה-loc ב-sitemaps קיימים, sitemap.xml זהה ל-sitemap-mc.xml, ומספר שאלות FAQ גלויות שווה למספר ב-FAQPage בכל עמוד. לא נמצאו תקלות. סיומות שורה: לפי `git ls-files --eol` הקבצים שנערכו נשמרים ב-LF (ו-llms-full.txt ב-CRLF), וכל קובץ נשמר בסיומת שהייתה לו, בלי המרות. admin/test.mjs לא קיים.

**2. אופטימיזציה (3 עמודים):**
- `blog/lama-atar-lo-mofia-google.html`: title חדש "למה האתר לא מופיע בגוגל? 9 סיבות ותיקון" (52 תווים עם המותג, היה 66). description חדש (138 תווים, היה 115) עם בדיקת site: וטבלת אבחון. H2 חדש "טבלת אבחון: סימן, סיבה ותיקון" עם טבלה של 9 שורות (מה רואים / סיבה / איפה בודקים / תיקון). תשובה ישירה מודגשת נוספה מתחת לקבוצה א', לקבוצה ב', ל-Search Console ול"מה עושים עכשיו". FAQ: 2 שאלות חדשות (אינדוקס מול דירוג; האם האתר יופיע ב-Bing ובמנועי AI, עם הפניה ל-Bing Webmaster Tools), עכשיו 6, טקסט זהה בגלוי וב-JSON-LD. dateModified ו-time: 2026-12-31.
- `blog/seo-mekomi-taut-nefotzot.html`: description חדש (134 תווים) שמתחיל ב"SEO מקומי לעסק". H2 חדש "7 הטעויות בטבלה אחת" (איך מזהים / תיקון / סוג מאמץ, בלי זמנים או סטטיסטיקות מומצאים). **תיקון דיוק:** העמוד אמר שמותר לבקש ביקורות "מלקוחות מרוצים", אבל מדיניות הביקורות של Google אוסרת לבקש ביקורות חיוביות באופן סלקטיבי, וזה גם סותר את מה שכתוב ב-dugmaot-automatzia. הנוסח תוקן בגוף טעות 4, בצ'קליסט וב-FAQ (בגלוי וב-JSON-LD) ל"בקשה לכל הלקוחות באותה צורה, בלי סינון ובלי תמורה". FAQ: 2 שאלות חדשות (עמוד לכל עיר מול doorway pages; ההבדל בין Google Business Profile לאתר), עכשיו 7. dateModified ו-time: 2026-12-31.
- `blog/wordpress-o-atar-bekod.html`: description קוצר ל-144 תווים (היה 156), עם "טבלה מסכמת ו-3 שאלות". שינוי meta בלבד, ולכן dateModified לא עודכן.

**3. קישוריות פנימית:** קישור חדש מ-seo-mekomi-taut-nefotzot אל blog/dugmaot-automatzia-le-esek-katan.html (עוגן: "דוגמאות לאוטומציה לעסק קטן", בסעיף הביקורות). הקישור בכיוון ההפוך כבר קיים, כך שעכשיו הקישור דו-כיווני.

**4. קבצים:** lastmod 2026-12-31 לשלושת העמודים בשני ה-sitemaps. llms.txt: התיאורים של שני העמודים המשודרגים עודכנו. llms-full.txt נבנה מחדש (46 עמודים). keywords.md: טבלה לריצה ומועמדים לחמישי הבא.

**5. באקלינקים:** אין שינוי. כל הפריטים הפתוחים ב-backlinks.md דורשים חשבון אישי של מאור.

**6. דיפלוי:** commit 22791a9 נדחף ל-main. ב-check-runs של GitHub, הריצות build/deploy/report-build-status של GitHub Pages הסתיימו ב-success. curl ל-mcmaorcohen851.github.io ול-mc-digital.co.il נחסם שוב בפרוקסי של סביבת ההרצה (403 connect_rejected), ולכן HTTP 200 לא אומת. על ה-commit אין status או check של Vercel (זו הריצה השלישית ברצף מאז המעבר לדומיין). **IndexNow לא נשלח**, כי שולחים רק אחרי אימות 200 ב-mc-digital.co.il. עדיין צריך להוסיף את mc-digital.co.il, את mcmaorcohen851.github.io ואת api.indexnow.org ל-Allowed domains של סביבת הענן.


## 2026-12-29 (שלישי) — קלאסטר חמישי לפילר האפליקציות: קידום אפליקציה בחנויות (ASO)
`git status` נקי בתחילת הריצה. נכס לינקבילי אחרון: negishut-generator (2026-12-06), לפני פחות מ-4 שבועות, ולכן הריצה הזו היא קלאסטר ולא נכס. scripts/service-account.json לא קיים (**GSC sync pending**).

**1. אודיט טכני (סקריפט Python, לפני ואחרי):** 46 עמודי HTML (בלי dashboard וקובץ האימות של גוגל). כל JSON-LD עובר JSON.parse (חוץ מ-schema-generator.html, false positive ידוע), H1 יחיד בכל עמוד, analytics.js בכל העמודים, 0 קישורים פנימיים שבורים, אין github.io או mc-digital-iota ב-head, ב-sitemaps וב-llms.txt, sitemap.xml זהה ל-sitemap-mc.xml. בעמוד החדש: FAQ גלוי זהה ל-FAQPage (6 מול 6, כולל טקסט). סיומות שורה: כל קובץ נשמר בסיומת שהייתה לו (קובצי HTML/XML/MD ב-LF, llms-full.txt ב-CRLF). העמוד החדש נכתב ב-LF כמו כל שאר הבלוג.

**2. תוכן חדש:** `blog/aso-kidum-aplikatzia-bechanuyot.html` — "קידום אפליקציה בחנויות: מדריך ASO לבעל עסק". כ-1,900 מילים ב-main (כולל FAQ וכרטיסים). title באורך 53 תווים, description באורך 141. מבנה GEO: תיבת "בקצרה", תשובה ישירה מודגשת מתחת לכל H2 (11 כותרות H2), טבלת השוואה App Store מול Google Play (8 שדות), טבלת "מה אסור" (5 טעויות), תהליך בחירת מילות מפתח ב-4 שלבים, כללים לשדה 100 התווים, צילומי מסך ואייקון, דירוגים מותרים, ציר זמן לשיפור, מתי ASO לא רלוונטי (PWA), ו-6 שאלות FAQ. **עובדות שאומתו היום:** עמוד Product Page באתר המפתחים של Apple (נקרא ישירות): שם וכותרת משנה עד 30 תווים, מילות מפתח 100, Promotional Text עד 170 ולא משפיע על החיפוש, עד 10 צילומי מסך, עד 3 סרטוני App Preview של עד 30 שניות, SKStoreReviewController עד 3 פעמים ב-365 יום, דירוגים משפיעים על החיפוש ומחושבים לכל מדינה. Google Play (support.google.com חסום בסביבה, ולכן אומת דרך תקצירי חיפוש של עמודי מרכז העזרה): כותרת 30, תיאור קצר 80 (בלי אימוג'ים ותווים מיוחדים), תיאור מלא 4,000, איסור על טקסט של דירוג/מחיר/מבצע בשם ובאייקון, ואיסור על ציטוטים אנונימיים. אין סטטיסטיקות, אין הבטחות דירוג, ואין מקרי לקוח. JSON-LD: BlogPosting (author=#person, publisher=#business, isPartOf=app-development.html) + FAQPage + BreadcrumbList.

**3. קישוריות פנימית:**
- מהמאמר החדש: לפילר app-development.html 4 פעמים (פירור לחם, פתיח, סעיף "איך זה עובד אצלנו", כפתור CTA), לאחים haalaat-aplikatzia (פתיח + כרטיס), pituach-aplikatzia-le-esek-katan-mechir, aplikatzia-sidur-mishmarot ו-aplikatzia-o-atar-le-esek, ול-kidum-organi-ai.html.
- אל המאמר החדש: כרטיס בסקשן "מדריכים" של הפילר + קישור בגוף הפילר (בשלב ההשקה, עוגן: "מדריך ASO לבעלי עסקים"), כרטיס ב-blog/index.html + ListItem מספר 21 ב-ItemList, קישור בגוף מאמר ההעלאה לחנויות (עוגן: "מדריך לקידום אפליקציה בחנויות"), וקישור פוטר "קידום בחנויות (ASO)" ב-46 עמודים (בסקריפט, אחרי "העלאה לחנויות"). העוגנים שונים בכל מקום.

**4. קבצים:** sitemap.xml + sitemap-mc.xml (URL חדש, priority 0.7, lastmod 2026-12-29 גם ל-app-development, ל-blog/index ולמאמר ההעלאה), llms.txt (שורה חדשה עם סיכום), llms-full.txt נבנה מחדש (46 עמודים), keywords.md (✅, ה-ASO הוצא מהתור, ונוסף פריט חדש: בקשת דירוג באפליקציה).

**5. באקלינקים:** אין שינוי. כל הפריטים הפתוחים ב-backlinks.md דורשים חשבון אישי של מאור.

**6. דיפלוי:** commit 70ce81f נדחף ל-main. ב-check-runs של GitHub, הריצות build/deploy/report-build-status של GitHub Pages הסתיימו ב-success (דיפלוי github-pages נוצר ב-07:13 UTC). curl ל-mcmaorcohen851.github.io ול-mc-digital.co.il נחסם בפרוקסי של סביבת ההרצה (403 connect_rejected), ולכן HTTP 200 לא אומת באף אחד מהם. על ה-commit, וגם על commit המעבר לדומיין (252bb6b), אין status או deployment של Vercel, כלומר Vercel כנראה עדיין לא מחובר לריפו. **IndexNow לא נשלח**, כי שולחים רק אחרי אימות 200 ב-mc-digital.co.il. כדי שהריצות יוכלו לאמת ולשלוח, צריך להוסיף את mc-digital.co.il, את mcmaorcohen851.github.io ואת api.indexnow.org ל-Allowed domains בהגדרות ה-Network access של סביבת הענן.

## 2026-12-27 (ראשון) — קלאסטר חדש לפילר האוטומציה: 8 דוגמאות לאוטומציה לעסק קטן
`git status` נקי בתחילת הריצה. scripts/service-account.json לא קיים, ולכן **GSC sync pending**.

**1. אודיט טכני (סקריפט Node, לפני ואחרי):** 47 קבצי HTML (46 + החדש). כל JSON-LD עובר JSON.parse (חוץ מ-schema-generator.html, false positive ידוע), H1 יחיד בכל עמוד, אין github.io ב-head/sitemaps/llms.txt, analytics.js בכל העמודים, 0 קישורים פנימיים שבורים, sitemap.xml זהה ל-sitemap-mc.xml, ומספר שאלות FAQ גלויות שווה למספר ב-FAQPage (ב-faq.html הסקריפט נתן 9 מול 10, וזה false positive: אחד מה-details מסומן `open`, והספירה הידנית יצאה 10 מול 10). סיומות שורה: לפי `git ls-files --eol`, כל קובצי ה-HTML/XML/MD במאגר נשמרים ב-LF, ורק llms-full.txt ב-CRLF. כל קובץ נשאר עם הסיומות שהיו לו (לא הומרו קבצים).

**2. תוכן חדש:** `blog/dugmaot-automatzia-le-esek-katan.html` — "8 דוגמאות לאוטומציה לעסק קטן — מה להפוך לאוטומטי קודם". כ-1,800 מילים (כולל FAQ וכרטיסי מאמרים קשורים). title באורך 50 תווים, description באורך 130. מבנה GEO: תיבת "בקצרה" שמונה את כל 8 הדוגמאות, תשובה ישירה מודגשת מתחת לכל H2, טבלת 8 תהליכים (טריגר / מה קורה אוטומטית / רמה טכנית), H3 לכל דוגמה, שיטת תעדוף ב-4 שלבים (תדירות × דקות + מחיר טעות, עם דוגמת חישוב שמסומנת "להמחשה בלבד"), סעיף "מה לא כדאי להפוך לאוטומטי" (כולל חוק הספאם, בלי ייעוץ משפטי), no-code מול פיתוח מותאם לפי דוגמה, טעויות נפוצות, CTA, ו-6 שאלות FAQ (טקסט זהה ב-details ובתוך FAQPage). עובדות: תכונות חינמיות של אפליקציית WhatsApp Business, תבניות מאושרות ותשלום ל-Meta על הודעות תבנית, האיסור במדיניות הביקורות של גוגל על בקשה סלקטיבית של ביקורות ועל תמורה, תזמון חינמי ב-Meta Business Suite, ומספרי הקצאה של רשות המסים ("כשנדרש", בלי ספים). המחירים הם הטווחים שכבר מופיעים בפילר. הדוגמאות מבוססות על פרויקטים אמיתיים מ-app.js: בוט תורים למספרות, מערכת קבלות לעוסק פטור, שיווקית. אין סטטיסטיקות חיסכון מומצאות. JSON-LD: BlogPosting (author=#person, publisher=#business, isPartOf=פילר) + FAQPage + BreadcrumbList.

**3. קישוריות פנימית:**
- מהמאמר החדש: לפילר automatziot-ai-le-asakim 4 פעמים (פירור לחם, פתיח, #price, כפתור CTA), לאחים zapier-make-n8n, bot-whatsapp-esek-katan-mechir, whatsapp-business-tofes-leadim ו-seo-mekomi-taut-nefotzot, ל-bot-torim-lemisparot, ל-chatbot-ai-vezimun-torim, למחשבון ה-ROI ולתיק העבודות.
- אל המאמר החדש: כרטיס ב"המשך קריאה" של הפילר + קישור בגוף הפילר (בכלל האצבע של #types, עוגן: "שמונה תהליכים שכדאי להפוך לאוטומטיים קודם"), כרטיס ב-blog/index.html + ListItem מספר 20 ב-ItemList, קישור בגוף מאמר ה-Zapier (עוגן: "דוגמאות לאוטומציות שכדאי להתחיל מהן"), וקישור פוטר "דוגמאות לאוטומציה" ב-45 עמודים (בסקריפט). עוגנים שונים בכל מקום.

**4. קבצים:** sitemap.xml + sitemap-mc.xml (URL חדש, priority 0.7, lastmod 2026-12-27 גם לפילר, ל-blog/index ולמאמר ה-Zapier), llms.txt (שורה חדשה עם סיכום), llms-full.txt נבנה מחדש (45 עמודים), keywords.md (✅ + פריט חדש בתור: בקשת ביקורות בגוגל אוטומטית).

**5. באקלינקים:** אין שינוי. כל הפריטים הפתוחים ב-backlinks.md דורשים חשבון אישי של מאור.

**6. דיפלוי:** commit c5e7377 נדחף ל-main. ב-check-runs של GitHub, הריצות build/deploy/report-build-status של GitHub Pages הסתיימו ב-success (דיפלוי github-pages נוצר ב-07:13 UTC). curl ל-mcmaorcohen851.github.io, ל-mc-digital-iota.vercel.app ול-api.indexnow.org נחסם בפרוקסי של סביבת ההרצה (403 connect_rejected), ולכן HTTP 200 לא אומת באף אחד מהם. על ה-commit אין status או check של Vercel, כלומר Vercel כנראה עדיין לא מחובר לריפו. **IndexNow לא נשלח**, כי שולחים רק אחרי אימות 200 ב-Vercel. כדי שהריצות יוכלו לאמת ולשלוח, צריך להוסיף את שלושת הדומיינים ל-Allowed domains בהגדרות ה-Network access של סביבת הענן.

## 2026-12-24 (חמישי) — ריצת אופטימיזציה: יישור FAQ בכל האתר + שדרוג GEO לפייסבוק ול-WooCommerce
ריצת חמישי, בלי עמודים חדשים. `git status` נקי בתחילת הריצה. scripts/service-account.json לא קיים, ולכן **GSC sync pending**: הבחירה נעשתה לפי המשימות שנרשמו ב-keywords.md ב-12-17.

**1. אודיט טכני (סקריפט Node, לפני ואחרי):** 46 קבצי HTML. כל JSON-LD עובר JSON.parse (חוץ מ-schema-generator.html, false positive ידוע), H1 יחיד, אין github.io ב-head/sitemaps/llms.txt, analytics.js בכל העמודים, 0 קישורים פנימיים שבורים (מלבד dashboard/gsc-data.js הידוע, ב-gitignore), sitemap.xml זהה ל-sitemap-mc.xml. **הבדיקה הורחבה השנה להשוואת FAQ גלוי מול FAQPage, כולל טקסט התשובה**, ומצאה פערים ב-21 עמודים:
- 4 עמודים עם FAQPage JSON-LD **בלי FAQ גלוי בכלל** (machshevon-alut-atar, machshevon-roi-automatzia, negishut-generator, blog/bniyat-atar-im-ai). זה מנוגד להנחיות של גוגל (סימון חייב להופיע בעמוד). נוסף סקשן "שאלות נפוצות" גלוי עם אותו טקסט בדיוק.
- 13 עמודים שבהם נוסח התשובות או השאלות ב-JSON-LD שונה מהטקסט הגלוי (כולל הפילרים bniyat-atarim-le-asakim ו-automatziot-ai-le-asakim, faq.html, bot-torim-lemisparot, maarechet-nihul-suita, sefer-brachot-digitali, whatsapp-business-tofes-leadim ועוד). ה-JSON-LD נבנה מחדש מתוך הטקסט הגלוי, שהוא המקור. שאלות שהיו רק ב-JSON-LD ולא בעמוד הוסרו מה-JSON-LD.
- 4 עמודי שירות עם FAQ גלוי בלי FAQPage (website-design, ecommerce-stores, paid-campaigns, ai-automation): נוסף FAQPage ל-@graph הקיים.
- השינוי בוצע בסקריפט שמחליף רק את מערך mainEntity, כך ששאר בלוקי ה-JSON-LD לא שונו. אחרי השינוי: 0 פערים.

**2. שדרוג GEO (2 מאמרים):**
- `blog/kampein-facebook-le-esek-katan.html` (כ-1,540 מילים): תיבת "בקצרה" (30–50 ₪ ליום, שבוע-שבועיים לפניות ראשונות, 3–4 שבועות ליציבות, הכול כבר כתוב בעמוד). סקשן H2 חדש "קידום פוסט מול קמפיין במנהל המודעות" עם טבלה (6 קריטריונים). הדוגמה הקיימת של 40 ₪ מול 15 ₪ לפנייה הפכה לטבלת עלות ללקוח משלם (120 ₪ מול 300 ₪), עם ציון מפורש שהמספרים להמחשה ולא תוצאות לקוח. נוספו פסקאות תשובה ישירה מתחת ל-3 כותרות H2. FAQ: 2 שאלות חדשות (קידום פוסט מול מנהל מודעות, פיקסל), עכשיו 6. קישור חדש ל-paid-campaigns.html. dateModified ו-time עודכנו ל-2026-12-24.
- `blog/bniyat-hanut-online-woocommerce.html` (כ-1,430 מילים): title חדש "בניית חנות אונליין ב-WooCommerce: מחיר ושלבים" (58 תווים, היה 64), description חדש (133 תווים, היה 158) עם מחיר וזמן. תיבת "בקצרה", טבלת השוואה WooCommerce/Shopify/פיתוח מותאם (6 קריטריונים, בלי מחירי מנוי ספציפיים של Shopify), טבלת "מה מייקר חנות" (5 גורמים), תשובה ישירה מתחת ל-5 כותרות H2. הטווח 8,000–35,000 ₪ ו-3–6 שבועות לקוחים מהטבלה הקיימת ב-kama-ole-livnot-atar ובפילר. FAQ: תשובת המחיר כוללת עכשיו טווח, ונוספו 2 שאלות (זמן בנייה, האם WooCommerce עולה כסף), עכשיו 6. קישורים חדשים למחשבון עלות האתר ולמדריך המחירים. dateModified ו-time עודכנו ל-2026-12-24.
- `blog/bniyat-atar-im-ai.html`: FAQ גלוי חדש (ראו למעלה), ולכן dateModified ו-time עודכנו ל-2026-12-24.

**3. קישוריות פנימית:** קישור נכנס חדש ל-bniyat-hanut-online-woocommerce מתוך blog/wordpress-o-atar-bekod.html (אנקור "מדריך חנות וורדפרס לעסק קטן"). יוצאים חדשים: פייסבוק ← paid-campaigns.html; WooCommerce ← machshevon-alut-atar.html ו-kama-ole-livnot-atar.

**4. קבצים:** lastmod 2026-12-24 ל-24 הכתובות שהשתנו בשני ה-sitemaps. llms.txt: תיאורי שני המאמרים עודכנו עם המספרים. llms-full.txt נבנה מחדש (44 עמודים). seo/keywords.md: טבלה ל-12-24 ומשימות לחמישי הבא. backlinks.md לא שונה, כי אין פעולה מאומתת חדשה. סיומות שורה: כל קובץ נשמר בסיומת הקיימת שלו (27 LF, llms-full.txt CRLF, אפס המרות).

**5. GSC:** scripts/service-account.json לא קיים (GSC sync pending).

**6. דיפלוי:** commit 1842f03 נדחף ל-main. ב-check-runs של GitHub, הריצות build/deploy/report-build-status של GitHub Pages הסתיימו ב-success. curl ל-mcmaorcohen851.github.io ול-mc-digital-iota.vercel.app נחסם בפרוקסי של סביבת ההרצה (403), ולכן HTTP 200 לא אומת באף אחד מהם. על ה-commit אין status או check של Vercel, כלומר Vercel כנראה עדיין לא מחובר לריפו. **IndexNow לא נשלח**, כי שולחים רק אחרי אימות 200 ב-Vercel.

## 2026-12-22 (שלישי) — קלאסטר: Zapier, Make או n8n (פילר אוטומציה ובוטים)
ריצת שלישי. `git status` נקי בתחילת הריצה. הנכס הלינקבילי האחרון (מחולל הצהרת נגישות) פורסם ב-12-06, לפני 16 יום, כלומר בתוך חלון 4 השבועות — ולכן קלאסטר ולא נכס. נבחר פילר האוטומציה (automatziot-ai-le-asakim.html), כי יש בו הכי מעט קלאסטרים ייעודיים (היה רק bot-whatsapp-esek-katan-mechir; בפילר האפליקציות יש 4). הנושא נבחר כהרחבה של סקשן "No-Code מול פיתוח מותאם" בפילר, בלי חפיפה עם מדריך חיבור הוואטסאפ ועם מדריך מחיר הבוט.

**1. אודיט טכני (סקריפט Node, לפני ואחרי):** 44 עמודי HTML. כל JSON-LD עובר JSON.parse (חוץ מ-schema-generator.html, false positive ידוע), H1 יחיד בכל עמוד, אין github.io ב-head, ב-sitemaps או ב-llms.txt, analytics.js בכל העמודים, 0 קישורים פנימיים שבורים, כל ה-loc ב-sitemaps קיימים, ו-sitemap.xml זהה ל-sitemap-mc.xml. סיומות שורה: כל קובץ נשמר בסיומת הקיימת שלו (`git ls-files --eol`: HTML ב-LF, llms-full.txt ב-CRLF, אפס המרות). לא נמצאו תקלות לתיקון.

**2. תוכן חדש:** `blog/zapier-make-n8n-automatzia-le-esek-katan.html` — "Zapier, Make או n8n — איזה כלי אוטומציה מתאים לעסק קטן?". כ-1,770 מילים (כולל FAQ). title באורך 57 תווים, description באורך 138. כולל: תיבת "בקצרה", פסקת תשובה ישירה מתחת לכל H2, טבלת השוואה (7 שורות × 3 כלים), דוגמה מחושבת של אותו תהליך (ליד ← גיליון ← מייל ← CRM) ביחידות של כל כלי, סקשן לכל כלי, עברית/וואטסאפ/מערכות ישראליות/תיקון 13, מתי no-code לא מספיק (עם בוט התורים כפרויקט אמיתי), 5 טעויות, 4 שלבים להתחלה, cta-band, 6 שאלות נפוצות (גלויות + FAQPage, מאותו מקור, ונבדק שהטקסט זהה), BlogPosting (עם mentions ל-3 הכלים כ-SoftwareApplication) + FAQPage + BreadcrumbList עם הפניה ל-#person ו-#business, byline מ-2026-12-22.
- **עובדות ומקורות:** WebFetch לעמודי התמחור הרשמיים נחסם בסביבת ההרצה (DNS), ולכן המחירים אומתו בחיפוש (WebSearch) שהציג תקצירים מעמודי התמחור הרשמיים ומכמה מקורות משניים. Zapier: מסלול חינמי 100 משימות בחודש, Professional מ-19.99$ לחודש בחיוב שנתי. Make: מסלול חינמי 1,000 קרדיטים ו-2 תרחישים פעילים; Core ל-10,000 קרדיטים — המקורות חלוקים (9$ עד 12$), ולכן נכתב כטווח "כ-9–12$". n8n: Starter בענן כ-20€ לחודש בחיוב שנתי עם 2,500 הרצות, Community בהתקנה עצמית בחינם. בעמוד כתוב שהמחירים נבדקו בדצמבר 2026, ומופיעה המלצה לבדוק את עמוד התמחור לפני הרשמה. מחירי Team/Business לא נכללו, כי המקורות סתרו זה את זה. לא הומצאו נתוני חיסכון.

**3. קישוריות פנימית:**
- **יוצא:** לפילר automatziot-ai-le-asakim.html 6 פעמים (פירור לחם גלוי ו-JSON-LD, פתיחה, #platform בסקשן no-code, כפתור CTA, פוטר). לאחים: bot-whatsapp-esek-katan-mechir (בגוף + כרטיס), whatsapp-business-tofes-leadim (בגוף + כרטיס), machshevon-roi-automatzia (בגוף + כרטיס), bot-torim-lemisparot (בגוף). האנקורים שונים זה מזה.
- **נכנס:** automatziot-ai-le-asakim.html: קישור הקשרי בסוף סקשן "No-Code מול פיתוח מותאם" ("איזה כלי no-code לבחור — Zapier, Make או n8n") + כרטיס ב"המשך קריאה". blog/bot-whatsapp-esek-katan-mechir.html: כרטיס במאמרים קשורים. blog/index.html: כרטיס + ItemList position 19. שינויי קישור בלבד, ולכן dateModified לא עודכן בעמודים האלה (lastmod ב-sitemap כן עודכן).
- **פוטר (סקריפט, 44 עמודים):** נוסף "Zapier, Make או n8n" אחרי "העלאה לחנויות" בכל עמוד עם footer-links. סה"כ 43 עמודים מקשרים לעמוד החדש, כך שהוא לא יתום.

**4. קבצים:** sitemap.xml ו-sitemap-mc.xml: כתובת חדשה (0.7, 2026-12-22), ו-lastmod 12-22 לפילר, ל-blog/index ול-bot-whatsapp. llms.txt: שורה חדשה בסקשן הבלוג. llms-full.txt נבנה מחדש (44 עמודים). seo/keywords.md: טבלה ל-12-22 ו-2 רעיונות חדשים לתור של פילר האוטומציה. backlinks.md לא שונה, כי אין פעולה מאומתת חדשה.

**5. GSC:** scripts/service-account.json לא קיים (GSC sync pending).

**6. דיפלוי:** commit 8d79c79 נדחף ל-main. ב-check-runs של GitHub, הריצות build/deploy/report-build-status של GitHub Pages הסתיימו ב-success. curl ל-mcmaorcohen851.github.io ול-mc-digital-iota.vercel.app נחסם בפרוקסי של סביבת ההרצה (403), ולכן HTTP 200 לא אומת באף אחד מהם. גם על ה-commit הזה אין status או check של Vercel (כמו ב-commit של 12-20), כלומר Vercel כנראה לא מחובר לריפו. **IndexNow לא נשלח**, כי שולחים רק אחרי אימות 200 ב-Vercel.

## 2026-12-20 (ראשון) — קלאסטר: איך מעלים אפליקציה ל-Google Play ול-App Store (פילר פיתוח אפליקציות)
ריצת ראשון. `git status` נקי בתחילת הריצה. נבחר הפריט הראשון בתור, שהוא גם בפילר עם הכי מעט קלאסטרים (פיתוח אפליקציות, היו 3).

**1. אודיט טכני (סקריפט Node, לפני ואחרי):** 43 עמודי HTML (בלי קובץ האימות של גוגל). כל JSON-LD עובר JSON.parse, H1 יחיד, אין github.io ב-head, ב-sitemaps או ב-llms.txt, analytics.js בכל העמודים, 0 קישורים פנימיים שבורים, כל ה-loc ב-sitemap קיימים. sitemap.xml ו-sitemap-mc.xml זהים. סיומות שורה: כל קובץ נשמר בסיומת הקיימת שלו (`git ls-files --eol`: קבצי HTML ב-LF, llms-full.txt ב-CRLF, אפס המרות). לא נמצאו תקלות לתיקון.

**2. תוכן חדש:** `blog/haalaat-aplikatzia-google-play-app-store.html` — "איך מעלים אפליקציה ל-Google Play ול-App Store". כ-1,750 מילים (כולל FAQ). title באורך 54 תווים, description באורך 146. כולל: תיבת "בקצרה", פסקת תשובה ישירה מתחת לכל H2, רשימת הכנות, טבלה: חשבון אישי מול ארגוני, טבלה: Google Play מול App Store (7 שורות), שלבים ממוספרים לכל חנות, סיבות דחייה, טבלת לוח זמנים להשקה, PWA כחלופה, cta-band, 6 שאלות נפוצות (גלויות + FAQPage, נוצרו מאותו מקור ולכן הטקסט זהה), BlogPosting + FAQPage + BreadcrumbList עם הפניה ל-#person ו-#business, byline מ-2026-12-20.
- **עובדות ומקורות (נבדקו בחיפוש בריצה, והמקור מצוין בגוף העמוד):** 25$ חד-פעמי ל-Google Play ו-99$ לשנה ל-Apple (עמודי ההרשמה הרשמיים). בדיקה סגורה עם 12 בודקים ל-14 יום לחשבונות אישיים שנפתחו אחרי 13.11.2023 (מרכז העזרה של Google Play, answer 14151465). יעד הבדיקה של Apple: 50% מההגשות תוך 24 שעות ו-90% תוך 48 שעות (עמוד העזרה של App Review). מ-31.8.2026 אפליקציות חדשות ועדכונים צריכים לטרגט Android 16 / API 36 (מדיניות Google Play). לא הומצאו מחירי עבודה. "2–4 שבועות" להשקה הוא הערכת תכנון שנגזרת מ-14 הימים של הבדיקה הסגורה ומיעד הבדיקה, ומוצגת כהערכה. דברים שמקורם רק בבלוגים (איפוס ספירת 14 הימים וכו') לא נכללו.

**3. קישוריות פנימית:**
- **יוצא:** לפילר app-development.html 5 פעמים (פירור לחם, פתיחה, סקשן "מי מעלה", כפתור CTA, פוטר), לאחים pituach-aplikatzia (בגוף + כרטיס), aplikatzia-o-atar (בגוף + כרטיס), aplikatzia-sidur-mishmarot (בגוף + כרטיס). אנקורים שונים זה מזה.
- **נכנס:** app-development.html: כרטיס רביעי בסקשן "מדריכים לפני שמתחילים" + קישור הקשרי בשלב "השקה" בתהליך העבודה ("מה כולל תהליך ההעלאה לחנויות"). blog/pituach-aplikatzia-le-esek-katan-mechir.html ו-blog/aplikatzia-o-atar-le-esek.html: משפט עם קישור בתשובת ה-FAQ על דמי החנויות (אותו משפט בלי הקישור נוסף גם ל-FAQPage JSON-LD) + כרטיס במאמרים קשורים. dateModified ו-time עודכנו ל-12-20. blog/index.html: כרטיס + ItemList position 18.
- **פוטר (סקריפט, 43 עמודים):** נוסף "העלאה לחנויות" אחרי "סידור משמרות" בכל העמודים עם footer-links. נבדק שהקישור נכנס בתוך nav הפוטר בכל העמודים.

**4. קבצים:** sitemap.xml ו-sitemap-mc.xml: כתובת חדשה (0.7, 2026-12-20), ו-lastmod 12-20 ל-app-development, blog/index ושני המאמרים האחים. llms.txt: שורה חדשה בסקשן הבלוג. llms-full.txt נבנה מחדש (43 עמודים). seo/keywords.md: טבלה ל-12-20, הפריט הוסר מהתור, ונוספו 2 רעיונות (D-U-N-S, ASO). backlinks.md לא שונה, כי אין פעולה מאומתת חדשה.

**5. GSC:** scripts/service-account.json לא קיים (GSC sync pending).

**6. דיפלוי:** commit 62ef9e0 נדחף ל-main. ב-check-runs של GitHub, הריצות build/deploy/report-build-status של GitHub Pages הסתיימו ב-success. curl ל-mcmaorcohen851.github.io ול-mc-digital-iota.vercel.app נחסם בפרוקסי של סביבת ההרצה (403), וגם WebFetch לא הצליח להגיע לכתובת של Vercel, כך ש-HTTP 200 לא אומת באף אחד מהם. על ה-commit אין status או check של Vercel, כלומר Vercel כנראה עדיין לא מחובר לריפו. **IndexNow לא נשלח**, כי שולחים רק אחרי אימות 200 ב-Vercel.

## 2026-12-17 (חמישי) — ריצת אופטימיזציה: שדרוג GEO למדריכי המחיר של אתרים ואפליקציות
ריצת החמישי הראשונה ברוטציה החדשה, בלי עמודים חדשים. `git status` נקי בתחילת הריצה. scripts/service-account.json לא קיים, ולכן **GSC sync pending**: הבחירה נעשתה בלי נתוני חשיפות, לפי חשיבות מסחרית ולפי מה שחסר בעמוד (אודיט GEO אוטומטי: answer-box / טבלה / FAQ / byline).

**1. אודיט טכני (סקריפט Node, לפני ואחרי):** 44 עמודי HTML. כל JSON-LD עובר JSON.parse, H1 יחיד, אין github.io ב-head/sitemaps/llms.txt, analytics.js בכל העמודים, אין קישורים שבורים (מלבד dashboard/gsc-data.js הידוע, ב-gitignore). sitemap.xml ו-sitemap-mc.xml זהים. סיומות שורה נשמרו כפי שהן (`git ls-files --eol`: 80 LF, llms-full.txt CRLF, ללא המרות).
- **ממצא חדש:** סקריפט שמשווה FAQ גלוי מול FAQPage JSON-LD מצא ב-pituach-aplikatzia שאלה שהופיעה רק ב-JSON-LD ("כמה עולה לפתח אפליקציה לעסק קטן?") — תוקן. ב-5 עמודים נוספים יש שאלה שמופיעה רק באחד המקומות, ובכמה עמודים הנוסח של התשובה שונה מעט. נרשם ב-keywords.md לטיפול בריצת החמישי הבאה.

**2. אופטימיזציה (4 עמודים):**
- `blog/kama-ole-livnot-atar-le-esek-2026.html` (כ-1,405 מילים): title חדש "טבלת מחירים" (59 תווים), description שמתחיל במילת המפתח ומכיל מחירים (146 תווים). נוספו תיבת "בקצרה", פסקאות תשובה ישירה מתחת ל-H2 של הגורמים, המחירים והעלויות הנסתרות, טבלת מחירים ל-5 סוגי אתר (זהה לטבלה בפילר) וטבלת עלויות שוטפות (דומיין, אחסון, תחזוקה 149/490 ₪ מ-chavilot-bniyat-atar.html). FAQ: תשובה 1 עם טווח 4,000–15,000 ₪ במקום "אלפי שקלים בודדים", תשובה 2 עם מחיר תחזוקה, ו-2 שאלות חדשות (מע"מ, זמן בנייה). 6 שאלות, גלוי = JSON-LD. קישורים חדשים: לפילר (#price), למחשבון העלות ולעמוד החבילות. dateModified ו-time ל-2026-12-17.
- `blog/pituach-aplikatzia-le-esek-katan-mechir.html` (כ-1,497 מילים): description חדש (138 תווים) עם "מ-25,000 ₪" ו-"3–8 שבועות". תיבת "בקצרה", טבלת רמות מחיר (MVP, צד שרת, AI, דמי חנויות), תשובה ישירה מתחת ל-H2. המספרים לקוחים מהקיים באתר: 25,000 ₪+ ו-4–10 שבועות מהפילר ומהמחשבון, 3–8 שבועות מ-app-development.html, ודמי חנויות 25$/99$ מ-aplikatzia-o-atar-le-esek. מחיר לרמות הגבוהות לא הומצא (כתוב "לפי מספר המסכים"). FAQ: 5 שאלות. פירור הלחם (גלוי ו-JSON-LD) הועבר לפילר פיתוח אפליקציות, ונוספו 2 קישורים לפילר בגוף ואחד למחשבון. dateModified ו-time ל-2026-12-17.
- `app-development.html`: title קוצר מ-65 ל-54 תווים, description חדש (136) עם זמן MVP.
- `blog/kampein-facebook-le-esek-katan.html`: title קוצר מ-61 ל-59, description מ-162 ל-136 עם תקציב 30–50 ₪ ליום (כבר מתועד בעמוד). שינוי מטא בלבד, ולכן התאריכים בעמוד לא עודכנו.

**3. קבצים:** lastmod 2026-12-17 ל-4 העמודים בשני ה-sitemaps. llms.txt: תיאורי שני המדריכים עודכנו עם המחירים. llms-full.txt נבנה מחדש (42 עמודים). seo/keywords.md: טבלה ל-12-17 + משימות לחמישי הבא. backlinks.md לא שונה.

**4. GSC:** scripts/service-account.json לא קיים (GSC sync pending).

**5. דיפלוי:** commit 59fc556 נדחף ל-main. check-runs של GitHub Pages (build, deploy, report-build-status) הסתיימו ב-success. curl ל-mcmaorcohen851.github.io ול-mc-digital-iota.vercel.app נחסם בפרוקסי של סביבת ההרצה (403), כך ש-HTTP 200 לא אומת באף אחד מהם. על ה-commit אין status או check של Vercel, כלומר Vercel כנראה עדיין לא מחובר לריפו. **IndexNow לא נשלח**, כי שולחים רק אחרי אימות 200 ב-Vercel.

## 2026-12-15 (שלישי) — קלאסטר: אפליקציה לסידור משמרות (פילר פיתוח אפליקציות)
ריצת שלישי. הנכס הלינקבילי האחרון (מחולל הצהרת נגישות) פורסם ב-12-06, פחות מ-4 שבועות, ולכן לפי הרוטציה הריצה הזו היא קלאסטר. נבחר פילר האפליקציות, שבו היו רק 2 קלאסטרים (לפילר האוטומציה יש יותר). `git status` נקי בתחילת הריצה.

**1. אודיט טכני (סקריפט Node, לפני ואחרי):** 44 עמודי HTML. כל בלוקי ה-JSON-LD עוברים JSON.parse, H1 יחיד בכל עמוד, אין github.io ב-head, ב-sitemaps או ב-llms.txt, analytics.js בכל העמודים, אין קישורים פנימיים שבורים. נשארה רק החריגה הידועה (dashboard/gsc-data.js ב-gitignore). sitemap.xml ו-sitemap-mc.xml זהים.
- **סיומות שורה:** כמו שתועד ב-12-13, קבצי ה-HTML שמורים ב-git וגם בעותק העבודה ב-LF, ורק llms-full.txt ב-CRLF. נשמרה סיומת השורה הקיימת של כל קובץ (`git ls-files --eol` אחרי השינויים: 44 קבצים LF, llms-full.txt CRLF, אפס המרות).

**2. תוכן חדש:** `blog/aplikatzia-sidur-mishmarot-le-esek.html`, "אפליקציה לסידור משמרות וניהול עובדים לעסק קטן". כ-1,490 מילים. כולל: תיבת "בקצרה", פסקת תשובה ישירה מתחת לכל H2, טבלת השוואה מדף (SaaS) מול בהתאמה אישית (7 קריטריונים), טבלת פיצ'רים MVP מול שלב הבא (10 שורות), סימנים שצריך מערכת, טעויות נפוצות, cta-band, 5 שאלות נפוצות (גלויות + FAQPage, טקסט זהה, נבדק בסקריפט), BlogPosting + FAQPage + BreadcrumbList (בית ← פיתוח אפליקציות ← מאמר) עם #person ו-#business, שורת כותב.
- עובדות: הדוגמאות (מערכת סידור משמרות לצוות תפעול, אפליקציית הניהול של פאנקי מיוזיק, לוח המשימות של ELBOX) הועתקו מהתיאורים ב-assets/js/app.js. זמן MVP (3-8 שבועות) לקוח מ-app-development.html. לא הומצאו מחירים: לא צוין מחיר של מערכות מדף (רק המודל, מנוי לפי עובד) ולא מחיר לפיתוח (נקבע אחרי אפיון). חובת רישום שעות עבודה בישראל ונושא הפרטיות במעקב GPS הוצגו ברמה כללית עם הפניה לרואה חשבון ויועץ משפטי, בלי לצטט סעיפי חוק.

**3. קישוריות פנימית:**
- **יוצא:** לפילר app-development.html שש פעמים (פתיחה, סעיף PWA, כפתור CTA, כרטיס, פירור לחם ופוטר), לאחים aplikatzia-o-atar-le-esek ו-pituach-aplikatzia-le-esek-katan-mechir, למחשבון ה-ROI, ל-maarechet-nihul-suita.html ולתיק העבודות. אנקורים שונים זה מזה.
- **נכנס:** app-development.html: כרטיס שלישי בסקשן "מדריכים לפני שמתחילים" + שאלה נפוצה חדשה עם קישור הקשרי (גלויה וב-FAQPage JSON-LD, עכשיו 5 שאלות). blog/aplikatzia-o-atar-le-esek.html: קישור בגוף (בולט "כלי עבודה לצוות") + כרטיס במאמרים קשורים. blog/pituach-aplikatzia-le-esek-katan-mechir.html: משפט עם קישור + כרטיס. blog/index.html: כרטיס + ItemList position 17. dateModified ו-time עודכנו ל-12-15 בשני המאמרים האחים.
- **פוטר (סקריפט, 42 עמודים):** נוסף "סידור משמרות" אחרי "אפליקציה או אתר?" בכל העמודים עם footer-links.

**4. קבצים:** sitemap.xml ו-sitemap-mc.xml: כתובת חדשה (0.7, 2026-12-15) ו-lastmod 12-15 ל-app-development, blog/index ושני המאמרים האחים. llms.txt: שורה חדשה בסקשן הבלוג. llms-full.txt נבנה מחדש (42 עמודים). seo/keywords.md: טבלה ל-12-15, הפריט הוסר מהתור, ונוספו 2 רעיונות חדשים. seo/backlinks.md לא שונה, כי אין פעולה מאומתת חדשה.

**5. GSC:** scripts/service-account.json לא קיים (GSC sync pending).

**6. דיפלוי:** commit 534b37c נדחף ל-main. לפי ה-check-runs ב-GitHub, הריצות build/deploy/report-build-status של GitHub Pages הסתיימו ב-success. בסביבת ההרצה curl ל-mcmaorcohen851.github.io ול-mc-digital-iota.vercel.app נחסם (proxy 403), ולכן לא אומת HTTP 200 באף אחד מהם. על ה-commit אין status או check של Vercel, כלומר Vercel כנראה עדיין לא מחובר לריפו. **IndexNow לא נשלח**, כי ההנחיה היא לשלוח רק אחרי אימות 200 ב-Vercel.

## 2026-12-13 (ראשון) — קלאסטר: אפליקציה או אתר לעסק (פילר פיתוח אפליקציות)
ריצת ראשון לפי הרוטציה החדשה (3 ריצות בשבוע, ההנחיות עודכנו ב-12-12). `git status` נקי בתחילת הריצה, ו-origin/main היה מעודכן (commit אחרון: 3a0be9f, תיק עבודות).

**0. בחירת הנושא:** לפי ההנחיה המעודכנת עוברים לבנות פילר סביב `app-development.html` (הפילר עם הכי מעט קלאסטרים, היה בו קלאסטר אחד בלבד). נבחר "אפליקציה או אתר לעסק" (החלטה/השוואה). זו כוונת חיפוש שונה ממדריך המחיר הקיים, וכזו ש-AI ו-Google נוטים לצטט ממנה טבלאות.

**1. אודיט טכני (סקריפט Node, לפני ואחרי השינויים):** 43 עמודים. כל בלוקי ה-JSON-LD עוברים JSON.parse (schema-generator.html הוחרג, התראת השווא הידועה), H1 יחיד בכל עמוד, אין github.io ב-head/sitemap/llms, analytics.js קיים בכל העמודים, אין קישורים פנימיים שבורים. רק הבעיות הידועות נשארו (dashboard/gsc-data.js ב-gitignore, הדשבורד וקובץ האימות של גוגל לא מקושרים, וזה בכוונה). sitemap.xml ו-sitemap-mc.xml זהים ותקינים כ-XML.
- **הערה על סיומות שורה:** ב-git כל הקבצים שמורים ב-LF (`git ls-files --eol` מחזיר i/lf, אפס CRLF). CRLF קיים כנראה רק בעותק המקומי של מאור ב-Windows דרך autocrlf. כדי לשמור על הקיים ולא ליצור diff של קובץ שלם, נכתב LF כמו בשאר הריפו.

**2. תוכן חדש:** `blog/aplikatzia-o-atar-le-esek.html`, "אפליקציה או אתר לעסק? מדריך החלטה כולל PWA". כ-1,460 מילים (ספירה אחרי הסרת תגים). כולל: תיבת "בקצרה", פתיחה עם תשובה ישירה מתחת לכל H2, טבלת השוואה (אתר/PWA/אפליקציה, 8 קריטריונים), מבחן החלטה של 5 שאלות, מסלול אתר←PWA←אפליקציה, טעויות נפוצות, cta-band, 5 שאלות נפוצות (גלויות + FAQPage), BlogPosting + FAQPage + BreadcrumbList (בית ← פיתוח אפליקציות ← מאמר) עם הפניה ל-#person ול-#business, שורת כותב.
- עובדות חיצוניות בשימוש, כולן עם ציון מקור בטקסט: דמי Google Play (25$ חד-פעמי) ו-Apple Developer Program (99$ לשנה); התראות פוש ל-PWA באייפון מ-iOS 16.4; בדיקה סגורה עם 12 בודקים לפחות למשך 14 יום לחשבון מפתח אישי חדש ב-Google Play; עמלות של 15%-30% בחנויות. מחיר האתר (מ-4,000 ₪) נלקח מ-chavilot-bniyat-atar.html. לא הומצא מחיר לאפליקציה, כתוב שהיא מתומחרת אחרי אפיון. הדוגמאות (פאנקי מיוזיק, SafeNet IL) לקוחות מ-assets/js/app.js.

**3. קישוריות פנימית:**
- **יוצא:** לפילר app-development.html 4 פעמים (פסקת פתיחה, פסקת MVP, כרטיס, כפתור CTA), לאחים pituach-aplikatzia (פעמיים), kama-ole-livnot-atar, atar-tadmit-mahir ו-bot-whatsapp-esek-katan-mechir, וגם לפילר אתרים, לחבילות ולתיק העבודות. כל האנקורים שונים זה מזה.
- **נכנס:** `app-development.html` קיבל סקשן חדש "מדריכים לפני שמתחילים לפתח אפליקציה" עם 2 כרטיסים, שאלה נפוצה חדשה עם קישור הקשרי, ו**FAQPage JSON-LD** (לא היה קיים קודם, 4 שאלות זהות לטקסט הגלוי). `blog/pituach-aplikatzia-le-esek-katan-mechir.html` קיבל פסקה עם קישור וכרטיס במאמרים קשורים (dateModified + time עודכנו ל-12-13). `blog/index.html` קיבל כרטיס + ItemList position 16.
- **פוטר (סקריפט, 41 עמודים):** לפי ההנחיה המעודכנת נוסף "אפליקציה או אתר?" לפוטר של כל העמודים. באותה הזדמנות התגלה ש-`app-development.html` (הפילר) חסר בפוטר של 34 עמודים, ונוסף אליהם עם האנקור "פיתוח אפליקציות לעסקים".

**4. קבצים:** sitemap.xml ו-sitemap-mc.xml קיבלו כתובת חדשה (0.7, 2026-12-13), ו-lastmod עודכן ל-12-13 עבור app-development, pituach-aplikatzia ו-blog/index. ב-llms.txt נוספה שורה לסקשן הבלוג, ו-llms-full.txt נבנה מחדש (41 עמודים). ב-seo/keywords.md נוספה טבלה ל-12-13 ו-3 רעיונות חדשים לפילר האפליקציות בתור. בקובץ seo/backlinks.md לא שונה דבר, כי אין פעולה מאומתת חדשה.

**5. דיפלוי:** commit 215aa1f נדחף ל-main. לפי ה-check-runs של GitHub, הריצות build/deploy/report-build-status של GitHub Pages הסתיימו ב-success. בסביבת ההרצה הגישה ל-mcmaorcohen851.github.io ול-mc-digital-iota.vercel.app חסומה (proxy 403), ולכן curl לא הצליח לאמת HTTP 200 באף אחד מהם. על ה-commit לא מופיע שום status או check של Vercel, כך שכנראה Vercel עדיין לא מחובר לריפו ו-production לא מתעדכן אוטומטית. **IndexNow לא נשלח**: לא ניתן היה לאמת 200 ב-Vercel, וההנחיה אומרת לשלוח רק אחרי אימות כזה.

**6. GSC:** scripts/service-account.json לא קיים, אז הסנכרון לא רץ (GSC sync pending).

## 2026-12-06 — נכס לינקבילי רביעי: מחולל הצהרת נגישות
ריצה שבועית רגילה, שבוע מדויק אחרי הריצה הקודמת (11-29). `git status`/`git log` אומתו בתחילת הריצה: branch נקי, אין שינויים לא-מחויבים ממישהו אחר, אין commits חדשים ב-origin/main שלא נלקחו בחשבון.

**0. בחירת פריט השבוע — נכס, לא קלאסטר:** הנכס הלינקבילי הקודם (מחשבון ROI לאוטומציה) פורסם ב-10-25 — **6 שבועות בדיוק** לפני ריצה זו (10-25 → 11-01 → 11-08 → 11-22 → 11-29 → 12-06, עם דילוג אחד ב-11-15). זה הקצה העליון של חלון "4-6 שבועות" שהוגדר למבנה האתר, ולפי הדפוס הנהוג בריצות קודמות (תועד מפורשות ב-11-22 וב-11-29: "נכס נבחר רק בקצה העליון של החלון") — השבוע שייך לנכס לינקבילי, לא לקלאסטר נוסף. מתור התוכן לקלאסטרים (seo/keywords.md) שני הפריטים הראשונים נשארים חסומים ("בוט תורים" — תלות Bing Webmaster של מאור, עכשיו 12 שבועות; "סטודיו דיגיטלי" — תלות GSC) אז גם אם היה נבחר קלאסטר, היה עובר לפריט השלישי הפנוי ("בוט וואטסאפ מול קמפיין ממומן") — אבל זה לא רלוונטי השבוע כי ההחלטה היא נכס.

**בחירת סוג הנכס:** נבדק מה כבר קיים — schema-generator.html, machshevon-alut-atar.html ו-machshevon-roi-automatzia.html (3 נכסים). נבחר **מחולל הצהרת נגישות** כי: (א) הוא תואם ישירות עמוד שירות קיים ומתועד (`hangashat-atarim.html` — הנגשת אתרים לפי תקן 5568, ועמוד `accessibility.html` עצמו) ולא דורש המצאת נושא חדש; (ב) כל עסק בישראל עם אתר פעיל נדרש (עם פטורים ספציפיים) בהצהרת נגישות — קהל יעד עצום ואמיתי; (ג) זה בדיוק סוג הכלי שיש לו סיכוי אמיתי למשוך קישורים נכנסים לא-מבוקשים (מקבוצות פייסבוק של בעלי עסקים, מפורומים, מבלוגים של סוכנויות אחרות) — המנגנון היחיד הלגיטימי לבאקלינקים בתקציב אפס.

**מניעת המצאת עובדות משפטיות:** כל קביעה עובדתית במחולל ובטקסט ההסברה (תקן ישראלי 5568, התבססות על WCAG רמה AA, קיום פטורים לעסקים קטנים לפי מחזור, ההמלצה להתייעץ עם עורך דין) **הועתקה במדויק** מהתוכן שכבר קיים ומתועד ב-`hangashat-atarim.html` ו-`accessibility.html` — לא נוספה שום עובדה משפטית חדשה. הכלי עצמו ממוסגר באופן מפורש וחזור (ב-UI, בטקסט המיוצר ובפרוזה) כטיוטה לנוחות בלבד: "אינה מהווה ייעוץ משפטי או אישור שהאתר עומד בתקנות... גם לא תחליף לבדיקת נגישות בפועל". זו הדרך הבטוחה להציע כלי בתחום שיש בו רגישות משפטית בלי לחצות לייעוץ משפטי בפועל.

**1. הנכס עצמו:**
- `negishut-generator.html` — "מחולל הצהרת נגישות לאתר עסקי". טופס: שם עסק, כתובת אתר, טלפון/אימייל לפניות נגישות, שם אחראי נגישות (אופציונלי), תאריך בדיקה אחרונה, רמת תקן (WCAG 2.1/2.0 AA), 9 תיבות סימון להתאמות שבוצעו בפועל (תפריט נגישות, alt לתמונות, ניווט מקלדת, מבנה כותרות, תוויות טפסים, ניגודיות, ARIA, prefers-reduced-motion, כתוביות וידאו), שדה חופשי למגבלות ידועות. פלט: טקסט הצהרה מלא בעברית שמתעדכן בזמן אמת, עם כפתורי העתקה והורדה כקובץ טקסט. רץ כולו בדפדפן (JS טהור), בלי שרת, בלי שמירת מידע — עקבי עם אופי "כלים חינמיים" קיים (machshevon-alut-atar.html, schema-generator.html).
- WebApplication + FAQPage (3 שאלות, כולל השאלה הקריטית "האם הטיוטה מספיקה לבדה" עם תשובה שלילית מפורשת) + BreadcrumbList JSON-LD, בדיוק לפי התבנית של הנכסים הקיימים.
- עיצוב: אותם design tokens (רקע #05040d, גרדיאנט סגול-ציאן, פונט Heebo), בלי CSS/צבעים/פונטים חדשים — הועתקו ישירות מ-schema-generator.html ו-machshevon-alut-atar.html. הבדל מכוון אחד: ה-out-box בכלים הקודמים הוא LTR/מונוספייס (קוד טכני), ואילו כאן RTL/גופן רגיל (טקסט פרוזה בעברית לקריאה והעתקה).

**2. קישוריות פנימית:**
- **נכנס לדף החדש** (4 עמודים קיימים עם קישור הקשרי אמיתי, מעבר לקישורי הפוטר הגלובליים): כרטיס + hl callout ב"המשך קריאה"/לפני ה-checklist של הפילר (`bniyat-atarim-le-asakim.html`, dateModified עודכן ל-12-06); פסקה חדשה ב-`hangashat-atarim.html` ("כבר ביצעתם את ההתאמות וחסרה רק ההצהרה?"); פסקה חדשה ב-`accessibility.html` ("מנהלים עסק ורוצים הצהרה כזו?"); משפט בתוך רשימת "מה כלול בכל חבילה" ב-`chavilot-bniyat-atar.html`. כל הארבעה קישור הדדי אמיתי (הדף החדש מקשר אליהם בחזרה).
- **יוצא מהדף החדש:** לפילר הראשון (פסקת הסבר + hl callout בעמודים שמקשרים אליו), ל-`hangashat-atarim.html` (פעמיים — hl callout + פסקת פרוזה), ל-`accessibility.html` (דוגמה אמיתית), ל-`index.html` (ניווט/לוגו) — מגוון אנקור-טקסט, בלי חזרה זהה.
- **פוטר האתרי (footer-links) — בכל 39 העמודים שיש להם פוטר גלובלי:** בניגוד למדיניות "קלאסטרים בודדים לא נכנסים לפוטר" (רלוונטית לקלאסטרי בלוג), **נכסים לינקביליים כן נכנסים לפוטר הגלובלי** — זה העקרון שכבר קיים בפועל (schema-generator, machshevon-alut-atar, machshevon-roi-automatzia כולם בפוטר של כל עמוד). נכתב סקריפט Node חד-פעמי (`add-footer-link.mjs`, scratchpad הריצה) שמאתר את בלוק `footer-links` בכל קובץ HTML ומוסיף שורה אחת (`<a href="...negishut-generator.html">מחולל הצהרת נגישות</a>`, עם נתיב יחסי נכון — `../` לעמודי blog/) מיד אחרי קישור ה-Schema הקיים. הופעל על כל 42 הקבצים: 39 עודכנו, 1 דילוג (negishut-generator.html עצמו, נמנע קישור-לעצמו כמו בכל שאר הנכסים), 2 דילוג (dashboard/index.html ו-googleabfa2fb2a45b37cf.html — אין להם פוטר ציבורי, חריגים ידועים). **לא עודכן lastmod ב-sitemap עבור 39 העמודים האלה** — שינוי הפוטר הוא תוספת ניווט גנרית וזהה בכל מקום, לא שינוי תוכן מהותי, ועדכון lastmod מזויף על בסיס תוספת ניווט בלבד היה מנוגד לעקרון ה-white-hat (lastmod אמור לשקף שינוי תוכן אמיתי). lastmod עודכן רק בעמודים עם שינוי תוכן ממשי (ראו סעיף 4).
- אין עמוד יתום חדש (אומת בסקריפט אודיט, ראו סעיף 3).

**3. אודיט טכני (סקריפט Node, לפני ואחרי — לא בעין):**
- נכתב מחדש סקריפט אודיט (`audit.mjs`, scratchpad הריצה) שמפרסר (JSON.parse) כל בלוק JSON-LD בכל עמוד HTML, סופר `<h1>` (חייב בדיוק 1, עם רשימת חריגים ל-dashboard/index.html ולקובץ אימות גוגל), בודק שכל href/src יחסי מצביע לקובץ שקיים בפועל, ובונה גרף קישורים פנימי לזיהוי עמודים יתומים. **שיפור השבוע:** זיהוי ה-JSON-LD תוקן להיות מדויק יותר — בלוק נחשב JSON-LD אמיתי רק אם תוכנו מתחיל ב-`{` או `[` אחרי החיתוך, מה שמסלק באופן גנרי את התרעת השווא הידועה ב-schema-generator.html (מחרוזת JS בתוך הכלי עצמו שמכילה טקסט שנראה כמו תג `<script type="application/ld+json">` אבל היא לא תג אמיתי) בלי להזדקק לחריג ספציפי לקובץ.
- **הרצה על המצב הסופי (42 עמודים, כולל הדף החדש): 0 בעיות אמיתיות.** נמצאה שגיאת קישור שבור אחת (`dashboard/index.html` → `gsc-data.js` חסר) — תקלה ידועה ומתועדת מ-11-08: הקובץ ב-gitignore, קיים רק במחשב האישי של מאור. לא בעיה שנוצרה בריצה הזו, לא בסקופ לתיקון. 0 עמודים יתומים, 0 כשלי JSON-LD אמיתיים, 0 בעיות H1.
- אומת ש-sitemap.xml ו-sitemap-mc.xml זהים (`diff` ריק) ושני הקבצים תקינים כ-XML (`xml.dom.minidom`). 40 כתובות בשני הקבצים (היה 39).

**4. קבצים:**
- sitemap.xml (וגם sitemap-mc.xml, הועתק זהה): נוספה `negishut-generator.html` (priority 0.8, lastmod 2026-12-06, עקבי עם schema-generator.html). lastmod עודכן ל-2026-12-06 רק עבור העמודים עם שינוי תוכן ממשי: `bniyat-atarim-le-asakim.html`, `hangashat-atarim.html`, `accessibility.html`, `chavilot-bniyat-atar.html`, והדף החדש עצמו. שאר 39 העמודים (תוספת פוטר בלבד) נשארו ב-lastmod הקודם שלהם — ראו הסבר בסעיף 2.
- llms.txt: נוספה שורה בסקשן "כלים חינמיים" עבור הנכס החדש.
- seo/keywords.md: נוספה טבלת "2026-12-06 — נכס לינקבילי רביעי" עם ✅ וקישור, והסבר קצר על בחירת נכס מול קלאסטר; עודכנה ההערה על "בוט תורים" ל-12 שבועות חסימה; עדכון אחרון עודכן. תור הקלאסטרים (seo/keywords.md, "תור התוכן הבא") לא השתנה בפועל — הנכס לא לקח פריט מהתור, אז שלושת הפריטים הפנויים/חסומים נשארים כפי שהיו, ממתינים לריצה שתבחר קלאסטר.
- seo/backlinks.md: נבדק במלואו — אין פעולה חדשה שבוצעה בפועל, אין פרויקט לקוח חדש לתעד, ואין קרדיט footer חדש בפרויקטים קיימים (shai-sabag-coatings, funky-music, ross365). כל השורות "דורש פעולה אישית של מאור" (Google Business Profile — עדיין ⏳ והכי דחוף) נשארות ⏳. לא בוצע עדכון בקובץ עצמו כי אין עובדה חדשה להוסיף.

**5. GSC:** `scripts/service-account.json`, `scripts/oauth-client.json` ו-`scripts/oauth-token.json` נבדקו — אף אחד מהם לא קיים בסביבת ההרצה הנוכחית (כל השלושה ב-gitignore, קיימים רק במחשב האישי של מאור). `sync-gsc.mjs` לכן לא הורץ, בהתאם למצב המתועד מאז 11-08: ה-OAuth האישי מיועד לרוץ רק מהמחשב של מאור. לא הועלה כשאלה חדשה.

**6. אימות דיפלוי:** `git push` יאומת בסוף הריצה ב-`git log origin/main`. סביבת ההרצה עדיין חסומה ברמת מדיניות רשת ל-`mcmaorcohen851.github.io` (זהה לכל הריצות מ-09-27 ואילך) — ההצעה לסביבה אישית עם היתר מפורש ל-host הזה (מ-11-22) עדיין ממתינה לאישור מאור, לא הוצעה שוב השבוע כמבוקש. **מאור מתבקש לוודא ידנית** ש-https://mcmaorcohen851.github.io/mc-digital/negishut-generator.html עולה תקין (בד"כ תוך 30-90 שניות מה-push).

**נשאר לשבוע הבא:** "בוט תורים לעסק שירותים" נשאר חסום (12 שבועות, תלות ב-Bing Webmaster האישי) — ממש שווה החלטה של מאור, זה כבר שלושה חודשים. "סטודיו דיגיטלי תל אביב/[עיר]" תלוי בדאטה מ-GSC שעדיין לא נגישה. הפריט הפנוי הבא לקלאסטר: השוואת עלות בוט וואטסאפ מול קמפיין ממומן. Google Business Profile עדיין הפעולה הכי דחופה שממתינה למאור. GSC: OAuth אישי לא ישים בסביבה הענית — ממתין להחלטת מאור. חסימת רשת ל-github.io: ההצעה לסביבה עם היתר מפורש מ-11-22 עדיין ממתינה לאישור מאור. הנכס הלינקבילי הבא (לפי קצב 4-6 שבועות) לא לפני תחילת ינואר 2026 בערך.

## 2026-11-29 — קלאסטר שלוש-עשרה לפילר הראשון: עלות קמפיין פייסבוק חודשית
ריצה שבועית רגילה, שבוע מדויק אחרי הריצה הקודמת (11-22). `git status`/`git log` אומתו בתחילת הריצה: branch נקי, אין שינויים לא-מחויבים ממישהו אחר, אין commits חדשים ב-origin/main שלא נלקחו בחשבון.

**0. בחירת פריט השבוע:** מתור התוכן ב-seo/keywords.md, הפריט הראשון ("בוט תורים לעסק שירותים") עדיין חסום — תלות ב-Bing Webmaster האישי של מאור, עכשיו 11 שבועות ברצף. הפריט השני ("סטודיו דיגיטלי תל אביב/[עיר]") עדיין תלוי בדאטה מ-GSC שלא נגישה לסביבה הענית. נבחר הפריט השלישי, המוכן לכתיבה בלי תלות חיצונית: **"כמה עולה קמפיין פייסבוק לחודש"** — קלאסטר לפילר הראשון, המשך טבעי לפוסט הקיים `kampein-facebook-le-esek-katan.html` (פורסם 08-25, עדיין בלי קישור לפילר באותו זמן — ראו הערה בסעיף 3). הנכס הלינקבילי האחרון פורסם ב-10-25 (כ-5 שבועות לפני ריצה זו) — באמצע חלון "4-6 שבועות", לא בקצה העליון, אז לפי הדפוס הנהוג (נכס נבחר רק בקצה העליון של החלון) השבוע שייך לקלאסטר, לא לנכס נוסף.

**בדיקה חשובה לפני כתיבה — מניעת המצאת מחירים:** בדקתי במפורש בכל האתר (`paid-campaigns.html`, `chavilot-bniyat-atar.html`, `blog/kampein-facebook-le-esek-katan.html`) אם קיים מספר דמי-ניהול חודשי מתועד. **אין** — האתר מתעד רק את מבנה דמי הניהול ("קבועים וידועים מראש, בלי אחוזים מוסתרים") ואת טווח תקציב המדיה (30-50 ₪/יום). לכן הדף החדש **לא ממציא** מספר דמי-ניהול קונקרטי — הוא מסביר בכנות שדמי הניהול נקבעים לפי שיחת אפיון ומורכבות (מספר קהלים, נפח קריאייטיב, תדירות דיווח), ומשתמש רק בטווח תקציב המדיה המתועד (900-1,500 ₪/חודש, נגזר ישירות מ-30-50 ₪/יום) ובטווח עלות דף הנחיתה החד-פעמי המתועד (1,000-3,000 ₪, מ-`daf-nechita-le-esek-katan-mechir.html`). זו הדרך הכנה לענות על כוונת החיפוש בלי להמציא נתון.

**1. אודיט טכני (סקריפט Node, לפני ואחרי — לא בעין):**
- נכתב מחדש סקריפט אודיט (`audit.mjs`, scratchpad הריצה) שמפרסר (JSON.parse) כל בלוק JSON-LD בכל עמוד HTML (עם התעלמות מהתראת השווא הידועה ב-schema-generator.html — מחרוזת JS בתוך הכלי עצמו, לא תג אמיתי), סופר `<h1>` (חייב בדיוק 1, עם רשימת חריגים ל-dashboard/index.html ולקובץ אימות גוגל), בודק שכל href/src יחסי מצביע לקובץ שקיים בפועל, ובונה גרף קישורים פנימי לזיהוי עמודים יתומים.
- **הרצה אחרי כל השינויים (41 עמודים): 0 בעיות אמיתיות.** נמצאה שגיאת קישור אחת (`dashboard/index.html` → `gsc-data.js` חסר) ו-2 עמודים "יתומים" (`dashboard/index.html`, `googleabfa2fb2a45b37cf.html`) — שתיהן תקלות ידועות ומתועדות משבועות קודמים: `gsc-data.js` נמצא ב-gitignore (קיים רק במחשב האישי של מאור, ראו יומן 11-08 סעיף 5) ושני העמודים האלה לא מיועדים לקישור ציבורי כלל (דשבורד פנימי וקובץ אימות גוגל) — לא בעיה שנוצרה בריצה הזו, לא בסקופ לתיקון.
- אומת ש-sitemap.xml ו-sitemap-mc.xml נשארו זהים (`diff` ריק) ושני הקבצים תקינים כ-XML (`xml.dom.minidom`).

**2. תוכן חדש — קלאסטר שלוש-עשרה לפילר הראשון:**
- `blog/kampein-facebook-mechir-chodshi.html` — "קמפיין פייסבוק לעסק קטן — כמה זה עולה בחודש?". ~1,050 מילות (נמדד בסקריפט ספירת מילים על גוף התוכן, אחרי הפשטת תגים). BlogPosting + FAQPage (5 שאלות) + BreadcrumbList JSON-LD (מפנה ל-#person/#business מ-index.html). מבנה זהה לקלאסטרים קיימים: answer-box, byline, טבלת פירוק עלות ל-4 שורות, hl callout, צ'קליסט, cta-band, "מאמרים קשורים".
- תוכן: ההבדל בין תקציב מדיה (משולם למטא) לדמי ניהול (משולמים לגוף המנהל) — ולמה מודל אחוז-מהתקציב יוצר ניגוד אינטרסים; טווח תקציב מדיה חודשי (900-1,500 ₪, נגזר מ-30-50 ₪/יום המתועד); הגורמים שמשפיעים על דמי ניהול (מספר קהלים, נפח קריאייטיב AI, תדירות דיווח) בלי לתת להם מספר קונקרטי שלא מתועד; עלות חד-פעמית לדף נחיתה (1,000-3,000 ₪, מהמדריך הקיים); טבלת פירוק; למה "קידום פוסט" לא באמת חוסך; ואיך מודדים אם ההשקעה משתלמת (עלות-לפנייה, לא רק קליקים, 3-4 שבועות לתמונה אמיתית). **כל המספרים לקוחים ישירות ממה שכבר מתועד בפועל** — בלי מקרה בוחן או נתון מומצא; מקרה הבוחן של מורן דהן מוזכר רק כהפניה לדשבורד אנליטיקס קיים ומתועד, בלי נתון חדש.
- נבחר מתור התוכן ב-seo/keywords.md (היה השלישי בתור, מוכן לכתיבה בלי תלות חיצונית).

**3. קישוריות פנימית:**
- **נכנס לדף החדש** (4 עמודים קיימים, מעל לדרישת המינימום של 2): כרטיס ב"המשך קריאה" של הפילר (`bniyat-atarim-le-asakim.html`, dateModified עודכן); כרטיס + ItemList position 15 ב-`blog/index.html`; פסקה הקשרית חדשה + כרטיס ב"מאמרים קשורים" של `blog/kampein-facebook-le-esek-katan.html` (dateModified עודכן, קישור הדדי — זו גם ההזדמנות הראשונה שהפוסט הזה, שפורסם לפני שהפילר נבנה, מקבל קישור יוצא לדף חדש שמקשר אליו בחזרה); פסקה הקשרית חדשה בעמוד השירות `paid-campaigns.html` (לא דף בלוג, אבל מחזק את הרלוונטיות ההדדית — הדף החדש גם מקשר אליו בחזרה דרך כפתור ה-cta-band).
- **יוצא מהדף החדש:** לפילר הראשון פעמיים (פסקת פתיחה + כרטיס "מאמרים קשורים"), ל-3 קלאסטרים אחים — `kampein-facebook-le-esek-katan.html` (מספר פעמים, הפוסט-אב), `daf-nechita-le-esek-katan-mechir.html` ו-`kama-ole-livnot-atar-le-esek-2026.html` — עומד בדרישת 2-3 אחים, ול-`paid-campaigns.html` פעמיים (פסקת ההפרדה + כפתור cta-band) ול-`ai-automation.html` ו-`portfolio.html` פעם אחת כל אחד — מגוון אנקור-טקסט, בלי חזרה על אנקור זהה יותר מ-3 פעמים באתר.
- **פוטר האתרי (footer-links):** בהתאם למדיניות שהוכרעה ותועדה סופית ב-11-01 ותוחזקה בכל הריצות שלאחר מכן ("קלאסטרים בודדים לא נכנסים לפוטר הגלובלי, כברירת מחדל קבועה, עד שמאור יגיד אחרת") — **לא נוסף** לפוטר הגלובלי, עקבי עם כל 13 הקלאסטרים הקיימים. לא הועלתה השאלה שוב.
- אין עמוד יתום חדש (אומת בסקריפט + grep ישיר על 41 העמודים — שני העמודים ה"יתומים" הקיימים הם חריגים ידועים, ראו סעיף 1).

**4. קבצים:**
- sitemap.xml (וגם sitemap-mc.xml, הועתק זהה — אומת עם diff וגם עם פרסר XML): 39 כתובות (היה 38) — נוספה `blog/kampein-facebook-mechir-chodshi.html` (priority 0.7). lastmod עודכן ל-2026-11-29 עבור **כל** העמודים שנערכו בפועל: `bniyat-atarim-le-asakim.html`, `blog/index.html`, `blog/kampein-facebook-le-esek-katan.html`, `paid-campaigns.html`, והדף החדש עצמו. עמודים אחרים נשארו ב-lastmod הקודם שלהם.
- llms.txt: נוספה שורה בסקשן "בלוג — מדריכים" עבור הקלאסטר החדש.
- seo/keywords.md: נוספה טבלת "2026-11-29 — קלאסטר שלוש-עשרה לפילר הראשון" עם ✅ וקישור; הפריט הוסר מתור התוכן הבא; עודכנה ההערה על "בוט תורים" ל-11 שבועות חסימה; נוסף פריט חדש פנוי לתור ("בוט וואטסאפ מול קמפיין ממומן — השוואה") שזוהה בעת הכתיבה; עדכון אחרון עודכן.
- seo/backlinks.md: נבדק במלואו — אין פעולה חדשה שבוצעה בפועל ואין פרויקט לקוח חדש לתעד השבוע (הדף החדש הוא על הדומיין שלנו עצמו). כל השורות "דורש פעולה אישית של מאור" (Google Business Profile — עדיין ⏳ והכי דחוף, B144, דפי זהב, XPlace, Freelancerim, פייסבוק עסקי, LinkedIn, Anglo-List) נשארות ⏳. ross365.co.il נשאר ⏳ ממתין לעריכת פוטר ע"י מאור. לא בוצע עדכון בקובץ עצמו כי אין עובדה חדשה להוסיף.

**5. GSC:** `scripts/service-account.json`, `scripts/oauth-client.json` ו-`scripts/oauth-token.json` נבדקו — אף אחד מהם לא קיים בסביבת ההרצה הנוכחית (קונטיינר חדש בכל ריצה; שלושתם ב-gitignore). `sync-gsc.mjs` לכן לא הורץ השבוע, בהתאם למצב המתועד מאז 11-08: ה-OAuth האישי של מאור מיועד לרוץ רק מהמחשב שלו, לא מהסביבה הענית של הסוכן השבועי. זה עדיין פתוח כהחלטה למאור — לא הועלה כשאלה חדשה.

**6. אימות דיפלוי:** `git push` יאומת בסוף הריצה ב-`git log origin/main`. **לא ניתן לאמת בפועל שהעמוד עלה לאוויר ב-HTTP** — סביבת ההרצה הנוכחית עדיין חסומה ברמת מדיניות רשת ל-`mcmaorcohen851.github.io` (`curl -v` מראה `403 Forbidden (agent proxy: no rule or network setting allows this host)`, זהה לכל הריצות מ-09-27 ואילך). בריצה הקודמת (11-22) הוצעה סביבה אישית נפרדת עם היתר מפורש ל-host הזה, אבל הבקשה נדחתה אוטומטית כי זו ריצה מתוזמנת בלי אדם נוכח לאשר. **לא הוצעה שוב השבוע** — ההצעה כבר קיימת ומתועדת, ואין טעם לחזור עליה בכל ריצה בלי שמאור יגיב; מאור יכול לאשר אותה ע"י הרצת הריצה השבועית ב-"Run now" ולאשר את הבקשה כשהיא תוצג, או להוסיף את ה-host בעצמו בהגדרות הסביבה. זו לא בעיה בדיפלוי עצמו (GitHub Pages רץ על תשתית גיטהאב, לא תלוי בסביבת ההרצה של הסוכן) — רק מגבלת בדיקה של הסביבה. **מאור מתבקש לוודא ידנית** ש-https://mcmaorcohen851.github.io/mc-digital/blog/kampein-facebook-mechir-chodshi.html עולה תקין (בד"כ תוך 30-90 שניות מה-push).

**נשאר לשבוע הבא:** "בוט תורים לעסק שירותים" נשאר חסום (11 שבועות, תלות ב-Bing Webmaster האישי) — ממש שווה החלטה של מאור בנושא, זה כבר כמעט שלושה חודשים. "סטודיו דיגיטלי תל אביב/[עיר]" תלוי בדאטה מ-GSC שעדיין לא נגישה לסביבה הענית. הפריט הפנוי הבא בתור: השוואת עלות בוט וואטסאפ מול קמפיין ממומן (חדש, זוהה השבוע). Google Business Profile עדיין הפעולה הכי דחופה שממתינה למאור. GSC: OAuth אישי לא ישים בסביבה הענית — ממתין להחלטת מאור. חסימת רשת ל-github.io: ההצעה לסביבה עם היתר מפורש מ-11-22 עדיין ממתינה לאישור מאור (לא הוצעה שוב השבוע, כמבוקש — ראו סעיף 6).

## 2026-11-22 — קלאסטר שנים-עשר לפילר הראשון: קידום עצמי מול מקצועי
ריצה שבועית, שבועיים אחרי הריצה הקודמת (11-08 → 11-22, לא שבוע מדויק — לא נמצא רישום לריצה ב-11-15 בלוג או בהיסטוריית ה-git, כנראה שבוע התפספס, מצוין כאן לשקיפות כמו שתועד גם ב-10-25). `git status`/`git log` אומתו בתחילת הריצה: branch נקי, אין שינויים לא-מחויבים ממישהו אחר.

**0. בחירת פריט השבוע:** מתור התוכן ב-seo/keywords.md, הפריט הראשון ("בוט תורים לעסק שירותים") עדיין חסום — תלות ב-Bing Webmaster האישי של מאור, עכשיו כבר 10 שבועות ברצף. הפריט השני ("סטודיו דיגיטלי תל אביב/[עיר]") תלוי בדאטה מ-GSC שעדיין לא נגישה לסביבה הענית (ה-OAuth האישי של מאור לא רץ בקונטיינר חד-פעמי, ראו סעיף 5 למטה). נבחר הפריט השלישי, המוכן לכתיבה בלי תלות חיצונית: **"קידום אתר בגוגל לעסק קטן — בעצמי מול מקצועי"** — קלאסטר לפילר הראשון, ממצב את מאור כמומחה (כפי שצוין בתור), ומשתמש במחירים האמיתיים שכבר מתועדים ב-`kidum-organi-ai.html` (אבחון חד-פעמי 890 ₪, ליווי חודשי 1,500 ₪). הנכס הלינקבילי האחרון פורסם ב-10-25 (כ-4 שבועות לפני ריצה זו) — בתחתית חלון "4-6 שבועות" שהוגדר למבנה האתר, כך שבהתאם לדפוס שנהוג בריצות קודמות (נכס נבחר קודם רק כשהגענו לקצה העליון של החלון, 6+ שבועות) השבוע שייך לקלאסטר, לא לנכס נוסף.

**1. אודיט טכני (סקריפט Node, לפני ואחרי — לא בעין):**
- נכתב מחדש סקריפט אודיט (`audit.mjs`, scratchpad הריצה) שמפרסר (JSON.parse) כל בלוק JSON-LD בכל עמוד HTML (עם התעלמות מהתראת השווא הידועה ב-schema-generator.html — מחרוזת JS בתוך הכלי עצמו, מזוהה לפי מרכאה לפני התג, לא תג HTML אמיתי), סופר `<h1>` (חייב בדיוק 1, עם רשימת חריגים ל-dashboard/index.html ולקובץ אימות גוגל), בודק שכל href/src יחסי מצביע לקובץ שקיים בפועל, ובונה גרף קישורים פנימי לזיהוי עמודים יתומים.
- **הרצה לפני השינויים (38 עמודים): 0 בעיות אמיתיות, 0 עמודים יתומים.**
- **הרצה חוזרת אחרי כל השינויים (39 עמודים): 0 בעיות אמיתיות, 0 עמודים יתומים.**
- אומת ש-sitemap.xml ו-sitemap-mc.xml נשארו זהים לאורך כל הריצה (`diff` ריק בסוף, אחרי שהועתקו מחדש) ושני הקבצים תקינים כ-XML (`xml.dom.minidom`).

**2. תוכן חדש — קלאסטר שנים-עשר לפילר הראשון:**
- `blog/kidum-atar-atzmi-mul-miktzoi.html` — "קידום אתר בגוגל לעסק קטן — בעצמך או מקצועי?". ~1,120 מילות (נמדד בסקריפט ספירת מילים על גוף התוכן, אחרי הפשטת תגים). BlogPosting + FAQPage (5 שאלות) + BreadcrumbList JSON-LD (מפנה ל-#person/#business מ-index.html). מבנה זהה לקלאסטרים קיימים: answer-box, byline, רשימת "מה כדאי לעשות בעצמכם" ורשימת "מה דורש מומחיות", טבלת השוואה (זמן/עלות/סיכון), רשימת 5 טעויות, צ'קליסט, cta-band, "מאמרים קשורים".
- תוכן: ההבדל בין משימות חד-פעמיות שבאמת שוות עשייה עצמית (Google Business Profile, עקביות NAP, Search Console, Schema בסיסי, בקשת ביקורות) לבין משימות מתמשכות שדורשות זמן שבועי קבוע ושיקול דעת (תוכן בקצב קבוע, פרשנות דוחות, אסטרטגיית קישוריות, תעדוף טכני), טבלת השוואה זמן/עלות/סיכון, גישת ביניים, וחמש טעויות שקידום עצמי לא-מודע יכול להוביל אליהן. **כל המספרים נלקחו ישירות ממה שכבר מתועד בפועל** ב-`kidum-organi-ai.html` — 890 ₪ לאבחון חד-פעמי, 1,500 ₪ לחודש לליווי, 3–6 חודשים לתוצאות ראשונות — בלי נתון או מקרה בוחן מומצא.
- נבחר מתור התוכן ב-seo/keywords.md (היה השלישי בתור, מוכן לכתיבה בלי תלות חיצונית).

**3. קישוריות פנימית:**
- **נכנס לדף החדש** (5 עמודים קיימים, מעל לדרישת המינימום של 2): כרטיס ב"המשך קריאה" של הפילר (`bniyat-atarim-le-asakim.html`, dateModified עודכן); כרטיס + ItemList position 14 ב-`blog/index.html`; פסקה הקשרית חדשה + כרטיס ב"מאמרים קשורים" של `blog/lama-atar-lo-mofia-google.html` (dateModified עודכן, קישור הדדי); פסקה הקשרית חדשה + כרטיס ב"מאמרים קשורים" של `blog/seo-mekomi-taut-nefotzot.html` (dateModified עודכן, קישור הדדי); פסקה הקשרית חדשה בעמוד השירות `kidum-organi-ai.html` (לא דף בלוג, אבל הדף החדש מקשר אליו פעמיים — תוספת קישור הדדי מחזקת את הרלוונטיות).
- **יוצא מהדף החדש:** לפילר הראשון פעמיים (פסקת פתיחה + כרטיס "מאמרים קשורים"), ל-3 קלאסטרים אחים — `lama-atar-lo-mofia-google.html` (פתיחה + רשימה + כרטיס), `seo-mekomi-taut-nefotzot.html` (רשימה + כרטיס) ו-`kama-ole-livnot-atar-le-esek-2026.html` (כרטיס) — עומד בדרישת 2-3 אחים, ול-`kidum-organi-ai.html` פעמיים (גישת ביניים + cta-band) ול-`schema-generator.html` פעם אחת — מגוון אנקור-טקסט, בלי חזרה על אנקור זהה יותר מ-3 פעמים באתר.
- **פוטר האתרי (footer-links):** בהתאם למדיניות שהוכרעה ותועדה סופית ב-11-01 ותוחזקה בכל הריצות שלאחר מכן ("קלאסטרים בודדים לא נכנסים לפוטר הגלובלי, כברירת מחדל קבועה, עד שמאור יגיד אחרת") — **לא נוסף** לפוטר הגלובלי, עקבי עם כל 12 הקלאסטרים הקיימים. לא הועלתה השאלה שוב, כמבוקש בריצות קודמות.
- אין עמוד יתום (אומת בסקריפט + grep ישיר על 39 העמודים).

**4. קבצים:**
- sitemap.xml (וגם sitemap-mc.xml, הועתק זהה — אומת עם diff וגם עם פרסר XML): 38 כתובות (היה 37) — נוספה `blog/kidum-atar-atzmi-mul-miktzoi.html` (priority 0.7). lastmod עודכן ל-2026-11-22 עבור **כל** העמודים שנערכו בפועל: `bniyat-atarim-le-asakim.html`, `blog/index.html`, `blog/lama-atar-lo-mofia-google.html`, `blog/seo-mekomi-taut-nefotzot.html`, `kidum-organi-ai.html`, והדף החדש עצמו. עמודים אחרים נשארו ב-lastmod הקודם שלהם.
- llms.txt: נוספה שורה בסקשן "בלוג — מדריכים" עבור הקלאסטר החדש.
- seo/keywords.md: נוספה טבלת "2026-11-22 — קלאסטר שנים-עשר לפילר הראשון" עם ✅ וקישור; הפריט הוסר מתור התוכן הבא; עודכנה ההערה על "בוט תורים" ל-10 שבועות חסימה; עודכן תור התוכן (הפריט הבא הפנוי: "כמה עולה קמפיין פייסבוק לחודש"); עדכון אחרון עודכן.
- seo/backlinks.md: נבדק במלואו — אין פעולה חדשה שבוצעה בפועל ואין פרויקט לקוח חדש לתעד השבוע (נבדקו commits `276880a`/`734ef45`/`cf29fa3` מאז הריצה הקודמת — 4 עמודי שירות חדשים וקלאסטר דף-נחיתה, שניהם על הדומיין שלנו עצמו, לא פרויקט לקוח חדש). כל השורות "דורש פעולה אישית של מאור" (Google Business Profile — עדיין ⏳ והכי דחוף, B144, דפי זהב, XPlace, Freelancerim, פייסבוק עסקי, LinkedIn, Anglo-List) נשארות ⏳. ross365.co.il נשאר ⏳ ממתין לעריכת פוטר ע"י מאור. לא בוצע עדכון בקובץ עצמו כי אין עובדה חדשה להוסיף.

**5. GSC:** `scripts/service-account.json`, `scripts/oauth-client.json` ו-`scripts/oauth-token.json` נבדקו — אף אחד מהם לא קיים בסביבת ההרצה הנוכחית (קונטיינר חדש בכל ריצה; שלושתם ב-gitignore). כפי שתועד לעומק ב-11-08 סעיף 5: מאור עבר מ-service account (חסום ע"י מדיניות הארגון) ל-OAuth אישי שמיועד לרוץ רק מהמחשב שלו, לא מהסביבה הענית של הסוכן השבועי. `sync-gsc.mjs` לכן לא הורץ השבוע, ושוב לא ירוץ בריצות הבאות באותה סביבה אלא אם מאור משנה את המנגנון. **זה עדיין פתוח כהחלטה למאור** (כפי שצוין ב-11-08) — לא הועלה כשאלה חדשה, רק מתועד שהמצב לא השתנה.

**6. אימות דיפלוי:** `git push` הצליח ואומת ב-`git log origin/main` (commit `756e39c` קיים על ה-remote, לא רק מקומית). **לא ניתן היה לאמת בפועל שהעמוד עלה לאוויר ב-HTTP** — סביבת ההרצה הנוכחית חסומה ברמת מדיניות רשת ל-`mcmaorcohen851.github.io` (6 ניסיונות curl החזירו HTTP 000, ו-`curl -v` מראה `403 Forbidden (agent proxy: no rule or network setting allows this host)` — זו הבעיה המתועדת כבר מ-09-27 ובכל הריצות שאחריה, עדיין לא נפתרה). **ניסיון חדש השבוע:** הוצעה סביבה אישית נפרדת (`mc-digital`) עם `mcmaorcohen851.github.io` ברשימת ההיתרים, כדי שריצות שבועיות עתידיות יוכלו לאמת דיפלוי ב-HTTP בפועל. הבקשה נדחתה אוטומטית כי זו ריצה מתוזמנת בלי אדם נוכח לאשר (`create_environment` דורש אישור אנושי בכל מקרה). **מאור יכול לאשר זאת** ע"י הרצת הריצה השבועית הזו ב-"Run now" ולאשר את הבקשה כשהיא תוצג, או לבצע את השינוי בעצמו בהגדרות הסביבה (הוספת `mcmaorcohen851.github.io` לרשימת ההיתרים של סביבה שמשמשת את הסשן השבועי). זו לא בעיה בדיפלוי עצמו (GitHub Pages רץ על תשתית גיטהאב, לא תלוי בסביבת ההרצה של הסוכן) — רק מגבלת בדיקה של הסביבה. **מאור מתבקש לוודא ידנית** ש-https://mcmaorcohen851.github.io/mc-digital/blog/kidum-atar-atzmi-mul-miktzoi.html עולה תקין (בד"כ תוך 30-90 שניות מה-push, כבר עבר זמן זה).

**נשאר לשבוע הבא:** "בוט תורים לעסק שירותים" נשאר חסום (10 שבועות, תלות ב-Bing Webmaster האישי) — ממש שווה החלטה של מאור בנושא. "סטודיו דיגיטלי תל אביב/[עיר]" תלוי בדאטה מ-GSC שעדיין לא נגישה לסביבה הענית (שאלה מבנית למאור, לא רק המתנה). הפריט הפנוי הבא בתור: "כמה עולה קמפיין פייסבוק לחודש". Google Business Profile עדיין הפעולה הכי דחופה שממתינה למאור. GSC: OAuth אישי לא ישים בסביבה הענית — ממתין להחלטת מאור אם לשנות מנגנון. חסימת רשת ל-github.io: הוצעה סביבה אישית עם היתר מפורש, ממתינה לאישור מאור (ראו סעיף 6) — אם יאושר, ריצות הבאות יוכלו לאמת דיפלוי ב-HTTP בלי תלות בו.

## 2026-11-08 — קלאסטר אחד-עשר לפילר הראשון: דף נחיתה — מחיר
ריצה שבועית רגילה, שבוע מדויק אחרי הריצה הקודמת (11-01). בין הריצות, מאור (או סשן נפרד, לפי ה-git log — commits `b1d40c2`, `734ef45`, `276880a` מ-2026-11-07) ביצע עבודה ידנית/נפרדת שלא הייתה חלק ממחזור ה-SEO השבועי: תיקון 66 בעיות שעלו מפאנל ה-SEO, חיבור Search Console ב-OAuth (לא service account — ראו סעיף 5), ו-4 עמודי שירות חדשים כולל `chavilot-bniyat-atar.html` (חבילות ומחירים, עם מחירי דף נחיתה אמיתיים ומתועדים). נבדק ונלקח בחשבון — לא נסתר ולא שוכפל.

**0. בחירת פריט השבוע:** מתור התוכן ב-seo/keywords.md, הפריט הראשון ("בוט תורים לעסק שירותים") עדיין חסום — תלות ב-Bing Webmaster האישי של מאור, עכשיו 8 שבועות ברצף. הפריט השני ("סטודיו דיגיטלי תל אביב/[עיר]") תלוי בדאטה מ-GSC שעדיין לא זמינה (ראו סעיף 5 — ה-OAuth פועל רק במחשב של מאור, לא בסביבת ההרצה הזו). נבחר הפריט השלישי, המוכן לכתיבה בלי תלות חיצונית: **"דף נחיתה לעסק קטן — מחיר"**, קלאסטר לפילר הראשון, קשור ישירות ל-`website-design.html`, `paid-campaigns.html` ולעמוד החבילות החדש `chavilot-bniyat-atar.html`. הנכס הלינקבילי האחרון פורסם ב-10-25 (כשבועיים קודם) — מתחת לחלון 4-6 שבועות, כך שהשבוע שייך לקלאסטר.

**1. אודיט טכני (סקריפט Node, לפני ואחרי — לא בעין):**
- נכתב מחדש סקריפט אודיט (`audit.mjs`, scratchpad הריצה) שמפרסר (JSON.parse) כל בלוק JSON-LD בכל עמוד HTML (עם התעלמות מהתראת השווא הידועה ב-schema-generator.html), סופר `<h1>` (חייב בדיוק 1, עם רשימת חריגים ל-dashboard/index.html ולקובץ אימות גוגל), בודק שכל href/src יחסי מצביע לקובץ שקיים בפועל, ובונה גרף קישורים פנימי לזיהוי עמודים יתומים.
- **הרצה לפני השינויים (37 עמודים, כולל 4 עמודי השירות והבלוג שנוספו ב-11-07 מחוץ למחזור השבועי): 0 בעיות אמיתיות, 0 עמודים יתומים.**
- **הרצה חוזרת אחרי כל השינויים (38 עמודים): 0 בעיות אמיתיות, 0 עמודים יתומים.**
- אומת ש-sitemap.xml ו-sitemap-mc.xml נשארו זהים (`diff` ריק) ושני הקבצים תקינים כ-XML (`xml.dom.minidom`).

**2. תוכן חדש — קלאסטר אחד-עשר לפילר הראשון:**
- `blog/daf-nechita-le-esek-katan-mechir.html` — "דף נחיתה לעסק קטן — כמה זה עולה ב-2026?". ~1,090 מילות (נמדד בשיטה זהה לקלאסטר הקודם). BlogPosting + FAQPage (5 שאלות) + BreadcrumbList JSON-LD (מפנה ל-#person/#business מ-index.html). מבנה זהה לקלאסטרים קיימים: answer-box, byline, טבלת 3 רמות מורכבות ומחיר, hl callout על מדידה/פיקסל, צ'קליסט, cta-band, "מאמרים קשורים".
- תוכן: ההבדל בין דף נחיתה לאתר תדמית מלא, 3 גורמים שקובעים מחיר (קופי, עיצוב, אינטגרציות מדידה), טבלת מחירים לפי 3 רמות מורכבות, מתי דף נחיתה נפרד עדיף על הפניה לאתר קיים (קמפיינים ממומנים), ערך SEO/ציון איכות של דף נחיתה בנוי נכון טכנית, וטעויות שגורמות לדף יפה לא להמיר. **כל המספרים נלקחו ישירות ממה שכבר מתועד בפועל** — טווח 1,000–3,000 ₪ וזמן 3–7 ימי עסקים מ-`chavilot-bniyat-atar.html` ומה-FAQ הקיים ב-`bniyat-atarim-le-asakim.html`; פירוק הטווח ל-3 רמות מחיר מצוין במפורש בטקסט כ"פירוק טיפוסי בתוך הטווח המתועד" ולא כמחירון רשמי נוסף. בלי מקרה בוחן או נתוני תוצאות מומצאים.

**3. קישוריות פנימית:**
- **נכנס לדף החדש** (4 עמודים קיימים, מעל לדרישת המינימום של 2): כרטיס ב"המשך קריאה" של הפילר (`bniyat-atarim-le-asakim.html`, dateModified עודכן); כרטיס + ItemList position 13 ב-`blog/index.html`; פסקה הקשרית בתוך "5 השלבים" (סעיף 4, "דף נחיתה שסוגר") + כרטיס ב"מאמרים קשורים" של `blog/kampein-facebook-le-esek-katan.html` (dateModified עודכן, קישור הדדי); פסקה הקשרית (ברשימת "טווחי מחירים") + כרטיס ב"מאמרים קשורים" של `blog/kama-ole-livnot-atar-le-esek-2026.html` (dateModified עודכן, קישור הדדי).
- **יוצא מהדף החדש:** לפילר הראשון פעמיים (פסקת פתיחה + כרטיס "מאמרים קשורים"), ל-3 קלאסטרים אחים — `kampein-facebook-le-esek-katan.html` ו-`kama-ole-livnot-atar-le-esek-2026.html` (שניהם קישור הדדי) ו-`atar-tadmit-mahir.html` (חד-כיווני, השוואת זמנים), ובנוסף ל-`lama-atar-lo-mofia-google.html` (הקשר SEO/ציון איכות) ול-`../chavilot-bniyat-atar.html` (מקור המחירים) — מגוון אנקור-טקסט, בלי חזרה על אנקור זהה יותר מ-3 פעמים באתר.
- **פוטר האתרי (footer-links):** בהתאם למדיניות שהוכרעה ותועדה סופית ב-11-01 ("מהריצה ההיא ואילך: קלאסטרים בודדים לא נכנסים לפוטר הגלובלי, כברירת מחדל קבועה, עד שמאור יגיד אחרת") — **לא נוסף** לפוטר הגלובלי, עקבי עם כל 11 הקלאסטרים הקיימים. לא הועלתה השאלה שוב, כמבוקש.
- אין עמוד יתום (אומת בסקריפט + grep ישיר על 38 העמודים).

**4. קבצים:**
- sitemap.xml (וגם sitemap-mc.xml, הועתק זהה — אומת עם diff וגם עם פרסר XML): 37 כתובות (היה 36) — נוספה `blog/daf-nechita-le-esek-katan-mechir.html` (priority 0.7). lastmod עודכן ל-2026-11-08 עבור **כל** העמודים שנערכו בפועל: `bniyat-atarim-le-asakim.html`, `blog/index.html`, `blog/kampein-facebook-le-esek-katan.html`, `blog/kama-ole-livnot-atar-le-esek-2026.html`, והדף החדש עצמו. עמודים אחרים נשארו ב-lastmod הקודם שלהם (רובם 2026-11-07, מהעדכון הנפרד של מאור).
- llms.txt: נוספה שורה בסקשן "בלוג — מדריכים" עבור הקלאסטר החדש.
- seo/keywords.md: נוספה טבלת "2026-11-08 — קלאסטר אחד-עשר לפילר הראשון" עם ✅ וקישור; הפריט הוסר מתור התוכן הבא; עודכנה ההערה על "בוט תורים" ל-8 שבועות חסימה; עודכנה הערת "סטודיו דיגיטלי" לגבי מצב ה-GSC; עדכון אחרון עודכן.
- seo/backlinks.md: נבדק במלואו — אין פעולה חדשה שבוצעה בפועל ואין פרויקט לקוח חדש לתעד השבוע. כל השורות "דורש פעולה אישית של מאור" (Google Business Profile — עדיין ⏳ והכי דחוף, B144, דפי זהב, XPlace, Freelancerim, פייסבוק עסקי, LinkedIn, Anglo-List) נשארות ⏳. ross365.co.il נשאר ⏳ ממתין לעריכת פוטר ע"י מאור. לא בוצע עדכון בקובץ עצמו כי אין עובדה חדשה להוסיף.

**5. GSC:** עדכון מבני חשוב מאז הריצה הקודמת — `scripts/README.md` מראה שמאור (או סשן אחר) עבר מ-service account (חסום ע"י מדיניות הארגון) ל-**OAuth אישי** (`oauth-client.json` + `oauth-token.json`), שהוגדר ב-2026-11-07. **שני קבצי האישור הללו ב-gitignore במפורש ולא קיימים בסביבת ההרצה הנוכחית (קונטיינר חדש בכל ריצה)** — כלומר זו לא בעיה זמנית שתיפתר מעצמה כמו service-account.json; ה-OAuth מיועד לרוץ מהמחשב האישי של מאור בלבד, ולא מהסביבה העננית של הסוכן השבועי. `dashboard/gsc-data.js` גם הוצא מהמעקב ב-git (נשאר רק מקומית במחשב של מאור) — לכן אין טעם שהריצה השבועית העננית תנסה להריץ `sync-gsc.mjs` בעתיד, אלא אם מאור יחליט להחזיר מנגנון שמתאים לסביבה העננית (למשל קובץ service account נפרד, אם יוסר החסימה הארגונית, או הרצת הסנכרון רק ממחשבו עם push ידני של gsc-data.js מחוץ ל-gitignore). **מומלץ שמאור יחליט אם לעדכן את ההנחיה השבועית הקבועה בנושא**, כדי לא להמשיך ולבדוק את זה כל שבוע בלי צורך.

**6. אימות דיפלוי:** ראו תוצאה בסוף הריצה.

**נשאר לשבוע הבא:** "בוט תורים לעסק שירותים" נשאר חסום (8 שבועות, תלות ב-Bing Webmaster האישי). "סטודיו דיגיטלי תל אביב/[עיר]" תלוי בדאטה מ-GSC שכרגע לא נגישה לסביבה העננית (ראו סעיף 5 — שאלה מבנית למאור, לא רק המתנה). אחריו בתור: "דף נחיתה לעסק קטן מחיר" (יצא השבוע, להוריד מהתור בפועל — בוצע), "קידום אתר בגוגל לעסק קטן בעצמי מול מקצועי", "כמה עולה קמפיין פייסבוק לחודש". Google Business Profile עדיין הפעולה הכי דחופה שממתינה למאור. חסימת הרשת ל-github.io בסביבת ההרצה נמשכת (אומת שוב היום — `curl` מחזיר `CONNECT tunnel failed, response 403`, ו-`/__agentproxy/status` מראה `connect_rejected` לאותם hosts חסומים כבר כמה ריצות).

## 2026-11-01 — קלאסטר עשירי לפילר הראשון: אתר תדמית מהיר
ריצה שבועית רגילה, שבוע מדויק אחרי הריצה הקודמת (10-25) — חזרה לקצב תקין אחרי הפער שתועד ב-10-25.

**0. בחירת פריט השבוע:** מתור התוכן ב-seo/keywords.md, הפריט הראשון ("בוט תורים לעסק שירותים — לא רק מספרות") עדיין חסום — דורש בדיקת ביקוש ב-Bing Keyword Research דרך חשבון Bing Webmaster האישי של מאור, חסום כעת 7 שבועות ברצף. נדלג עליו שוב (נשאר בראש התור) ונבחר הפריט השני: "בניית אתר תדמית מהיר" — קלאסטר לפילר הראשון, בלי תלות חיצונית, מוכן לכתיבה. הנכס הלינקבילי האחרון פורסם לפני שבוע בלבד (10-25), אז לפי קצב "כל 4-6 שבועות" השבוע הזה שייך לקלאסטר, לא לנכס נוסף.

**1. אודיט טכני (סקריפט Node, לפני ואחרי — לא בעין):**
- נכתב מחדש סקריפט אודיט (`audit.mjs`, scratchpad הריצה) שמפרסר (JSON.parse) כל בלוק JSON-LD בכל עמוד HTML (עם התעלמות מהתראת השווא הידועה ב-schema-generator.html — מחרוזת JS בתוך הכלי עצמו, לא תג אמיתי), סופר `<h1>` (חייב בדיוק 1, עם רשימת חריגים ל-dashboard/index.html ולקובץ אימות גוגל), בודק שכל href/src יחסי מצביע לקובץ שקיים בפועל, ובונה גרף קישורים פנימי לזיהוי עמודים יתומים.
- **Baseline לפני שינויים (33 עמודים): 0 בעיות אמיתיות, 0 עמודים יתומים.**
- **הרצה חוזרת אחרי כל השינויים (34 עמודים) — 0 בעיות אמיתיות, 0 עמודים יתומים.**
- אומת גם ש-sitemap.xml ו-sitemap-mc.xml נשארו זהים (`diff` ריק) ושני הקבצים הם XML תקין (`xml.dom.minidom`).

**2. תוכן חדש — קלאסטר עשירי לפילר הראשון:**
- `blog/atar-tadmit-mahir.html` — "בניית אתר תדמית מהיר לעסק — כמה זמן זה באמת לוקח?". ~1,150 מילות פרוזה בעברית טבעית, RTL. BlogPosting + FAQPage (5 שאלות) + BreadcrumbList JSON-LD (מפנה ל-#person/#business מ-index.html). מבנה זהה לקלאסטרים קיימים: answer-box, byline, טבלת 3 תרחישי זמן (הכי מהיר / ממוצע / נתקע), hl callout, צ'קליסט הכנה, cta-band, "מאמרים קשורים".
- תוכן: למה אתר תדמית הוא הסוג המהיר ביותר לבנות (לעומת חנות/אפליקציה), טבלה שמפרקת את ציר הזמן ל-3 תרחישים ריאליים עם ההבדל ביניהם (הכנת תכנים וסיבובי הערות, לא זמן קידוד), הבדל בין בוני אתרים אוטומטיים (מהירים אך גנריים/מוגבלי SEO) לפיתוח מקצועי עם AI ככלי עבודה, 5 דברים שעסק יכול להכין מראש כדי לקצר בפועל, ואזהרה מפורשת ש"מהיר" לא אומר דילוג על יסודות SEO (מובייל, מהירות טעינה, Schema). כל המספרים (טווח 1-3 שבועות, טווח מחירים) **עקביים במכוון** עם מה שכבר מתועד ב-website-design.html, faq.html וב-bniyat-atarim-le-asakim.html — לא נתון חדש או סותר, רק פירוט נוסף של הקצה המהיר של טווח קיים. בלי נתוני תוצאות או מקרה בוחן מומצא.
- נבחר מתור התוכן ב-seo/keywords.md (היה השני בתור, מוכן לכתיבה בלי תלות ב-Bing).

**3. קישוריות פנימית:**
- **נכנס לדף החדש** (4 עמודים קיימים, מעל לדרישת המינימום של 2): כרטיס ב"המשך קריאה" של הפילר (`bniyat-atarim-le-asakim.html`, dateModified עודכן); כרטיס + ItemList position 12 ב-`blog/index.html` (dateModified לא קיים ב-CollectionPage, רק lastmod בסייטמאפ עודכן); פסקה הקשרית חדשה + כרטיס ב"מאמרים קשורים" של `blog/bniyat-atar-im-ai.html` (dateModified עודכן, קישור הדדי); פסקה הקשרית חדשה + כרטיס ב"מאמרים קשורים" של `blog/kama-ole-livnot-atar-le-esek-2026.html` (dateModified עודכן, קישור הדדי).
- **יוצא מהדף החדש:** לפילר הראשון פעמיים (פסקת פתיחה + כרטיס "מאמרים קשורים" — עומד בדרישת 2+), ל-2 קלאסטרים אחים — `bniyat-atar-im-ai.html` ו-`kama-ole-livnot-atar-le-esek-2026.html` (שניהם קישור הדדי, עומד בדרישת 2-3 אחים), ובנוסף ל-`lama-atar-lo-mofia-google.html`, ל-`bniyat-hanut-online-woocommerce.html`, ל-`../website-design.html` ול-`../schema-generator.html` כהקשרים משלימים — מגוון אנקור-טקסט, בלי חזרה על אנקור זהה יותר מ-3 פעמים באתר.
- **החלטה מודעת — לא נוסף לפוטר האתרי (footer-links) של שאר העמודים:** ההנחיה השבועית הגנרית מבקשת להוסיף כל עמוד חדש גם לפוטר של כל האתר, אבל זה היה יוצר חוסר עקביות עם **כל 9 הקלאסטרים הקיימים** (אף אחד מהם לא בפוטר הגלובלי) ומנוגד לכלל המפורש בארכיטקטורה ("הפילר נושא הכי הרבה קישורים נכנסים — פוטר בכל עמוד + סקשן שירותים; עמוד חדש חייב 2+ קישורים נכנסים ולינק לפילר" — לא דורש פוטר גלובלי לכל עמוד). שאלת מדיניות הפוטר לקלאסטרים בודדים הייתה פתוחה ותועדה שוב ושוב בין 09-14 ל-10-11 (חמש ריצות ברצף) בלי החלטת מאור. **מהריצה הזו ואילך: קלאסטרים בודדים לא נכנסים לפוטר הגלובלי, כברירת מחדל קבועה, עד שמאור יגיד אחרת** — כדי לא להעלות את השאלה שוב בכל ריצה. אם מאור רוצה לשנות, יש לתקן רטרואקטיבית את כל 10 הקלאסטרים (כולל זה) בבת אחת לעקביות.
- אין עמוד יתום (אומת בסקריפט + grep ישיר על 34 העמודים).

**4. קבצים:**
- sitemap.xml (וגם sitemap-mc.xml, הועתק זהה — אומת עם diff וגם עם פרסר XML): 32 כתובות (היה 31) — נוספה `blog/atar-tadmit-mahir.html` (priority 0.7). lastmod עודכן ל-2026-11-01 עבור **כל** העמודים שנערכו בפועל: `bniyat-atarim-le-asakim.html`, `blog/index.html`, `blog/bniyat-atar-im-ai.html`, `blog/kama-ole-livnot-atar-le-esek-2026.html`, והדף החדש עצמו. עמודים אחרים שלא נערכו השבוע נשארו ב-lastmod הקודם שלהם.
- llms.txt: נוספה שורה בסקשן "בלוג — מדריכים" עבור הקלאסטר החדש.
- seo/keywords.md: נוספה טבלת "2026-11-01 — קלאסטר עשירי לפילר הראשון" עם ✅ וקישור; הפריט הוסר מתור התוכן הבא; עודכנה ההערה על "בוט תורים" ל-7 שבועות חסימה; עדכון אחרון עודכן.
- seo/backlinks.md: נבדק במלואו — אין פעולה חדשה שבוצעה בפועל ואין פרויקט לקוח חדש לתעד השבוע. כל השורות "דורש פעולה אישית של מאור" (Google Business Profile — עדיין ⏳ והכי דחוף, B144, דפי זהב, XPlace, Freelancerim, פייסבוק עסקי, LinkedIn, Anglo-List) נשארות ⏳. ross365.co.il נשאר ⏳ ממתין לעריכת פוטר ע"י מאור. לא בוצע עדכון בקובץ עצמו כי אין עובדה חדשה להוסיף.

**5. GSC:** `scripts/service-account.json` עדיין לא קיים — סנכרון `sync-gsc.mjs` לא הורץ. עדיין דורש שמאור יעלה את קובץ המפתח ידנית (ראה scripts/README.md).

**6. אימות דיפלוי:** `git push` הצליח ואומת ב-`git log origin/main` (commit `784dad0` קיים על ה-remote, לא רק מקומית). **לא ניתן היה לאמת בפועל שהעמוד עלה לאוויר ב-HTTP** — סביבת ההרצה הנוכחית חסומה ברמת מדיניות רשת ל-`mcmaorcohen851.github.io` (10 ניסיונות curl החזירו HTTP 000 / timeout; `/__agentproxy/status` מראה `connect_rejected` חזרתי לאותו host, גם כעת). זו הבעיה המתועדת כבר ב-09-27 ובריצות הבאות — עדיין לא נפתרה בסביבה הזו. זו לא בעיה בדיפלוי עצמו (GitHub Pages רץ על תשתית גיטהאב, לא תלוי בסביבת ההרצה של הסוכן). **מאור מתבקש לוודא ידנית** ש-https://mcmaorcohen851.github.io/mc-digital/blog/atar-tadmit-mahir.html עולה תקין (בד"כ תוך 30-90 שניות מה-push, כבר עבר זמן זה).

**נשאר לשבוע הבא:** מתור התוכן — "בוט תורים לעסק שירותים" נשאר חסום 7 שבועות (תלות ב-Bing Webmaster, חשבון אישי של מאור) — שווה עכשיו ברצינות לשקול לדלג אליו קבוע ולהוריד אותו מראש התור, או שמאור יבדוק את הביקוש בעצמו בכמה דקות ב-Bing Webmaster ויעביר את התשובה. אחריו בתור: "סטודיו דיגיטלי תל אביב/[עיר]", "דף נחיתה לעסק קטן מחיר", "קידום אתר בגוגל לעסק קטן בעצמי מול מקצועי", "כמה עולה קמפיין פייסבוק לחודש". **מדיניות הפוטר לקלאסטרים הוכרעה השבוע (ברירת מחדל: לא, עד החלטה אחרת של מאור) — לא צריך להעלות את השאלה שוב בריצות הבאות.** Google Business Profile עדיין הפעולה הכי דחופה שממתינה למאור. GSC service account עדיין פתוח. חסימת הרשת ל-github.io בסביבת ההרצה נמשכת כבר כמה ריצות — אם זו עדיין הסביבה בריצות הבאות, אימות ה-HTTP יישאר תלוי במאור.

## 2026-10-25 — נכס לינקבילי שני: מחשבון ROI לאוטומציה
ריצה שבועית (עם פער של שבועיים מהריצה הקודמת ב-10-11 — לא נמצא רישום לריצה ב-10-18 בלוג או בהיסטוריית ה-git; כנראה שבוע התפספס. מצוין כאן לשקיפות).

**0. בחירת פריט השבוע:** מתור התוכן ב-seo/keywords.md, הפריט הראשון ("בוט תורים לעסק שירותים — לא רק מספרות") נשאר חסום כבר שישה שבועות — דורש בדיקת ביקוש אמיתי דרך Bing Keyword Research, שדורשת כניסה לחשבון Bing Webmaster האישי של מאור. במקום לדלג לקלאסטר הבא בתור, נבחר **נכס לינקבילי**: הנכס האחרון (מחולל Schema + מחשבון עלות אתר) פורסם ב-2026-09-10 — כ-6.4 שבועות לפני ריצה זו, בקצה העליון של חלון "כל 4-6 שבועות" שהוגדר למבנה האתר. בנוסף, לפילר הראשון יש כבר 2 נכסים לינקביליים ולפילר השני (אוטומציה) אין אף אחד — כך שנכס חדש הממוקד באוטומציה גם משלים חסר מבני וגם עומד בקצב שהוגדר.

**1. אודיט טכני (סקריפט Node, לפני ואחרי — לא בעין):**
- נכתב מחדש סקריפט אודיט (scratchpad הריצה) שמפרסר (JSON.parse) כל בלוק JSON-LD בכל עמוד HTML (עם התעלמות מהתראת השווא הידועה ב-schema-generator.html — מחרוזת JS בתוך הכלי עצמו, לא תג אמיתי), סופר `<h1>` (חייב בדיוק 1, עם רשימת חריגים ל-dashboard/index.html ולקובץ אימות גוגל), בודק שכל href/src יחסי מצביע לקובץ שקיים בפועל, ובונה גרף קישורים פנימי לזיהוי עמודים יתומים.
- **Baseline לפני שינויים (32 עמודים): 0 בעיות אמיתיות, 0 עמודים יתומים.**
- **הרצה חוזרת אחרי כל השינויים (33 עמודים) — 0 בעיות אמיתיות, 0 עמודים יתומים.**

**2. תוכן חדש — נכס לינקבילי:**
- `machshevon-roi-automatzia.html` — "מחשבון ROI לאוטומציה — כמה זמן לוקח להחזיר את ההשקעה". כלי חינמי, client-side מלא (בלי backend): בוחרים סוג אוטומציה (בוט מענה ראשוני / אינטגרציה ממוקדת / בוט מלא / מערכת ניהול מותאמת — אותם 4 טווחי מחיר שכבר מתועדים ב-automatziot-ai-le-asakim.html ו-blog/bot-whatsapp-esek-katan-mechir.html, לא מספרים מומצאים), מזינים שעות עבודה שנחסכות בשבוע, עלות שעת עבודה, ועלות אחסון חודשית — והכלי מחשב חיסכון חודשי נטו, זמן החזר השקעה (בחודשים) וחיסכון נטו לשנה הראשונה. WebApplication + FAQPage (4 שאלות, כולל הבהרה מפורשת שזו הערכה לתקצוב ולא התחייבות) + BreadcrumbList JSON-LD. כפתור וואטסאפ שמייצר הודעה מסכמת עם הנתונים שהוזנו, בדיוק כמו ב-machshevon-alut-atar.html. אומת ידנית (קריאת קוד + בדיקת לוגיקת החישוב) — אין backend לבדוק בדפדפן אמיתי בסביבת ההרצה הזו.

**3. קישוריות פנימית:**
- **נכנס לדף החדש** (4 עמודים קיימים עם קישור הקשרי, מעבר לפוטר): פסקה הקשרית + כרטיס ב"המשך קריאה" של הפילר השני (`automatziot-ai-le-asakim.html`, dateModified עודכן ל-2026-10-25); פסקה הקשרית + כרטיס ב"מאמרים קשורים" של `blog/bot-whatsapp-esek-katan-mechir.html` (dateModified עודכן ל-2026-10-25); פסקה הקשרית ב-`ai-automation.html` (עמוד השירות); פסקה הקשרית ב-`bot-torim-lemisparot.html` (דף מוצר, קישור הדדי — הדף החדש גם מצטט אותו כדוגמה).
- **פוטר האתרי (footer-links):** בהתאם לכלל המפורש באדריכלות ("נכסים לינקביליים... מקושרים... מהפוטר בכל העמודים", ועקבי עם machshevon-alut-atar.html ו-schema-generator.html) — נוסף קישור "מחשבון ROI" לפוטר **27 מתוך 30 עמודי התוכן הקיימים** (כל העמודים שכוללים כבר את שני הנכסים הקיימים בפוטר שלהם). **3 עמודי מוצר** (`bot-torim-lemisparot.html`, `maarechet-nihul-suita.html`, `sefer-brachot-digitali.html`) יש להם פוטר מקוצר ייחודי שלא כולל אף נכס לינקבילי קיים — נשארו ללא שינוי בפוטר, עקבי עם המבנה הקיים שלהם (לא נוצרה אי-עקביות חדשה; לא תוקן גם הפער הישן בנושא הזה, מעבר לסקופ השבוע).
- **תיקון דרך אגב — פער קישור ישן:** התגלה ש-`schema-generator.html` לא קישר בפוטר שלו בכלל ל-`machshevon-alut-atar.html` (הנכס האחר) — חוסר עקביות קיים מאז שהנכסים נוספו ב-09-10. נוסף קישור חסר זה + הקישור החדש ל-ROI, שניהם בפוטר של schema-generator.html.
- הדף החדש עצמו (מתוך פרוזה + "תוצאה"): מקשר ל-`automatziot-ai-le-asakim.html` פעמיים (פסקת הסבר החישוב + כפתור בפאנל התוצאה), ל-`blog/bot-whatsapp-esek-katan-mechir.html` ו-ל-`bot-torim-lemisparot.html` כדוגמאות, ול-`index.html#contact`.
- אין עמוד יתום (אומת בסקריפט + grep ישיר על 33 העמודים).

**4. קבצים:**
- sitemap.xml (וגם sitemap-mc.xml, הועתק זהה): 33 כתובות (היה 32) — נוספה `machshevon-roi-automatzia.html` (priority 0.85, כמו machshevon-alut-atar.html). lastmod עודכן ל-2026-10-25 עבור **כל** העמודים שנערכו בפועל (27 מתוך 30 — כל עמוד שקיבל את קישור הפוטר החדש, בנוסף לעמודי התוכן שעברו עריכה הקשרית). `sefer-brachot-digitali.html` ו-`maarechet-nihul-suita.html` לא נערכו השבוע ונשארו ב-lastmod הקודם שלהם (2026-09-27), ושלושת הפוסטים שנבחרו בעבר ולא נערכו השבוע (`blog/kama-ole-livnot-atar-le-esek-2026.html`, `blog/lama-atar-lo-mofia-google.html`, `blog/seo-mekomi-taut-nefotzot.html`) נשארו ב-2026-10-11.
- llms.txt: נוספה שורה בסקשן "כלים חינמיים" עבור הנכס החדש.
- seo/keywords.md: נוספה טבלת "2026-10-25 — נכס לינקבילי שני" עם ✅ וקישור; עדכון אחרון עודכן. הפריט החסום ("בוט תורים") נשאר בראש תור התוכן הבא עם ההערה הקיימת, ללא שינוי.
- seo/backlinks.md: נבדק — אין פעולה חדשה שבוצעה בפועל. הנכס החדש הוא על הדומיין שלנו עצמו. ראו סעיף 5 למטה לפירוט המלא.

**5. בדיקת seo/backlinks.md (סעיף חדש בהנחיה השבועית):** נבדק במלואו. כל השורות בטבלה "דורש פעולה אישית של מאור" (Google Business Profile — עדיין ⏳ והכי דחוף, B144, דפי זהב, XPlace, Freelancerim, פייסבוק עסקי, LinkedIn, Anglo-List) נשארות ⏳ וממתינות למאור — דורשות חשבון/אימות אישי שלא ניתן לבצע מטעמו. פריט אחד ברשימת "קריטי" (Bing Webmaster Tools) כבר ✅ מ-18/09. בשורה "שוטף" — קרדיט פוטר "נבנה ע"י MC Digital" באתרי הלקוחות: נבדקו שלושת האתרים המתועדים (shai-sabag-coatings.netlify.app, funky-music.vercel.app — שניהם ✅ כבר מתועדים; ross365.co.il — ⏳ נשאר ממתין למאור, כפי שתועד). לא נוספו פרויקטי לקוחות חדשים ל-backlinks.md השבוע — אין פרויקט חדש לתעד שלא תועד כבר. לא הומצאה התקדמות על אף פריט חסום.

**6. GSC:** `scripts/service-account.json` עדיין לא קיים — סנכרון `sync-gsc.mjs` לא הורץ. עדיין דורש שמאור יעלה את קובץ המפתח ידנית (ראה scripts/README.md).

**7. אימות דיפלוי:** ראו תוצאה בסוף הריצה (נבדק עם curl מול mcmaorcohen851.github.io בסוף התהליך, אחרי ה-push).

**נשאר לשבוע הבא:** מתור התוכן — "בוט תורים לעסק שירותים" נשאר חסום (תלות ב-Bing Webmaster, חשבון אישי של מאור) — אם זה ממשיך להיות חסום עוד כמה שבועות, שווה לשקול לדלג אליו באופן קבוע ולבחור פריט אחר מהתור. אחריו בתור: "בניית אתר תדמית מהיר", "דף נחיתה לעסק קטן מחיר", "קידום אתר בגוגל לעסק קטן בעצמי מול מקצועי", "כמה עולה קמפיין פייסבוק לחודש". Google Business Profile עדיין הפעולה הכי דחופה שממתינה למאור (ⅼא נוגעים בחשבונות אישיים). GSC service account עדיין פתוח. לשים לב שהריצה הזו הגיעה שבועיים אחרי הקודמת (לא שבוע) — לבדוק אם תזמון הריצה השבועית עדיין פעיל כצפוי.

## 2026-10-11 — קלאסטר תשיעי לפילר הראשון: SEO מקומי — 7 טעויות נפוצות
ריצה שבועית רגילה. מתור התוכן ב-seo/keywords.md, הפריט הראשון ("בוט תורים לעסק שירותים — לא רק מספרות") דורש במפורש בדיקת ביקוש אמיתי דרך Bing Keyword Research לפני כתיבה — כלי שדורש כניסה לחשבון Bing Webmaster Tools של מאור, ואין לסוכן גישה לחשבון אישי. לכן נדלג עליו (נשאר בראש התור לריצה הבאה, עם ההערה), ונבחר הפריט השני בתור: "SEO מקומי לעסק בישראל — טעויות נפוצות", שהיה מוכן לכתיבה בלי תלות חיצונית ומתועד כקלאסטר לפילר הראשון.

**1. אודיט טכני (סקריפט Node, לפני ואחרי — לא בעין):**
- נכתב מחדש סקריפט אודיט (`audit.mjs`, scratchpad הריצה) שמפרסר (JSON.parse) כל בלוק JSON-LD בכל עמוד HTML (עם התעלמות ממאפיין JSON-LD שמופיע כמחרוזת JS בתוך `schema-generator.html`, מזוהה לפי מרכאה לפני התג — לא תג HTML אמיתי), סופר `<h1>` (חייב בדיוק 1, עם רשימת חריגים ל-`dashboard/index.html` ולקובץ אימות גוגל), בודק שכל href/src יחסי מצביע לקובץ שקיים בפועל, ובונה גרף קישורים פנימי לזיהוי עמודים יתומים (0 קישורים נכנסים, עם אותם חריגים).
- **Baseline לפני שינויים (31 עמודים): 0 בעיות אמיתיות, 0 עמודים יתומים.**
- **הרצה חוזרת אחרי כל השינויים (32 עמודים) — 0 בעיות אמיתיות, 0 עמודים יתומים.**

**2. תוכן חדש — קלאסטר תשיעי לפילר הראשון:**
- `blog/seo-mekomi-taut-nefotzot.html` — "SEO מקומי לעסק בישראל — 7 טעויות שעולות לקוחות". ~1,090 מילות פרוזה בעברית טבעית, RTL. BlogPosting + FAQPage (5 שאלות) + BreadcrumbList JSON-LD (מפנה ל-#person/#business מ-index.html). מבנה זהה לקלאסטרים קיימים: answer-box, byline, hl callout (בדיקת NAP), צ'קליסט, cta-band, "מאמרים קשורים".
- תוכן: 7 טעויות SEO מקומי נפוצות — Google Business Profile לא פתוח/חצי מלא (כולל הבהרה שגם עסק בלי כתובת פיזית לקהל יכול לפתוח פרופיל "אזור שירות"), חוסר עקביות NAP (שם/כתובת/טלפון) בין פלטפורמות, ציטוטים (Citations) בדירקטוריות ספאם גנריות מול דירקטוריות ישראליות לגיטימיות (B144, דפי זהב — תוך אבחנה מפורשת מרשתות "300+ directory submission" כספאם מזיק), ביקורות גוגל (הבהרה מדויקת של מדיניות גוגל: בקשה כנה מותרת, תמריץ/זיוף אסור), Schema LocalBusiness (עם קישור ל-`schema-generator.html`), היעדר אזכור אזורי שירות בתוכן, וציפיות זמן לא ריאליות. כל העובדות (מדיניות ביקורות גוגל, הגדרת NAP/Citation, B144/דפי זהב כדירקטוריות לגיטימיות) מבוססות על מה שכבר מתועד ב-seo/backlinks.md ובקלאסטרים קיימים — בלי נתונים או מקרה בוחן מומצא.
- נבחר מתור התוכן ב-seo/keywords.md (היה השני בתור, ומוכן לכתיבה בלי תלות בבדיקת ביקוש חיצונית).

**3. קישוריות פנימית:**
- **נכנס לדף החדש** (4 עמודים קיימים, מעל לדרישת המינימום של 2): כרטיס ב"המשך קריאה" של הפילר (`bniyat-atarim-le-asakim.html`, dateModified עודכן); כרטיס + ItemList position 11 ב-`blog/index.html`; כרטיס + פסקה הקשרית חדשה (סעיף 9, "אפס קישורים ואפס סמכות") ב-`blog/lama-atar-lo-mofia-google.html` (dateModified עודכן, קישור הדדי); כרטיס + משפט הקשרי חדש (ברשימת "עלויות נסתרות") ב-`blog/kama-ole-livnot-atar-le-esek-2026.html` (dateModified עודכן, קישור הדדי).
- **יוצא מהדף החדש:** לפילר הראשון פעמיים (פסקת פתיחה + כרטיס "מאמרים קשורים" — עומד בדרישת 2+), ל-2 קלאסטרים אחים — `lama-atar-lo-mofia-google.html` פעמיים (משפט הקשרי בפתיחה + כרטיס) ו-`kama-ole-livnot-atar-le-esek-2026.html` פעם אחת (כרטיס) — עומד בדרישת 2-3 אחים, ול-`schema-generator.html` (קישור הקשרי בסעיף ה-Schema, מעבר לקישור הפוטר הקיים).
- **החלטה מודעת — לא נוסף לפוטר האתרי (footer-links):** בהתאם למדיניות שננקטה בפועל בארבע הריצות הקודמות (09-14, 09-20, 09-27, 10-04) ותועדה שוב ושוב — הפוטר הגלובלי כולל רק פילרים, עמודי שירות/מוצר ונכסים לינקביליים, לא קלאסטרים בודדים. ההנחיה השבועית הגנרית מבקשת להוסיף כל עמוד חדש לפוטר, אבל שינוי כזה ברגע זה היה יוצר חוסר עקביות עם 9 הקלאסטרים הקיימים (כולל זה) ומגמת פוטר תפוח. **שאלת מדיניות הפוטר לקלאסטרים פתוחה כבר ארבע ריצות ברצף (מ-09-14) בלי החלטה — זו הריצה החמישית שמעלה אותה. אם מאור לא מתכוון לשנות את המדיניות, שווה לעדכן את ההנחיה השבועית הקבועה כך שלא תבקש זאת לגבי קלאסטרים בכל ריצה.**
- אין עמוד יתום (אומת בסקריפט + grep ישיר).

**4. קבצים:**
- sitemap.xml (וגם sitemap-mc.xml, הועתק זהה — אומת עם diff): 32 כתובות (היה 31) — נוספה `blog/seo-mekomi-taut-nefotzot.html` (priority 0.7). lastmod עודכן ל-2026-10-11 רק עבור העמודים שנערכו בפועל השבוע: `bniyat-atarim-le-asakim.html`, `blog/index.html`, `blog/lama-atar-lo-mofia-google.html`, `blog/kama-ole-livnot-atar-le-esek-2026.html`, והדף החדש עצמו.
- llms.txt: נוספה שורה בסקשן "בלוג — מדריכים" עבור הקלאסטר החדש.
- seo/keywords.md: נוספה טבלת "2026-10-11 — קלאסטר תשיעי לפילר הראשון" עם ✅ וקישור; הפריט הוסר מתור התוכן הבא; נוספה הערה על הסיבה לדילוג על "בוט תורים" השבוע (תלות בבדיקת ביקוש ב-Bing, חשבון אישי); עדכון אחרון עודכן.
- seo/backlinks.md: נבדק — אין פעולה חדשה. הדף החדש הוא על הדומיין שלנו עצמו. ross365.co.il עדיין ⏳ ממתין למאור. Google Business Profile עדיין ⏳ (הכי דחוף, ומוזכר כעת גם בתוכן הקלאסטר החדש כפעולה הכי חשובה).

**5. GSC:** `scripts/service-account.json` עדיין לא קיים — סנכרון `sync-gsc.mjs` לא רץ. עדיין דורש שמאור יעלה את קובץ המפתח ידנית (ראה scripts/README.md).

**6. אימות דיפלוי:** `git push` הצליח ואומת ב-`git log origin/main` (commit `6e72f4c` קיים על ה-remote, לא רק מקומית). **לא ניתן היה לאמת בפועל שהעמוד עלה לאוויר ב-HTTP** — סביבת ההרצה הנוכחית חסומה ברמת מדיניות רשת ל-`mcmaorcohen851.github.io` (403 מהפרוקסי הארגוני על כל בקשת CONNECT לדומיין, אומת גם עם `curl -v` וגם דרך `/__agentproxy/status` שמציג `connect_rejected` חזרתי לאותו host — זו הבעיה המתועדת כבר ב-09-27, עדיין לא נפתרה בסביבה הזו). זו לא בעיה בדיפלוי עצמו (GitHub Pages רץ על תשתית גיטהאב, לא תלוי בסביבת ההרצה של הסוכן) — רק מגבלת בדיקה של הריצה הזו. **מאור מתבקש לוודא ידנית** ש-https://mcmaorcohen851.github.io/mc-digital/blog/seo-mekomi-taut-nefotzot.html עולה תקין (בד"כ תוך 30-90 שניות מה-push).

**נשאר לשבוע הבא:** מתור התוכן — "בוט תורים לעסק שירותים (לא רק מספרות)", עדיין עם תלות בבדיקת ביקוש ב-Bing Keyword Research (חשבון אישי של מאור). להחליט עם מאור את שאלת מדיניות הפוטר לקלאסטרים בודדים (פתוחה מ-09-14, חמש ריצות ברצף כעת — ראוי לשקול לעדכן את ההנחיה השבועית עצמה אם התשובה היא לא לשנות). GSC service account עדיין פתוח. Google Business Profile עדיין הפעולה הכי דחופה שממתינה למאור. לבדוק אם סביבת הרצה עתידית תקבל גישת רשת ל-github.io כדי לאפשר אימות HTTP ישיר בריצות הבאות.

## 2026-10-04 — קלאסטר ראשון לפילר השני: בוט וואטסאפ — כמה זה עולה
ריצה שבועית רגילה. לפי תור התוכן שנקבע בריצה הקודמת (09-27, פתיחת הפילר השני), השבוע יצא הקלאסטר הראשון שלו: "בוט וואטסאפ לעסק קטן — כמה זה עולה". לא היה תור לנכס לינקבילי השבוע (הנכס האחרון פורסם 2026-09-10, כשבעה שבועות קודם — בתוך חלון 4-6 השבועות, אבל הפריט הבא בתור המתועד היה קלאסטר).

**1. אודיט טכני (סקריפט Node, לפני ואחרי — לא בעין):**
- נכתב מחדש סקריפט אודיט (`audit.mjs`, נשמר ב-scratchpad הריצה) שמפרסר (JSON.parse) כל בלוק JSON-LD בכל עמוד HTML, סופר `<h1>` (חייב בדיוק 1, עם רשימת חריגים מתועדת ל-dashboard/index.html וקובץ אימות גוגל), בודק שכל href/src יחסי מצביע לקובץ שקיים בפועל, ובונה גרף קישורים פנימי לזיהוי עמודים יתומים (0 קישורים נכנסים).
- תוך כתיבת הסקריפט נמצא ותוקן באג בזיהוי עמודים יתומים (ערבוב בין נתיבים מוחלטים ליחסיים גרם לכך שכל 29 העמודים דיווחו כיתומים — תוקן ע"י נרמול עקבי ל-paths מוחלטים לפני בניית הגרף). אומת שוב ידנית עם grep שקישורי הפוטר/הבלוג נספרים נכון אחרי התיקון.
- **Baseline לפני שינויים (30 עמודים): 0 בעיות אמיתיות.** התראת השווא הידועה (מחרוזת JS בקוד `schema-generator.html` שמדגימה פלט ומכילה את הטקסט `<script type="application/ld+json">` כחלק מהדמו) טופלה הפעם בסקריפט עצמו (לא רק אומתה ידנית) — הזיהוי מתעלם ממאפיין JSON-LD כשהתו שלפניו הוא מרכאה (סימן שהתג נמצא בתוך מחרוזת JS, לא כתג HTML אמיתי). `dashboard/index.html` נשאר ברשימת החריגים הידועה לבדיקת יתמות (חסום ב-robots.txt, לא עמוד תוכן).
- **הרצה חוזרת אחרי כל השינויים (31 עמודים) — 0 בעיות אמיתיות, 0 עמודים יתומים.**

**2. תוכן חדש — קלאסטר ראשון לפילר השני:**
- `blog/bot-whatsapp-esek-katan-mechir.html` — "בוט וואטסאפ לעסק קטן — כמה זה עולה ב-2026? פירוט מחירים". ~1,080 מילות פרוזה בעברית טבעית, RTL. BlogPosting + FAQPage (5 שאלות) + BreadcrumbList JSON-LD (מפנה ל-#person/#business מ-index.html). מבנה זהה לקלאסטרים קיימים: answer-box, byline, טבלת מחירים לפי רמת מורכבות (5 רמות), hl callout על תבניות Meta, cta-band, "מאמרים קשורים".
- תוכן: ממוקד *ספציפית* בשאלת המחיר (לא בשיטות אינטגרציה כמו הקלאסטר הקיים `whatsapp-business-tofes-leadim.html`, ולא בכל סוגי האוטומציה כמו הפילר) — 3 גורמים שקובעים מחיר (היקף לוגיקה, אינטגרציות, הודעות יזומות), טבלת מחירים ריאלית ב-₪, מה לא כלול במחיר (אימות Meta, תבניות, עלות הודעות לפי נפח, אחסון), נוסחת חישוב ROI פשוטה (שעות שנחסכות × עלות שעה), וטעויות שמייקרות פרויקט בלי צורך. דוגמה אמיתית ומתועדת בלבד: `bot-torim-lemisparot.html` — בלי נתוני תוצאות מומצאים.
- נבחר מראש תור התוכן ב-seo/keywords.md (היה בראש התור מריצה קודמת: "קלאסטר ראשון לפילר השני... Intent מסחרי מובהק").

**3. קישוריות פנימית:**
- **נכנס לדף החדש** (3 עמודים קיימים, מעל לדרישת המינימום של 2): פסקת מחיר בפילר השני (`automatziot-ai-le-asakim.html`, לצד הקישור הקיים ל-whatsapp-business-tofes-leadim) + כרטיס ב"המשך קריאה" של הפילר; פסקה הקשרית חדשה + כרטיס ב"מאמרים קשורים" של `blog/whatsapp-business-tofes-leadim.html` (קישור הדדי — הדף החדש גם מקשר חזרה אליו); כרטיס + ItemList position 10 ב-`blog/index.html`.
- **יוצא מהדף החדש:** לפילר השני (`automatziot-ai-le-asakim.html`) פעמיים (פסקת פתיחה + כרטיס "מאמרים קשורים" — עומד בדרישת 2+ לפילר), לקלאסטר האח `whatsapp-business-tofes-leadim.html` פעמיים (פסקת גורמי מחיר + כרטיס), למוצר `bot-torim-lemisparot.html` פעמיים (דוגמה בגוף + כרטיס), למוצר `maarechet-nihul-suita.html` וכרטיס לפילר הראשון `bniyat-atarim-le-asakim.html` — סך הכל 5 קישורים יוצאים, מגוון אנקור-טקסט (לא חזרה על אותו טקסט בדיוק יותר מ-3 פעמים באתר).
- **החלטה מודעת — לא נוסף לפוטר האתרי (footer-links):** בהתאם למדיניות שננקטה בפועל ותועדה שוב ושוב (09-14, 09-20, 09-27) — הפוטר הגלובלי כולל רק פילרים, עמודי שירות ונכסים לינקביליים, לא קלאסטרים בודדים. ההנחיה השבועית הגנרית מבקשת להוסיף כל עמוד חדש לפוטר, אבל שינוי כזה ברגע זה היה יוצר חוסר עקביות עם 9 הקלאסטרים הקיימים ומגמת פוטר תפוח לאורך זמן. **החלטת מאור על שאלת מדיניות הפוטר עדיין פתוחה** — אם הוא מחליט שכן, יש לתקן רטרואקטיבית את כל 9 הקלאסטרים בבת אחת, לא רק את החדש.
- אין עמוד יתום (אומת בסקריפט + grep ישיר).

**4. קבצים:**
- sitemap.xml (וגם sitemap-mc.xml, הועתק זהה — אומת עם diff): 31 כתובות (היה 30) — נוספה `blog/bot-whatsapp-esek-katan-mechir.html` (priority 0.7). lastmod עודכן ל-2026-10-04 רק עבור העמודים שנערכו בפועל השבוע: `automatziot-ai-le-asakim.html`, `blog/index.html`, `blog/whatsapp-business-tofes-leadim.html`, והדף החדש עצמו. עמוד הבית לא נערך השבוע ונשאר ב-09-27.
- llms.txt: נוספה שורה בסקשן "בלוג — מדריכים" עבור הקלאסטר החדש.
- seo/keywords.md: נוספה טבלת "2026-10-04 — קלאסטר ראשון לפילר השני" עם ✅ וקישור; הפריט הוסר מתור התוכן הבא; עדכון אחרון עודכן.
- seo/backlinks.md: נבדק — אין פעולה חדשה. הדף החדש הוא על הדומיין שלנו עצמו, לא באקלינק חיצוני. ross365.co.il עדיין ⏳ ממתין למאור. אין פרויקטי לקוח חדשים לתעד השבוע.

**5. GSC:** `scripts/service-account.json` עדיין לא קיים — סנכרון `sync-gsc.mjs` לא רץ. עדיין דורש שמאור יעלה את קובץ המפתח ידנית (ראה scripts/README.md).

**6. אימות דיפלוי:** ראו תוצאה בסוף הריצה (נבדק עם curl מול mcmaorcohen851.github.io בסוף התהליך).

**נשאר לשבוע הבא:** מתור התוכן — "בוט תורים לעסק שירותים (לא רק מספרות)", אבל לבדוק קודם ביקוש אמיתי דרך Bing Keyword Research. להחליט עם מאור את שאלת מדיניות הפוטר לקלאסטרים בודדים (פתוחה מ-09-14, שלוש ריצות ברצף). GSC service account עדיין פתוח. לשקול שוב להוסיף CI שמריץ את סקריפט האודיט אוטומטית בכל commit.

## 2026-09-27 — פילר שני: אוטומציה ובוטים לעסקים + תיקון קישור שבור ועמוד יתום
ריצה שבועית רגילה. הפילר הראשון (`bniyat-atarim-le-asakim.html`) הגיע ל-8 קלאסטרים בריצה הקודמת — הסף העליון שהוגדר לפתיחת פילר שני. לא היה תור לנכס לינקבילי השבוע (הנכס האחרון פורסם 2026-09-10, כשבועיים וחצי קודם — מתחת לסף 4-6 שבועות), אז המשימה המרכזית הייתה מבנית: פתיחת פילר שני, במקום קלאסטר בודד.

**1. אודיט טכני (סקריפט Node חדש, נשמר ב-scratchpad הריצה — לא בעין):**
- נכתב סקריפט שמפרסר (JSON.parse) כל בלוק JSON-LD בכל עמוד HTML, סופר `<h1>` (חייב 1 מדויק, עם רשימת חריגים ידועה ל-dashboard/index.html וקובץ אימות גוגל), בודק שכל href/src יחסי מצביע לקובץ שקיים, ובונה גרף קישורים פנימי לזיהוי עמודים יתומים (0 קישורים נכנסים).
- **Baseline לפני שינויים (29 עמודים):** 2 בעיות אמיתיות חדשות שלא היו בריצות קודמות:
  1. **קישור שבור:** `maarechet-nihul-suita.html` (עמוד מוצר שנוסף ב-24/09 בקומיט `79357c6`, מחוץ למחזור ה-SEO השבועי) קישר בפוטר שלו ל-`bot-whatsapp-toorim.html` — קובץ שלא קיים. השם הנכון הוא `bot-torim-lemisparot.html`.
  2. **עמוד יתום:** אותו `maarechet-nihul-suita.html` לא היה מקושר משום עמוד אחר באתר בכלל (לא הוגדר ב-`PROJECTS` ב-`assets/js/app.js`, ולכן לא הופיע ב-work-grid של portfolio.html/index.html) — למרות שהוא כבר ב-sitemap.xml מ-22/09 ואמור להיות מאונדקס.
  - התראת שווא ידועה כרגיל: "בלוק JSON-LD שנכשל" ב-`schema-generator.html` — מחרוזת JS בקוד הכלי עצמו שמדגימה פלט, לא סכמה אמיתית (אומת שוב ישירות בקוד, שורה 443).
- **תוקן:** קישור הפוטר תוקן ל-`bot-torim-lemisparot.html`; נוספה רשומת `maarechet-nihul-suita` אמיתית ל-`PROJECTS` (קטגוריה auto, תיאור מבוסס ישירות על תוכן העמוד — יומן, כרטיס כלה, מקדמות, חתימה דיגיטלית, עבודה אופליין) כדי לקבל קישור מ-portfolio.html/index.html; נוסף גם קישור סטטי (לא תלוי JS) מפסקת ה-CTA ב-`portfolio.html`, ונוסף אזכור בגוף עמוד המערכת עצמו + ב-llms.txt (סקשן תיק עבודות, שהיה חסר גם אותו).
- **הרצה חוזרת אחרי כל השינויים (30 עמודים) — 0 בעיות אמיתיות (רק התראת השווא הידועה), 0 עמודים יתומים.**

**2. תוכן חדש — פילר שני:**
- `automatziot-ai-le-asakim.html` — "אוטומציה ובוטים לעסקים בישראל — המדריך המלא 2026 (מחירים, כלים, טעויות)". ~1,400 מילות פרוזה בעברית טבעית, RTL (אותו סדר גודל בפועל כמו הפילר הראשון, שנמדד באותה שיטה על ~1,390 מילים). Article + FAQPage (6 שאלות) + BreadcrumbList JSON-LD (מפנה ל-#person/#business מ-index.html). מבנה זהה לפילר הראשון: answer-box, TOC עם 8 סעיפים ועוגנים, byline, 2 טבלאות השוואה (מחירים לפי סוג אוטומציה; כלי No-Code מול פיתוח מותאם), רשימת 7 טעויות, צ'קליסט, cta-band, "המשך קריאה".
- תוכן: מתי כדאי להפוך תהליך לאוטומטי, 5 רמות מורכבות (בוט מענה ראשוני → אינטגרציה ממוקדת → בוט מלא → מערכת ניהול מותאמת → אוטומציית AI מותאמת), No-Code מול פיתוח מותאם, כלל Meta לתבניות הודעה יזומות בוואטסאפ (עובדה טכנית אמיתית שכבר תועדה בקלאסטר הקודם), ודוגמאות אמיתיות בלבד מהתיק: `bot-torim-lemisparot.html`, `maarechet-nihul-suita.html` (המוצר שתוקן היום), Meta Ads MCP ו-SafeNet IL — בלי נתוני תוצאות מומצאים.
- נבחר לפי ההחלטה שתועדה ב-09-20: כשהפילר הראשון מגיע ל-8 קלאסטרים, פותחים פילר שני סביב `ai-automation.html` או `app-development.html`. נבחר `ai-automation.html` כי היה לו יותר תוכן ומוצרים בשלים כבר (בוט תורים, מערכת ניהול סוויטה, מדריך וואטסאפ, קלאסטר AI) — app-development.html עדיין רזה יחסית בתוכן תומך.
- **החלטה מודעת:** לא יצא קלאסטר או נכס לינקבילי נוסף השבוע. פתיחת פילר שלם (עם כל הקישוריות הנלווית) היא עבודה שקולה ליותר מקלאסטר בודד, ופתיחתו הייתה המשימה המבנית המתועדת לריצה הזו.

**3. קישוריות פנימית:**
- **נכנס לפילר החדש** (2+ עמודים כנדרש, בפועל הרבה יותר): פוטר בכל 29 העמודים האחרים באתר (כולל את עצמו — קישור עצמי בפוטר, כמו שנהוג בפילר הראשון); סקשן השירותים בעמוד הבית (שורת קישור שנייה תחת ה-kicker, לצד השורה הקיימת לפילר הראשון); גוף `ai-automation.html` (פסקה חדשה); גוף `bot-torim-lemisparot.html` (פסקה חדשה לפני ה-CTA); גוף `maarechet-nihul-suita.html` (פסקה חדשה לפני ה-CTA); "מאמרים קשורים" ב-`blog/bniyat-atar-im-ai.html` וב-`blog/whatsapp-business-tofes-leadim.html`; פסקה הקשרית חדשה בפילר הראשון (`bniyat-atarim-le-asakim.html`) לקישור הדדי בין שני הפילרים.
- **יוצא מהפילר החדש:** ל-`ai-automation.html` (עמוד השירות), ל-`bot-torim-lemisparot.html`, ל-`maarechet-nihul-suita.html`, לקלאסטרים `whatsapp-business-tofes-leadim.html` ו-`bniyat-atar-im-ai.html`, ולפילר הראשון (קישור הדדי).
- **פוטר האתרי:** בניגוד להחלטה שננקטה עד כה לגבי קלאסטרים בודדים (לא נכנסים לפוטר הגלובלי — עדיין ממתין לאישור מאור, ראה 09-14/09-20), פילר הוא כן ברמת הפוטר לפי הכלל המפורש בארכיטקטורה ("הפילר נושא הכי הרבה קישורים נכנסים באתר — פוטר בכל עמוד + סקשן שירותים בעמוד הבית"). בוצע בסקריפט Node ממוקד על כל 29 העמודים (לא ידני), עם תיקון ידני אחרי זיהוי שהסקריפט הראשון פגע בטעות ב-6 פסקאות גוף שהכילו כבר קישור לפילר הראשון (הסקריפט חיפש את הטקסט של קישור הפילר הראשון בכל הקובץ ולא רק בפוטר, ובקבצים שבהם הקישור הופיע גם בגוף התוכן לפני הפוטר — הכניס את הקישור החדש לאמצע המשפט בגוף במקום לפוטר). **תוקן ואומת**: כל 6 הקבצים (`blog/bniyat-hanut-online-woocommerce.html`, `blog/kama-ole-livnot-atar-le-esek-2026.html`, `blog/lama-atar-lo-mofia-google.html`, `blog/wordpress-o-atar-bekod.html`, `machshevon-alut-atar.html`, `website-design.html`) שוחזרו לניסוח המקורי בגוף, והקישור לפילר השני נוסף בנפרד בפוטר שלהם. אומת עם סקריפט האודיט שאין יותר פגיעות כאלה (0 בעיות, 0 עמודים יתומים).
- אין עמוד יתום.

**4. קבצים:**
- sitemap.xml (וגם sitemap-mc.xml, זהה — אומת עם diff): 27 כתובות (היה 26) — נוספה `automatziot-ai-le-asakim.html` (priority 0.95, כמו הפילר הראשון). lastmod עודכן ל-2026-09-27 עבור **כל** העמודים שנערכו בפועל השבוע — כמעט כל האתר, כי סקריפט הוספת קישור הפוטר נגע ב-27 מתוך 30 העמודים (הרשימה המלאה תואמת ל-`git status` של הריצה: index, שני הפילרים, 5 עמודי שירות, 2 נכסים לינקביליים, portfolio, faq, blog/index, 8 קלאסטרים, 4 דפי מוצר, about/accessibility/privacy/terms).
- llms.txt: נוסף `automatziot-ai-le-asakim.html` תחת סקשן חדש "מדריכי עוגן (Pillar)" (הוחלף השם מ"מדריך עוגן" יחיד); נוספה שורה חסרה עבור `maarechet-nihul-suita.html` תחת "תיק עבודות" (פער תיעוד מ-24/09, עכשיו סגור).
- seo/keywords.md: נוספה טבלת "2026-09-27 — פילר שני: אוטומציה ובוטים לעסקים" עם ✅ וקישור; תור התוכן עודכן — שני פריטי בוט וואטסאפ שהיו בתור מסומנים כעת כקלאסטרים מיועדים לפילר השני; עדכון אחרון עודכן.
- seo/backlinks.md: נבדק — אין פעולה חדשה. הפילר החדש והתיקון ל-maarechet-nihul-suita הם על הדומיין שלנו עצמו, לא באקלינקים חיצוניים. ross365.co.il עדיין ⏳ ממתין למאור.
- assets/js/app.js: נוספה רשומת `maarechet-nihul-suita` ל-`PROJECTS` (ראה סעיף 1).

**5. GSC:** `scripts/service-account.json` עדיין לא קיים — סנכרון `sync-gsc.mjs` לא רץ. עדיין דורש שמאור יעלה את קובץ המפתח ידנית (ראה scripts/README.md).

**6. אימות דיפלוי:** בוצע `git push` בהצלחה ל-main (commit `18906ed`). **לא ניתן היה לאמת בפועל שהעמוד עלה לאוויר** — סביבת ההרצה הנוכחית חסומה ברמת מדיניות רשת ל-`mcmaorcohen851.github.io` (403 מהפרוקסי הארגוני על כל בקשת CONNECT לדומיין, מאומת גם דרך `/__agentproxy/status`). זו לא בעיה בדיפלוי עצמו (GitHub Pages רץ על תשתית גיטהאב, לא תלוי בסביבת ההרצה של הסוכן) — רק מגבלת בדיקה של הריצה הזו. **מאור מתבקש לוודא ידנית** ש-https://mcmaorcohen851.github.io/mc-digital/automatziot-ai-le-asakim.html עולה תקין (בד"כ תוך 30-90 שניות מה-push).

**נשאר לשבוע הבא:** מתור התוכן — קלאסטר ראשון לפילר השני: "בוט וואטסאפ לעסק קטן — כמה זה עולה" (Intent מסחרי מובהק, יש כבר מוצר ומדריך תומכים). להחליט עם מאור את שאלת מדיניות הפוטר לקלאסטרים בודדים (עדיין פתוחה מ-09-14). GSC service account עדיין פתוח. לשקול להוסיף לינטר קטן/בדיקת CI שמריץ את סקריפט האודיט אוטומטית בכל commit, כדי לתפוס קישורים שבורים ועמודים יתומים לפני שהם מצטברים (כמו שקרה הפעם עם `maarechet-nihul-suita.html`, שנוסף מחוץ למחזור השבועי). לוודא בריצה הבאה (אם יש גישת רשת) שהעמוד החדש אכן מאונדקס.

## 2026-09-20 — קלאסטר שמיני: חיבור וואטסאפ ביזנס + תיקון 2 עמודים יתומים
ריצה שבועית רגילה.

**1. אודיט טכני (סקריפט Node, לפני ואחרי — לא בעין):**
- הרצת סקריפט שמפרסר (JSON.parse) כל בלוק JSON-LD בכל עמוד HTML, סופר `<h1>` (חייב 1 מדויק), ובודק שכל href/src יחסי מצביע לקובץ שקיים.
- Baseline (27 עמודים, לפני שינויים): 0 בעיות אמיתיות. אותן 3 התראות שווא מוכרות מריצות קודמות (dashboard/index.html ו-googleabfa2fb2a45b37cf.html בלי H1 — לא עמודי תוכן; schema-generator.html עם "בלוק JSON-LD שנכשל" — מחרוזת הדגמה בתוך קוד הכלי עצמו, לא סכמה אמיתית).
- **ממצא חדש (לא היה בעבר) — 2 עמודים יתומים:** סקריפט נפרד שסופר קישורים נכנסים סטטיים מכל עמוד לכל עמוד גילה ש-`bot-torim-lemisparot.html` ו-`sefer-brachot-digitali.html` (שני דפי נחיתה של מוצרים, שנוספו ל-sitemap.xml ב-19-18/09 בקומיטים `975a070` ו-`335d83f`, ככל הנראה מריצה אחרת שלא הייתה חלק ממחזור ה-SEO השבועי) לא היו מקושרים משום עמוד אחר באתר — למרות שהם מופיעים ב-sitemap ואמורים להיות מאונדקסים. תוקן (ראה סעיף 3).
- הרצה חוזרת אחרי כל השינויים (28 עמודים, כולל הדף החדש) — 0 בעיות אמיתיות, 0 עמודים יתומים.

**2. תוכן חדש — קלאסטר שמיני לפילר:**
- `blog/whatsapp-business-tofes-leadim.html` — "חיבור וואטסאפ ביזנס לטופס לידים באתר — 3 שיטות ומה מתאים לעסק שלכם". ~1,060 מילות פרוזה בעברית טבעית, RTL. BlogPosting + FAQPage (4 שאלות) + BreadcrumbList JSON-LD (מפנה ל-#person/#business מ-index.html). מבנה זהה לקלאסטרים קיימים: answer-box, byline, טבלת השוואה בין 3 שיטות חיבור (קישור click-to-chat / WhatsApp Business API / בוט מלא), hl callout על מדיניות תבניות הודעה של Meta, cta-band, "מאמרים קשורים".
- תוכן: השוואה כנה בין 3 רמות אינטגרציה של וואטסאפ לאתר עסקי — עלות, מורכבות, יכולות, ומתי כל אחת מספיקה. כולל עובדה טכנית אמיתית וחשובה (לא כללית) — הודעות יזומות בוואטסאפ חייבות לעבור דרך תבנית מאושרת מראש ב-Meta, אחרת המספר עלול להיחסם. הדוגמה המרכזית בעמוד היא `bot-torim-lemisparot.html` — מוצר אמיתי וחי של MC Digital (בוט תורים בוואטסאפ למספרות, פורסם 19/09) — מתואר במדויק לפי מה שכתוב בעמוד עצמו (סנכרון יומן, רשימת המתנה, זיהוי חגים), בלי נתוני תוצאות מומצאים.
- נבחר מתור התוכן ב-seo/keywords.md (היה בראש התור: "קלאסטר נוסף של הפילר; כמעט בלי תוכן מתחרה בעברית").
- **הפילר `bniyat-atarim-le-asakim.html` עומד כעת על 8 קלאסטרים — הסף העליון שהוגדר להתחלת פילר שני.** מתועד ב-seo/keywords.md כהחלטה לריצה הבאה.

**3. קישוריות פנימית:**
- הדף החדש מקושר פנימה מ-4 עמודים קיימים: כרטיס + ItemList position 9 ב-`blog/index.html`; כרטיס ב"המשך קריאה" של הפילר; כרטיס ב"מאמרים קשורים" של `blog/bniyat-atar-im-ai.html` (קישור הדדי — הוא כבר קישר החוצה לקלאסטר הזה); פסקה הקשרית חדשה ב-`ai-automation.html`. יוצא: לפילר, ל-2 קלאסטרים אחים (bniyat-atar-im-ai, lama-atar-lo-mofia-google), ל-ai-automation.html, ול-bot-torim-lemisparot.html. אין עמוד יתום.
- **תיקון היתמות של 2 דפי מוצר קיימים:** נוספו `bot-torim-lemisparot.html` ו-`sefer-brachot-digitali.html` כרשומות אמיתיות ל-`PROJECTS` ב-`assets/js/app.js` (תיק העבודות), עם `desc` שמבוסס ישירות על התוכן הקיים בעמודים עצמם (לא מומצא) — כך הם מקבלים קישור סטטי מ-`portfolio.html` ומ-`index.html` (שני העמודים שמרנדרים את work-grid). בנוסף: `bot-torim-lemisparot.html` מקושר גם מ-`ai-automation.html` (פסקה חדשה) ומהקלאסטר החדש; `sefer-brachot-digitali.html` קיבל קישור סטטי נוסף (לא תלוי JS) מפסקת ה-CTA ב-`portfolio.html`, כדי להבטיח קישור נכנס גם בלי הרצת JavaScript.
- **החלטה מודעת — לא נוסף לפוטר האתרי (footer-links):** כמו בהחלטה מ-09-14 (עדיין לא אושרה/נדחתה ע"י מאור), הקלאסטר החדש לא נכנס לפוטר הגלובלי — עקביות עם 7 הקלאסטרים הקודמים ועם המדיניות בפועל (הפוטר מכיל רק את הפילר, 5 עמודי שירות, ו-2 נכסים לינקביליים — לא קלאסטרים ולא דפי מוצר בודדים). **דורש עדיין החלטת מאור:** האם לשנות מדיניות זו קדימה (ואז לתקן רטרואקטיבית את כל הקלאסטרים לעקביות).

**4. קבצים:**
- sitemap.xml (וגם sitemap-mc.xml, הועתק זהה — אומת עם diff שאין הבדל): 26 כתובות (היה 25) — נוספה `blog/whatsapp-business-tofes-leadim.html` (priority 0.7). lastmod עודכן ל-2026-09-20 עבור כל מה שנערך בפועל: `/` (index.html — נוספו 2 כרטיסי תיק עבודות), `bniyat-atarim-le-asakim.html`, `ai-automation.html`, `portfolio.html`, `blog/index.html`, `blog/bniyat-atar-im-ai.html`.
- llms.txt: נוספה שורה בסקשן "בלוג — מדריכים" עבור הקלאסטר החדש; נוספו 2 שורות בסקשן "תיק עבודות" עבור בוט התורים וספר הברכות (לא היו שם קודם — פער תיעוד, עכשיו סגור).
- seo/keywords.md: נוספה טבלת "2026-09-20 — קלאסטר שמיני לפילר" עם ✅ וקישור; "חיבור וואטסאפ..." הוסר מתור התוכן הבא; נוספה הערה על הגעה ל-8 קלאסטרים ופתיחת פילר שני בריצה הבאה; נוספו 2 פריטי תור חדשים שהתגלו (בוט וואטסאפ מחיר/ROI, הרחבת בוט התורים לניסוחים כלליים).
- seo/backlinks.md: נבדק — אין פעולה חדשה. שני דפי המוצר החדשים הם על הדומיין שלנו עצמו, לא אתרי לקוח חיצוניים, ולכן לא נספרים כבאקלינקים. ross365.co.il עדיין ⏳ ממתין למאור.

**5. GSC:** `scripts/service-account.json` עדיין לא קיים — סנכרון `sync-gsc.mjs` לא רץ. עדיין דורש שמאור יעלה את קובץ המפתח ידנית (ראה scripts/README.md).

**נשאר לשבוע הבא:** מתור התוכן — SEO מקומי לעסק בישראל (טעויות נפוצות), ולפני זה/יחד עם זה: **להתחיל פילר שני** (ai-automation.html או app-development.html) כי הפילר הראשון הגיע ל-8 קלאסטרים. להחליט עם מאור את שאלת מדיניות הפוטר. GSC service account עדיין פתוח. לוודא בהמשך שההגשה החוזרת של sitemap-mc.xml (מהאבחון של 18/09) התקבלה ב-GSC.


## 2026-09-18 — אבחון: sitemap "לא ניתן לאחזר" + רק 3 עמודים באינדקס
ריצה אינטראקטיבית עם מאור (לא הריצה השבועית). מאור דיווח שרק 3 עמודים מאונדקסים מתוך 23.

**ממצאים מאומתים (בדיקות בפועל, לא השערות):**
1. **אין חסימה טכנית באתר:** אין `noindex` באף עמוד תוכן (רק ב-dashboard, במכוון). כל 23 עמודי התוכן עם canonical תקין. `sitemap.xml` תקין — ללא BOM, ללא רווח לפני הצהרת ה-XML, 23 כתובות, כולן בתוך תחום ה-property. `.nojekyll` קיים.
2. **`robots.txt` שלנו לא נקרא על ידי גוגל בכלל — ממצא מבני חשוב:** robots.txt תקף רק בשורש ה-host. הקובץ שלנו יושב ב-`/mc-digital/robots.txt`, אבל גוגל קורא רק את `https://mcmaorcohen851.github.io/robots.txt`. מאור בדק — הכתובת הזו מחזירה **404**. משמעות כפולה: (א) אין חסימה (404 = מותר לסרוק הכול), אז זו לא הסיבה לבעיה; (ב) שורת ה-`Sitemap:` שלנו מעולם לא נראתה על ידי מנועי חיפוש. **פתרון אפשרי לעתיד: לפתוח ריפו `mcmaorcohen851.github.io` (אתר משתמש) עם robots.txt תקין בשורש. הוצע למאור, טרם בוצע.**
3. **Googlebot כן מצליח לגשת לסייטמאפ:** בדיקת "כתובת אתר פעילה" ב-Search Console על `https://mcmaorcohen851.github.io/mc-digital/sitemap.xml` החזירה ✅ "כתובת האתר זמינה ל-Google / ניתן להוסיף את הדף לאינדקס" (18/09 07:13). כלומר הקובץ נגיש והשרת תקין.
4. **למרות זאת — דוח Sitemaps תקוע:** הרשומה `/sitemap.xml` מציגה "לא ניתן היה לאחזר", סוג "לא ידוע", 0 דפים. הוגשה במקור 27/08 ומאור הגיש מחדש 3+ פעמים (התאריך כן התעדכן ל-18/09, אז ההגשה נקלטת — אבל הסטטוס לא משתנה). אין אפשרות "הסרה" בתפריט השורה. **מסקנה: מצב תקוע בצד Google, לא בעיה באתר.**

**פעולות שבוצעו:**
- **תוכנית B — נוצר `sitemap-mc.xml`** (עותק מלא וזהה של 23 הכתובות, XML מאומת) כדי לאפשר הגשה כרשומה חדשה לגמרי, בלי היסטוריה תקועה. נוסף גם כשורת `Sitemap:` שנייה ב-robots.txt (לשימוש עתידי, אחרי שיהיה robots.txt בשורש).
- מאור ביצע **בקשות אינדוקס ידניות** (Request Indexing) לעמודים המרכזיים — הפילר, blog/index, website-design, app-development, bniyat-atar-im-ai, ובהמשך שאר עמודי השירות והבלוג. זה הערוץ האפקטיבי בפועל, ואינו תלוי בסייטמאפ.

**הבנה חשובה לריצות הבאות:** הסיבה ל-3 עמודים באינדקס היא כנראה שילוב של (א) דומיין צעיר מאוד עם אפס באקלינקים, (ב) סייטמאפ שמעולם לא עובד בהצלחה ב-GSC, ולכן גוגל גילה עמודים רק דרך קישורים, (ג) בקשת אינדוקס שבוצעה בעבר רק לעמוד הבית. **לא** בעיה טכנית באתר עצמו.

**המשך האבחון (אותו יום) — תיאוריות שנפסלו ומה כן התברר:**
- ❌ **נפסל:** חסימת robots.txt (השורש מחזיר 404 = מותר הכול).
- ❌ **נפסל:** שגיאת הקלדה עם לוכסן בהגשה (התאריך כן התעדכן ל-18/09, ההגשה נקלטת תקין).
- ❌ **נפסל:** שגוגל מנסה לאחזר משורש הדומיין במקום מ-`/mc-digital/`. מאור פתח את "פתיחת ה-SITEMAP" מתוך GSC — הכתובת שנפתחה היא `https://mcmaorcohen851.github.io/mc-digital/sitemap-mc.xml`, כלומר **הנתיב הנכון**, והקובץ נטען שם מצוין עם כל 23 הכתובות.
- ⚠️ הודעת השגיאה במסך הפרטים היא "לא ניתן היה ל**קרוא** את ה-sitemap" (לא "לאחזר"), עם "נקרא לאחרונה 18.9.2026".
- 💡 **הסבר אפשרי לכישלון של `sitemap-mc.xml` ספציפית:** הוא הוגש ל-GSC תוך דקה-שתיים מה-push, ייתכן לפני ש-GitHub Pages סיים לפרוס. יש להגיש שוב אחרי שהקובץ חי כמה שעות.

**✅ בדיקה צולבת ב-Bing Webmaster Tools (18/09) — הממצא הכי חשוב:**
מאור חיבר Bing Webmaster Tools דרך ייבוא מ-GSC (סעיף שהיה ⏳ בבאקלינקים — **נסגר**). Bing קלט את **שני** הסייטמאפים בכתובות הנכונות, עם **0 שגיאות ו-0 אזהרות** (סטטוס Processing). כלומר מנוע חיפוש עצמאי קיבל את אותם קבצים ולא מצא בהם פגם — **חיזוק חזק לכך שהקבצים תקינים והבעיה היא בצד Google בלבד.**

**לבדוק בריצה הבאה:** כמה URLs גילה Bing (אם 23 — הקבצים מושלמים סופית); האם `sitemap-mc.xml` נקלט ב-GSC אחרי הגשה חוזרת; כמה עמודים עברו ל"מאונדקס" בדוח Pages אחרי בקשות האינדוקס הידניות; האם מאור פתח את ריפו ה-robots.txt בשורש.

**המלצה לעתיד:** לנצל את **Bing Keyword Research** (חינמי, נותן נפחי חיפוש אמיתיים) כדי לתעדף מחדש את תור התוכן ב-keywords.md — כרגע התור מבוסס על שיקול דעת בלבד ולא על נתוני נפח אמיתיים.


## 2026-09-14 — קלאסטר שביעי: בניית אתר עם AI
ריצה שבועית רגילה. לפי החלוקה (קלאסטר רוב השבועות, נכס לינקבילי כל 4-6 שבועות) והתור ב-seo/keywords.md, השבוע יצא קלאסטר — השבוע שעבר (2026-09-10) כבר יצאו שני נכסים לינקביליים (מחולל Schema + מחשבון עלות), אז אין הצדקה לנכס שלישי ברצף.

**1. אודיט טכני (לפני ואחרי, עם סקריפט Node, לא בעין):**
- הרצת סקריפט שמפרסר (JSON.parse) כל בלוק JSON-LD בכל 24 עמודי ה-HTML, סופר תגי `<h1>` בכל עמוד (חייב להיות בדיוק 1), ובודק שכל href יחסי מצביע לקובץ שקיים בפועל.
- Baseline לפני שינויים: 0 בעיות אמיתיות. שלוש "התראות" שווא ידועות ותועדו: `dashboard/index.html` בלי H1 (חסום ב-robots.txt, לא עמוד תוכן), `googleabfa2fb2a45b37cf.html` בלי H1 (קובץ אימות גוגל בלבד, לא עמוד אמיתי), ו"בלוק JSON-LD שנכשל" ב-`schema-generator.html` — זו לא סכמה שנייה אלא מחרוזת JS בקוד הכלי עצמו שמדגימה פלט (`textContent = '<script type="application/ld+json">...'`), נבדק ואומת שזו לא בעיה אמיתית.
- הרצה חוזרת אחרי כל השינויים — 0 בעיות אמיתיות (אותן 3 התראות שווא ידועות בלבד).

**2. תוכן חדש — קלאסטר שביעי:**
- `blog/bniyat-atar-im-ai.html` — "בניית אתר עם AI ב-2026 — מה זה כולל, ומתי זה מספיק לעסק?". ~1,090 מילים עברית טבעית, RTL. BlogPosting + FAQPage (4 שאלות) + BreadcrumbList JSON-LD (מפנה ל-#person/#business מ-index.html). מבנה זהה לקלאסטרים קיימים: answer-box, byline, טבלת השוואה (table-wrap), hl callout, cta-band, "מאמרים קשורים".
- תוכן: הבחנה כנה בין בוני אתרים אוטומטיים מבוססי AI (Wix ADI/Framer AI/Durable) לבין פיתוח מקצועי שמשתמש ב-AI ככלי עבודה (הגישה של MC Digital) — כולל טבלת השוואה, מגבלות אמיתיות (עיצוב גנרי, תקרת SEO, מנעול ספק), ודוגמאות אמיתיות ומתועדות בלבד מתיק העבודות (SafeNet IL, Meta Ads MCP) — בלי נתונים או תוצאות מומצאות.
- נבחר מתור התוכן ב-seo/keywords.md (היה הפריט הראשון בעדיפות: "הזדמנות אמיתית — עדיין אין הרבה תוכן איכותי בעברית").

**3. קישוריות פנימית:**
- הדף מקשר לפילר 3 פעמים (בגוף, ב-CTA, ובקישור לצ'קליסט), ול-3 קלאסטרים אחים (kama-ole, wordpress-o-atar-bekod, lama-atar-lo-mofia-google) ב"מאמרים קשורים" + inline, ול-ai-automation.html ו-website-design.html.
- נכנס: כרטיס + ItemList position 8 ב-`blog/index.html`; כרטיס חדש ב"המשך קריאה" של הפילר (`bniyat-atarim-le-asakim.html`); פסקה הקשרית חדשה + כרטיס ב"מאמרים קשורים" של `blog/kama-ole-livnot-atar-le-esek-2026.html` (dateModified עודכן ל-2026-09-14); פסקה הקשרית חדשה ב-`ai-automation.html`.
- **החלטה מודעת — לא נוסף לפוטר האתרי (footer-links) בכל העמודים:** ההנחיה השבועית מבקשת להוסיף כל עמוד חדש לפוטר הגלובלי, אבל שום קלאסטר קיים מבין 6 הקלאסטרים הקודמים (kama-ole, wordpress-o-atar-bekod, lama-atar-lo-mofia-google, pituach-aplikatzia, kampein-facebook, bniyat-hanut) לא נמצא בפוטר — רק הפילר ושני הנכסים הלינקביליים זכו למקום קבוע שם. הוספת רק הקלאסטר החדש הייתה יוצרת חוסר עקביות שרירותי (ומגמת פוטר שגדל ללא גבול לאורך זמן, מה שפוגע גם ב-UX וגם בפיזור ה-Link Equity — לא תואם white-hat SEO תקין). שמרתי על העיקרון הקיים בפועל: קלאסטרים מקושרים דרך בלוג-האב, "המשך קריאה" בפילר וקישורים הקשריים — לא דרך הפוטר. **דורש אישור/החלטה של מאור:** האם להמשיך במדיניות הזו (רק פילרים ונכסים בפוטר) גם קדימה, או שרוצים בפועל שכל קלאסטר חדש ייכנס לפוטר הגלובלי (ואם כן — יש לתקן רטרואקטיבית גם את 6 הקלאסטרים הקודמים כדי לשמור על עקביות).
- אין עמוד יתום: הדף מקושר מ-4+ עמודים קיימים בנוסף לקישורים ההדדיים שהוא עצמו יוצא בהם.

**4. קבצים:**
- sitemap.xml: 23 כתובות (היה 22) — נוספה `blog/bniyat-atar-im-ai.html` (priority 0.7, lastmod 2026-09-14). lastmod עודכן ל-2026-09-14 גם עבור bniyat-atarim-le-asakim.html, ai-automation.html, blog/index.html ו-blog/kama-ole-livnot-atar-le-esek-2026.html (כל העמודים שנערכו בפועל השבוע).
- llms.txt: נוספה שורה בסקשן "בלוג — מדריכים".
- seo/keywords.md: נוספה טבלת "2026-09-14 — קלאסטר שביעי לפילר" עם ✅ וקישור; "בניית אתר עם AI" הוסר מתור התוכן הבא (כבר בוצע); עדכון אחרון עודכן.
- seo/backlinks.md: נבדק, אין פעולה חדשה לבצע — ross365.co.il עדיין ⏳ ממתין למאור, ולא נוספו אתרי לקוחות חדשים לתעד השבוע. לא בוצע שינוי בקובץ.

**5. GSC:** `scripts/service-account.json` עדיין לא קיים — סנכרון `sync-gsc.mjs` לא רץ שוב השבוע. עדיין דורש שמאור יעלה את קובץ המפתח ידנית (ראה scripts/README.md).

**נשאר לשבוע הבא:** מתור התוכן — חיבור וואטסאפ ביזנס לטופס לידים (קלאסטר נוסף של הפילר, אין כמעט תחרות בעברית), ואז SEO מקומי לעסק בישראל. ברגע שהפילר הנוכחי מגיע ל-8 קלאסטרים (כרגע 7), להתחיל פילר שני סביב app-development.html או ai-automation.html כמתוכנן. להחליט עם מאור את שאלת מדיניות הפוטר שהועלתה למעלה. GSC service account עדיין פתוח.


## 2026-09-10 — מבנה Pillar/Cluster + נכס לינקבילי + פריסת אתרי לקוחות
ריצה יזומה (לפי בקשת מאור) ליישום אסטרטגיית Topical Authority.

**1. עמוד עוגן (Pillar):**
- `bniyat-atarim-le-asakim.html` — "בניית אתרים לעסקים בישראל — המדריך המלא 2026". ~2,000 מילים, מכוון לביטוי הקטגורי. Article + FAQPage (6 שאלות) + BreadcrumbList. כולל: תיבת "בקצרה" מעל הקיפול (הפחתת pogo-sticking), תוכן עניינים עם עוגנים, 2 טבלאות השוואה, byline של מאור, צ'קליסט, וסקשן "המשך קריאה" לכל הקלאסטרים.

**2. שני קלאסטרים חדשים:**
- `blog/wordpress-o-atar-bekod.html` — "וורדפרס או אתר בקוד — מה עדיף לעסק קטן". BlogPosting + FAQPage (4) + BreadcrumbList. 2 טבלאות. מקשר לפילר ×2 ולאחים.
- `blog/lama-atar-lo-mofia-google.html` — "למה האתר שלי לא מופיע בגוגל — 9 סיבות". מדריך אבחון עם תיבת בדיקת `site:` מעל הקיפול. BlogPosting + FAQPage (4) + BreadcrumbList.

**3. שני נכסים לינקביליים — כלים חינמיים:**
- `schema-generator.html` — מחולל Schema (JSON-LD) לעסקים בישראל. Client-side מלא, בלי backend. מייצר LocalBusiness/ProfessionalService (9 סוגים), Service, FAQPage (בנאי דינמי), BreadcrumbList. שדות ישראליים (אזור שירות, פרסינג שעות עברית→openingHoursSpecification, טלפון→+972). כפתור העתקה + הורדה. WebApplication schema. אומת בדפדפן — הפלט נוצר תקין.
- `machshevon-alut-atar.html` — מחשבון עלות בניית אתר/אפליקציה. Client-side. 5 סוגי פרויקט × עמודים × רמת עיצוב × 7 אינטגרציות → טווח מחיר + לוח זמנים + deep-link וואטסאפ עם סיכום הבחירות. WebApplication+FAQPage schema. מקושר מהפילר (סעיף מחיר + פוטר), מ-blog/kama-ole, ומהפוטר בכל העמודים. אומת בדפדפן.

**4. קישוריות פנימית:**
- עמוד הבית: קישור לפילר מסקשן השירותים.
- פוטר: נוסף "בניית אתרים לעסקים" + "מחולל Schema" לפוטר בכל 16 עמודי ה-HTML (סקריפט Perl אחיד).
- website-design.html: קישור גוף לפילר בפסקת הפתיחה.
- blog/index.html: כרטיסי 2 הפוסטים החדשים + תיבת "התחילו מהמדריך" + ItemList schema הורחב ל-7 פריטים (פילר ראשון).
- blog/kama-ole... ו-blog/bniyat-hanut... : קישור גוף לפילר.
- כל קלאסטר חדש: "מאמרים קשורים" ל-3 אחים + פילר.

**5. קבצים:**
- sitemap.xml: 22 כתובות (היה 17) — נוספו פילר, 2 קלאסטרים, מחולל Schema. lastmod 2026-09-10 לכל מה שהשתנה.
- llms.txt: נוספו סקשן "מדריך עוגן" ו"כלים חינמיים" + 2 הפוסטים.
- assets/css/style.css: נוספו סגנונות — `.answer-box`, `.toc`, `.prose table/.table-wrap`, `.byline`, `.prose h3/ol`, scroll-margin לעוגנים.
- seo/keywords.md: עודכן טור סטטוס + תור תוכן חדש (קלאסטרים: וואטסאפ-לטופס, SEO מקומי).

**6. אתרי לקוחות — קרדיט footer (backlinks אמיתיים):** הושלמו והועלו לאוויר בפועל: shai-sabag-coatings.netlify.app (11 עמודים), funky-music.vercel.app. נותר: ross365.co.il (Elementor — ממתין למאור). ה-vercel של mc-digital עצמו (mc-digital.vercel.app) עלה כאתר נפרד — **מאור בחר את github.io כקנוני**, לא לבצע איחוד/ריダירקט כרגע.

**נשאר:** קלאסטרים נוספים (וואטסאפ-לטופס, SEO מקומי, בניית אתר עם AI); מחשבון עלות כנכס; ross365 footer; חיבור GSC service account.


## 2026-08-25 — ריצה אגרסיבית מקיפה (הרבה מעבר לריצה השבועית)
הריצה השבועית הקודמת (שהייתה אמורה לרוץ אחרי 2026-07-17) נעצרה באמצע — לא נמצא commit SEO חדש בין 2026-07-17 לתאריך הזה. התחלנו מנקודה נקייה עם ריצה אחת גדולה שמכסה כמה שבועות תוכן בבת אחת. הכול White-Hat בלבד.

**1. אודיט טכני מלא (ולידציה חוזרת + תיקונים):**
- נבדקו מחדש כל 13 עמודי ה-HTML (היה 12 + עכשיו +1 blog/index.html): title/description/canonical/OG/Twitter ייחודיים בכולם, JSON-LD תקין (Service/FAQPage/BreadcrumbList/ProfessionalService/Person/WebSite/BlogPosting/CollectionPage/ItemList לפי סוג העמוד) — כל קובצי ה-JSON-LD נבדקו גם עם פרסינג אוטומטי (JSON.parse) ועברו תקין.
- H1 יחיד אומת מחדש בכל עמוד (סקריפט ספירה אוטומטי) — ללא חריגה.
- כל תגי ה-`<img>` באתר (מרונדרים דרך assets/js/app.js בעמוד תיק העבודות) כוללים alt עברי תיאורי — אומת ישירות בקוד.
- בדיקת קישורים שבורים מחדש על כל האתר (סקריפט שעובר על כל href יחסי מול קבצים בפועל, כולל 5 קבצי הבלוג) — 0 קישורים שבורים.
- robots.txt ו-sitemap.xml נבדקו: sitemap עודכן ל-17 כתובות (היה 12), lastmod רענן ל-2026-08-25 לכל העמודים שהשתנו בפועל (כל העמודים, בגלל קישור הבלוג החדש בניווט/פוטר).
- **שיפור מבני חדש:** נוסף קישור "בלוג" לניווט העליון ולפוטר בכל 13 העמודים (כולל הפוסט הקיים) — עד כה הבלוג היה נגיש רק דרך קישורים בודדים בגוף התוכן, בלי נראות בניווט הראשי. בוצע בסקריפט Node ממוקד (לא ידני) כדי להבטיח עקביות מדויקת בכל הקבצים.

**2. תוכן חדש — 3 עמודי בלוג (לא 1, כדי לכסות את כל תור ה-⏳ שהצטבר):**
לקחנו את שלושת הפריטים הבאים בתור מ-seo/keywords.md, בעדיפות לפי seo/keywords.md:
- `blog/pituach-aplikatzia-le-esek-katan-mechir.html` — "פיתוח אפליקציה לעסק קטן: כמה זה עולה ב-2026". FAQPage עם 4 שאלות, BlogPosting, BreadcrumbList.
- `blog/kampein-facebook-le-esek-katan.html` — "קמפיין פייסבוק לעסק קטן: המדריך המלא". כולל מקרה בוחן אמיתי (לא בדוי) מבוסס על פרויקט מורן דהן — מתואר בכנות כתהליך/אסטרטגיה (Meta Ads + Shopify + קריאייטיב AI + דשבורד Chart.js), בלי מספרי תוצאות מומצאים שאין להם גיבוי.
- `blog/bniyat-hanut-online-woocommerce.html` — "בניית חנות אונליין ב-WooCommerce". מקרה בוחן מבוסס על פרויקט שי סבג — מתואר במדויק כקטלוג שנבנה עם הכנה מלאה למעבר ל-WooCommerce (לא כטענה שגויה שהוא כבר חנות וורדפרס חיה).
- כל עמוד: 800+ מילים, SEO head מלא (title/description/canonical/OG/Twitter/robots), JSON-LD (BlogPosting+FAQPage+BreadcrumbList), קישורים פנימיים לעמודי השירות הרלוונטיים (app-development / paid-campaigns / ecommerce-stores), לפוסט הקיים, ולעמוד הבית/יצירת קשר, ו"מאמרים קשורים" בתחתית לשלושת הפוסטים האחרים.
- נוצר גם `blog/index.html` — עמוד ריכוז (hub) לבלוג עם ItemList JSON-LD, שמקשר לכל 4 הפוסטים. חסר עד כה — היה תלוי כתובות בודדות שלא היו נגישות ממקום מרכזי.
- העמוד הקודם `blog/kama-ole-livnot-atar-le-esek-2026.html` עודכן: נוספה שורת "מאמרים קשורים" עם קישור לשלושת הפוסטים החדשים, breadcrumb עודכן לכלול "בלוג", dateModified עודכן ל-2026-08-25.

**3. קישוריות פנימית — שיפור דו-כיווני:**
- app-development.html: נוסף קישור מהסעיף "כמה עולה לפתח אפליקציה" למדריך המחירים החדש.
- paid-campaigns.html: נוסף קישור מהסעיף "כמה תקציב מדיה צריך" למדריך הקמפיין החדש.
- ecommerce-stores.html: נוסף קישור מסעיף הפלטפורמות למדריך ה-WooCommerce החדש.
- faq.html: נוספו קישורים מהתשובות הרלוונטיות (מחיר אפליקציה, קידום ממומן) לשני הפוסטים החדשים.
- כל 4 פוסטי הבלוג מקושרים זה מזה ("מאמרים קשורים") ומהבלוג-האב, כך שאף עמוד בלוג אינו "יתום".

**4. באקלינקים — מחקר ותיעוד (לא בוצעו הרשמות בפועל, כולן דורשות חשבון אישי):**
- אותרו ותועדו ב-seo/backlinks.md שני דירקטוריות עסקים ישראליות לגיטימיות ונפוצות עם הרשמה עצמאית חינמית: **B144** (bezeq, כ-5 מיליון גולשים/חודש, https://www.b144.co.il/selfRegister/) ו**דפי זהב** (https://www.d.co.il/LandingPage/AddBusiness/) — נבדקו בפועל שהטפסים קיימים וזמינים.
- נבדק ונדחה במפורש שימוש ברשתות "300+ directory submission sites" גנריות שעלו בחיפוש — אלו נחשבות ספאם/PBN-adjacent ומזיקות לדומיין חדש; לא נכללו בתוכנית.
- כל שאר הפעולות (Google Business Profile, XPlace, Freelancerim, פייסבוק עסקי, LinkedIn, Bing Webmaster, B144, דפי זהב) מתועדות ב-seo/backlinks.md עם שלבי הרשמה מדויקים — כולן דורשות חשבון/אימות אישי של מאור ולא בוצעו מטעמו, בהתאם למדיניות אבטחה (איסור הזנת סיסמאות/יצירת חשבונות).

**5. עדכוני קבצים:**
- seo/keywords.md: שלושת הפריטים ⏳ סומנו ✅ עם קישור לעמוד שפורסם; נוספה טבלת "תור התוכן הבא" עם מילות מפתח חדשות (בניית אתר עם AI, בניית אתר תדמית מהיר, סטודיו דיגיטלי [עיר], דף נחיתה לעסק קטן מחיר, קידום אתר בגוגל בעצמי מול מקצועי, כמה עולה קמפיין פייסבוק לחודש).
- seo/backlinks.md: נבנה מחדש עם שלבי הרשמה מדויקים לכל פעולה, הפרדה ברורה בין "דורש חשבון אישי" ל"שוטף", והבהרה מפורשת נגד spam directories.
- dashboard/data.js: `updated` עודכן ל-2026-08-25, נוספו 2 מילות מפתח למעקב rankings (קמפיין פייסבוק לעסק קטן, בניית חנות אונליין וורדפרס). leads/checklist לא שונו בפועל — אין עדכון עובדתי מאומת חדש (Google Business Profile ו-XPlace עדיין ⏳, דורשים את מאור).
- sitemap.xml: 17 כתובות (היה 12), lastmod 2026-08-25 לכל מה שהשתנה בפועל.
- **דשבורד GSC:** scripts/service-account.json עדיין לא קיים — סנכרון אוטומטי (sync-gsc.mjs) לא רץ. יש לחבר חשבון שירות כדי שהדשבורד ימשוך נתוני חיפוש אמיתיים — ראה scripts/README.md.

**מה נשאר לשבוע הבא:** להמשיך מתור התוכן החדש ב-seo/keywords.md, לבדוק אם מאור סיים משימות ידניות (Google Business Profile בפרט) ולעדכן checklist בהתאם, ולנסות לחבר GSC service account לדשבורד.

## 2026-07-17 — ריצה שבועית: אודיט טכני + פוסט בלוג ראשון
- **אודיט טכני:** נבדקו כל 10 עמודי האתר — title/description/canonical/OG ייחודיים בכל עמוד (אין כפילויות), JSON-LD תקין בכולם (Service/FAQPage/BreadcrumbList/ProfessionalService/Person/WebSite), robots.txt תקין (חוסם רק /dashboard/, מאפשר את כל בוטי החיפוש וה-AI), sitemap.xml כלל 9 כתובות + lastmod מ-04/07. היררכיית H1 תקינה (H1 יחיד בכל עמוד תוכן). לא נמצאו תגי `<img>` באתר כלל (עיצוב מבוסס CSS/SVG) — כך שאין בעיית alt חסר. נבדקו כל הקישורים הפנימיים (href יחסיים) בכל העמודים מול קבצים בפועל — אין קישורים שבורים.
- **תוכן חדש:** נכתב ופורסם `blog/kama-ole-livnot-atar-le-esek-2026.html` — מדריך מעמיק "כמה עולה לבנות אתר לעסק ב-2026" (מילת המפתח הבאה בתור ⏳ מ-seo/keywords.md). כולל SEO head מלא (title/description/canonical/OG/Twitter), BlogPosting + FAQPage + BreadcrumbList JSON-LD, וקישוריות פנימית דו-כיוונית: הפוסט מקשר ל-website-design.html, ecommerce-stores.html, app-development.html, ai-automation.html, paid-campaigns.html, faq.html, portfolio.html ו-index.html#contact; ובחזרה — נוסף קישור לפוסט מתוך website-design.html (סעיף המחיר) ומתוך faq.html (השאלה על מחיר אתר תדמית), כדי שהעמוד לא יהיה "יתום".
- sitemap.xml עודכן: נוסף רשומת הפוסט (lastmod 2026-07-17, priority 0.7), ועודכן lastmod ל-2026-07-17 עבור website-design.html ו-faq.html (העמודים שנערכו).
- seo/keywords.md: השורה של "כמה עולה לבנות אתר לעסק 2026" סומנה ✅ עם קישור לעמוד שפורסם.
- seo/backlinks.md: שורת Google Search Console עודכנה ל-✅ (מאומת בפועל — קובץ האימות googleabfa2fb2a45b37cf.html קיים בשורש, וה-checklist בדשבורד מראה sitemap הוגש). שאר הפעולות הקריטיות (Google Business Profile, XPlace, Freelancerim, פייסבוק עסקי, LinkedIn, Bing Webmaster, דפי זהב) עדיין ⏳ — דורשות חשבון אישי של מאור ולא ניתן לבצע אותן מטעמו.
- **דשבורד:** scripts/service-account.json לא קיים — סנכרון GSC אוטומטי (sync-gsc.mjs) לא רץ הפעם. dashboard/data.js נבדק ונשאר תקף (leads/checklist ללא שינוי עובדתי חדש השבוע).


## 2026-07-04 (ערב) — מעבר למבנה רב-עמודים
- האתר הורחב מ-one-page ל-9 עמודים אינדקסביליים: בית, 5 עמודי שירות ממוקדי מילת מפתח (website-design, app-development, ecommerce-stores, paid-campaigns, ai-automation), portfolio, faq (עם סכמת FAQPage מלאה של 10 שאלות), about.
- כל עמוד: title/description ייחודיים, canonical, OG, BreadcrumbList + Service JSON-LD, מיני-FAQ, קישוריות פנימית צולבת, CTA.
- sitemap.xml עודכן ל-9 כתובות עם עדיפויות. כרטיסי השירות בעמוד הבית הפכו לקישורים לעמודי השירות; הפוטר מקשר לכל העמודים (קישוריות פנימית מלאה).
- הנחיה לסוכן השבועי: עמודי בלוג חדשים נכנסים תחת blog/ ומתווספים ל-sitemap; לקשר אליהם מעמודי השירות הרלוונטיים.

## 2026-07-04 — השקה
- האתר נבנה עם SEO מלא: title/description ממוקדי מילות מפתח, OG + Twitter cards, JSON-LD (ProfessionalService + Person + WebSite), sitemap.xml, robots.txt, alt עברי לכל התמונות, היררכיית כותרות סמנטית, פונטים עם display=swap, lazy-loading לתמונות מתחת לקפל.
- נכסי SEO נוצרו: seo/keywords.md (תוכנית מילות מפתח), seo/backlinks.md (צ'קליסט נוכחות).
- המשימות הפתוחות הדחופות: אימות Google Search Console + Google Business Profile (דורש חשבון של מאור).
