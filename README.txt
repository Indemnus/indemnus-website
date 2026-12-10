Indemnus Insurance Agency - website files ("insurance on your terms")
=====================================================================

Open index.html in any browser to preview. To publish, upload everything
(the .html files plus the css/, js/ and img/ folders) to your web host.

LOGO: the logo is now saved at img/indemnus-25-years.png (25 years logo from Chad); hero shield is img/indemnus-shield.png.

Brand: blue #0077A3, charcoal #2C2C2C, grey #EAEAEA, orange accent
#F9B46B, Cabin + Open Sans fonts (same as the current site). Colors are
variables at the top of css/style.css.

Before going live, search the files for "EDIT":
1. quote.html and contact.html: set form action="#" to a real form
   handler (Formspree, Netlify Forms, or your host's form script).
   Until then the forms show a thank-you message but send nothing.
2. customer-service.html: carrier list (7 carriers) is filled in; to add
   one, edit the CARRIERS list. Link Client Center to your portal if you have one.
3. Office hours (Mon-Fri 9-5, closed Sat/Sun, per Chad) are set on contact.html and in the chatbot.
4. privacy-policy.html and sms-terms-and-conditions.html contain your Nov 23, 2026 Privacy Policy
   and SMS Terms. The pages are named privacy-policy.html and sms-terms-and-conditions.html so they match the URLs already given to RingCentral.

v2 (Dec 2, 2026): about.html uses Chad Davis's About Us copy as written (team section removed); logo added; legal pages renamed.

v4 (Dec 2, 2026): FAQ chatbot added (help button at bottom-right of every page)
------------------------------------------------------------------------------
Files: js/chatbot.js (the logic), js/chatbot-faq.js (ALL the answers),
css/chatbot.css (the look). Each page loads them near the end of the page.
There are no outside libraries and no network calls. It sets no cookies and
does no tracking. The only thing stored is the visitor's chat history in
sessionStorage (this browser tab only; it clears when the tab is closed).

HOW TO EDIT ANSWERS (no coding needed)
1. Open js/chatbot-faq.js in a text editor.
2. Each topic is one block with: id, title, quick (the button label; "" = no
   button), keywords (words a visitor might type), and answer (simple HTML).
3. Change the text inside answer: '...'. Keep the quotes and the + signs.
   Use &rsquo; for an apostrophe and &amp; for "&".
4. To add a topic, copy a whole { ... } block, give it a new id, and put it in
   the list (a comma after each block). To remove one, delete its block.
5. Keywords: a longer phrase scores higher than one word. A trailing * means
   "starts with" (renter* matches renter, renters, renting...).
6. Only write facts that are on the website pages. If the site does not say it,
   send people to PERSON (phone 800-979-9030 and service@indemnus.com).
   Do not add prices or coverage advice.
7. Office hours are Monday-Friday 9:00 am - 5:00 pm, closed Saturday and Sunday. They are on
   contact.html and in the "hours" topic of js/chatbot-faq.js; change both if they change.
To test: open any page with ?chat=open at the end of the address
(example: index.html?chat=open) to open the chat on load.

WHERE THE AI HOOK IS (for later; nothing AI is built or turned on now)
In js/chatbot.js, window.IndemnusChat.answerProvider is null. If a page sets it
to a function, that function is called first for every typed question:
    window.IndemnusChat.answerProvider = async function (text, context) {
      return "plain text answer";        // or { html: "<p>...</p>" }, or null
    };
Returning null (or an error, or taking longer than 8 seconds) falls back to the
FAQ matcher. Quick-reply buttons always use the FAQ answers.
An AI version would need (not built, not configured):
 - a small serverless function (for example a Netlify Function) that holds the
   AI key and calls the AI service, so the key is never in the web page;
 - an AI account owned by Indemnus (not a personal account);
 - strict rules so it never gives quotes or coverage advice, never binds
   coverage, and never collects policy numbers, SSNs or card numbers; and
 - an update to the Privacy Policy and the chat notice, because messages would
   then leave the browser.

v5 - Quote requests without EZLynx
- quote.html and contact.html now submit as lead-capture forms (Netlify Forms: data-netlify, honeypot spam trap). Nothing depends on EZLynx being up.
- After deploying to Netlify: Site > Forms > Notifications > add an email notification (service@indemnus.com) so each request reaches the team.
- If a send fails (or takes over 10 seconds) the visitor sees the phone number and an email link with their details pre-filled, so no request is lost.
- thanks.html is the confirmation page if JavaScript is off.
- Optional later: forward submissions into EZLynx as leads (e.g. via Zapier) without showing anything live to the customer.

v6 - About page
- about.html uses css/about.css and js/about.js: numbered editorial sections, a dark gold-trimmed "What We Offer" band with three cards, numbered "Why Choose" tiles, and a "How We Work" timeline whose line fills as you scroll.
- Text is unchanged from before. Reveals are staggered blur-fade-ups, and are switched off for visitors with "reduce motion" turned on.

v8 - Customer Service page
- Scroll reveals via css/reveal.css and js/reveal.js (elements marked data-r). Design unchanged.
- Carrier logos in img/carriers/ (Geico, Liberty Mutual, Nationwide, Progressive). Foremost currently shows an "F" placeholder badge: replace it with the official Foremost logo file from the Foremost agent portal (Marketing Resources), then swap the span in customer-service.html for an img.
- Carrier logos are the carriers' trademarks, shown to identify each carrier.

v9 - About page: timeline line now sits behind the numbered circles.

v10 - Scroll reveal on every page (index, insurance, contact, quote, privacy, SMS terms). Pages with <body data-auto-reveal> are marked automatically by js/reveal.js; designs unchanged.

v11 - Home page: IBOY artwork (img/iboy-welcome.jpg) on the right of the Welcome section, faded into the page.

v12 - Home hero: speech bubble "Insurance on your terms" next to iBoy.

v13 - Hero speech bubble moved to the right of iBoy.

v14 - Foremost logo (img/carriers/foremost.png) on Customer Service carrier card.

v15 - Browser feature check (head script in every page). Browsers lacking IntersectionObserver / CSS variables / transform / filter get the plain static site with no scroll or hover effects; so do visitors with JS off. Preview with ?static=1 on any URL. Fallback CSS is at the end of css/style.css.
v16 - Header/footer logo reverted to img/indemnus.png (no 25 badge); 25 Years badge cropped and placed on the iBoy Welcome image (old shield logo removed); bubble arrow moved to left toward iBoy's mouth.
v17 - Welcome area now shows the standalone 25 Years badge (img/badge-25-years.png) instead of the iBoy picture.
v18 - Welcome copy on index.html rewritten (cleaner version, Chad to confirm wording).
