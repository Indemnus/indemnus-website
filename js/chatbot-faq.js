/* Indemnus FAQ chatbot - ALL ANSWERS LIVE IN THIS FILE.
 *
 * You can edit the text below without touching chatbot.js.
 * Rules for answers:
 *  - Only say things that are written on the website pages.
 *  - Never add prices, promises, or coverage advice.
 *  - If the site does not say it, send the visitor to a person (use PERSON below).
 *
 * Each topic has:
 *   id        short unique name
 *   title     name of the topic (also used as the button label if "quick" is empty)
 *   quick     label for the quick-reply button (set to "" to hide the button)
 *   keywords  words/phrases that match a typed question. A phrase with more words
 *             scores higher. A trailing * means "starts with" (e.g. "renter*").
 *   answer    the reply, as simple HTML (links allowed; keep it short)
 */
(function () {
  var PERSON =
    '<div class="ic-person">' +
    '<strong>Talk to a person</strong>' +
    '<a href="tel:8009799030">800-979-9030</a>' +
    '<a href="mailto:service@indemnus.com">service@indemnus.com</a>' +
    '</div>';

  var NOADVICE =
    '<p class="ic-note">I can&rsquo;t give quotes or coverage advice here.</p>';

  window.IndemnusFAQ = {
    greeting:
      '<p>Hi! I&rsquo;m iBoy, the Indemnus help bot. Pick a topic below or type a question.</p>' +
      '<p class="ic-note">I can&rsquo;t give quotes or coverage advice here. Please don&rsquo;t share policy, Social Security or card numbers.</p>',

    // Shown when nothing matches well.
    fallback:
      '<p>I&rsquo;m not sure I have the right answer for that. A person at Indemnus can help:</p>' + PERSON +
      '<p>You can also pick one of the topics below.</p>',

    // Shown if someone types a policy number, SSN or card number.
    sensitive:
      '<p><strong>Please don&rsquo;t share personal details here.</strong> I removed that message. Don&rsquo;t type policy numbers, Social Security numbers or card numbers in this chat.</p>' +
      '<p>For anything about your account, please reach a person:</p>' + PERSON,

    person: PERSON,

    topics: [
      {
        id: 'quote',
        title: 'How to get a quote',
        quick: 'Get a quote',
        keywords: ['quote', 'quotes', 'get a quote', 'free quote', 'compare', 'comparison', 'estimate', 'quoting', 'sign up', 'apply', 'start'],
        answer:
          '<p>You can request a free quote on our <a href="quote.html">quote page</a>. Share a few details and an Indemnus agent will compare carriers and get back to you, usually within one business day.</p>' +
          '<p>Prefer to talk? Call <a href="tel:8009799030">800-979-9030</a> and we&rsquo;ll run quotes while you&rsquo;re on the phone.</p>' +
          NOADVICE
      },
      {
        id: 'price',
        title: 'Prices and costs',
        quick: '',
        keywords: ['how much', 'cost', 'costs', 'price', 'prices', 'pricing', 'rate', 'rates', 'premium', 'cheap', 'cheaper', 'cheapest', 'afford*', 'save', 'savings', 'discount*', 'payment', 'pay'],
        answer:
          '<p>I can&rsquo;t give prices or quotes here, because the cost depends on your details. The fastest way to see options is our <a href="quote.html">free quote form</a>, or call <a href="tel:8009799030">800-979-9030</a>.</p>' +
          NOADVICE
      },
      {
        id: 'lines',
        title: 'Lines of coverage',
        quick: 'Lines of coverage',
        keywords: ['lines of coverage', 'all coverage', 'types of coverage', 'types of insurance', 'what insurance', 'what coverage', 'what do you offer', 'what do you sell', 'what do you cover', 'offer', 'offers', 'products', 'policy types', 'kinds of insurance', 'lines'],
        answer:
          '<p>Our <a href="insurance.html">Insurance page</a> lists these lines of coverage:</p>' +
          '<ul>' +
          '<li><a href="insurance.html#auto">Auto</a></li>' +
          '<li><a href="insurance.html#home">Home &amp; Renters</a></li>' +
          '<li><a href="insurance.html#boat">Boat &amp; Watercraft</a></li>' +
          '<li><a href="insurance.html#life">Life</a></li>' +
          '<li><a href="insurance.html#motorcycle">Motorcycle</a></li>' +
          '<li><a href="insurance.html#pet">Pet</a></li>' +
          '<li><a href="insurance.html#rv">RV</a></li>' +
          '</ul>' +
          '<p>Ask me about any of them, or <a href="quote.html">request a quote</a>.</p>' + NOADVICE
      },
      {
        id: 'auto',
        title: 'Auto insurance',
        quick: '',
        keywords: ['auto', 'car', 'cars', 'vehicle*', 'truck*', 'driver*', 'driving', 'automotive', 'hail*'],
        answer:
          '<p><strong>Auto:</strong> Automotive insurance designed to shield drivers from financial losses incurred from car accidents and events like hailstorms.</p>' +
          '<p><a href="insurance.html#auto">See Auto on the Insurance page</a> or <a href="quote.html?type=Auto">request an auto quote</a>.</p>' + NOADVICE
      },
      {
        id: 'home',
        title: 'Home & renters insurance',
        quick: '',
        keywords: ['home', 'homeowner*', 'house', 'renter*', 'renting', 'rent', 'apartment', 'dwelling', 'residence'],
        answer:
          '<p><strong>Home &amp; Renters:</strong> Home insurance and renter&rsquo;s insurance to safeguard residents&rsquo; belongings and homes against natural disasters, accidents, and malicious activities.</p>' +
          '<p><a href="insurance.html#home">See Home &amp; Renters on the Insurance page</a> or <a href="quote.html?type=Home">request a home quote</a>.</p>' + NOADVICE
      },
      {
        id: 'boat',
        title: 'Boat & watercraft insurance',
        quick: '',
        keywords: ['boat*', 'watercraft', 'marine', 'yacht', 'pontoon', 'water craft'],
        answer:
          '<p><strong>Boat &amp; Watercraft:</strong> Boat insurance devised to protect boat owners from accidents and nature-related events.</p>' +
          '<p><a href="insurance.html#boat">See Boat &amp; Watercraft on the Insurance page</a> or <a href="quote.html">request a quote</a>.</p>' + NOADVICE
      },
      {
        id: 'life',
        title: 'Life insurance',
        quick: '',
        keywords: ['life', 'life insurance', 'beneficiar*', 'estate', 'final expense', 'term life', 'whole life', 'death'],
        answer:
          '<p><strong>Life:</strong> Life insurance serving as a strong foundation for overall estate planning and providing for your beneficiaries.</p>' +
          '<p><a href="insurance.html#life">See Life on the Insurance page</a> or <a href="quote.html?type=Life">request a life quote</a>.</p>' + NOADVICE
      },
      {
        id: 'motorcycle',
        title: 'Motorcycle insurance',
        quick: '',
        keywords: ['motorcycle*', 'motorbike', 'bike', 'rider*', 'riding', 'scooter'],
        answer:
          '<p><strong>Motorcycle:</strong> Coverage designed for riders, from daily commuters to weekend cruisers.</p>' +
          '<p><a href="insurance.html#motorcycle">See Motorcycle on the Insurance page</a> or <a href="quote.html">request a quote</a>.</p>' + NOADVICE
      },
      {
        id: 'pet',
        title: 'Pet insurance',
        quick: '',
        keywords: ['pet', 'pets', 'dog', 'dogs', 'cat', 'cats', 'vet', 'vets', 'puppy', 'kitten'],
        answer:
          '<p><strong>Pet:</strong> Help with the cost of vet visits, accidents and illness so care decisions are about your pet, not your wallet.</p>' +
          '<p><a href="insurance.html#pet">See Pet on the Insurance page</a> or <a href="quote.html?type=Pet">request a pet quote</a>.</p>' + NOADVICE
      },
      {
        id: 'rv',
        title: 'RV insurance',
        quick: '',
        keywords: ['rv', 'rvs', 'motorhome', 'motor home', 'camper*', 'campsite', 'camping', 'trailer*'],
        answer:
          '<p><strong>RV:</strong> Whether you travel full time or a few weekends a year, protect your motorhome or camper on the road and at the campsite.</p>' +
          '<p><a href="insurance.html#rv">See RV on the Insurance page</a> or <a href="quote.html">request a quote</a>.</p>' + NOADVICE
      },
      {
        id: 'flood-business',
        title: 'Flood and business insurance',
        quick: '',
        keywords: ['flood', 'business', 'businesses', 'commercial', 'small business', 'company', 'work comp', 'workers comp'],
        answer:
          '<p>Our <a href="about.html">About page</a> says Indemnus can compare and place flood insurance and insurance for small businesses, as well as personal and life coverage.</p>' +
          '<p>For details, please talk to a person:</p>' + PERSON
      },
      {
        id: 'service',
        title: 'Customer service and how to reach us',
        quick: 'Customer service',
        keywords: ['contact', 'contact us', 'reach', 'reach you', 'phone', 'call', 'number', 'email', 'e mail', 'address', 'mail', 'mailing', 'customer service', 'support', 'help', 'location', 'where are you', 'where is your office'],
        answer:
          '<p>You can reach Indemnus here:</p>' +
          '<ul>' +
          '<li>Toll free: <a href="tel:8009799030">800-979-9030</a></li>' +
          '<li>Main: <a href="tel:5152741111">515-274-1111</a></li>' +
          '<li>Email: <a href="mailto:service@indemnus.com">service@indemnus.com</a></li>' +
          '<li>Mailing address: PO Box 65487, West Des Moines, IA 50265</li>' +
          '</ul>' +
          '<p>You can also use the <a href="contact.html">Contact Us page</a> or see <a href="customer-service.html">Customer Service</a>.</p>'
      },
      {
        id: 'hours',
        title: 'Office hours',
        quick: '',
        keywords: ['hours', 'open', 'opens', 'closed', 'close', 'closing', 'what time', 'office hours', 'business hours', 'weekend', 'saturday', 'sunday', 'holiday*', 'walk in', 'visit'],
        answer:
          '<p>Our office hours are Monday to Friday, 9:00 am to 5:00 pm. We are closed on Saturday and Sunday.</p><p>You can reach a person during those hours:</p>' + PERSON
      },
      {
        id: 'claims',
        title: 'Claims and policy changes',
        quick: 'Claims & changes',
        keywords: ['claim', 'claims', 'file a claim', 'accident', 'damage', 'stolen', 'theft', 'change', 'changes', 'update', 'id card', 'id cards', 'insurance card', 'proof of insurance', 'certificate*', 'add a car', 'add a vehicle', 'remove', 'mortgage', 'billing', 'bill', 'service request', 'client center', 'portal', 'carrier', 'carriers', 'coverage review', 'move', 'moved', 'moving'],
        answer:
          '<p><strong>Claims and billing:</strong> you can contact your insurance company directly. Our <a href="customer-service.html#carriers">Customer Service page</a> lists the carriers and their claims phone numbers and websites. Not sure who your carrier is? Call us at <a href="tel:8009799030">800-979-9030</a>.</p>' +
          '<p><strong>Policy changes:</strong> on the Customer Service page you can send a <a href="contact.html?topic=Policy%20service">service request</a> to ask for auto ID cards, add or remove a vehicle or driver, update your address or mortgage company, certificates, or a coverage review. Our team will follow up.</p>' +
          '<p class="ic-note">Please don&rsquo;t share policy numbers in this chat.</p>'
      },
      {
        id: 'sms',
        title: 'Text us (SMS)',
        quick: 'Text us (SMS)',
        keywords: ['text', 'texts', 'texting', 'text us', 'sms', 'text message*', 'stop', 'opt out', 'unsubscribe', 'help text', 'message rates', 'text number', 'number to text', 'what number do i text'],
        answer:
          '<p>Indemnus uses text messaging for conversations only. We only reply to texts you send us first, and we don&rsquo;t send marketing or promotional texts.</p>' +
          '<p>Message frequency varies, and message and data rates may apply. Text <strong>STOP</strong> to opt out or <strong>HELP</strong> for help.</p>' +
          '<p>Read the full <a href="sms-terms-and-conditions.html">SMS Terms &amp; Conditions</a> and our <a href="privacy-policy.html">Privacy Policy</a>.</p>' + '<p>Our text number is <a href="sms:+18009799030">800-979-9030</a>, the same number you can call.</p>' + PERSON
      },
      {
        id: 'privacy',
        title: 'Privacy',
        quick: '',
        keywords: ['privacy', 'private', 'personal information', 'my information', 'my data', 'data', 'secure', 'security', 'share my', 'sell my', 'cookies', 'tracking', 'terms'],
        answer:
          '<p>You can read how Indemnus collects, uses and protects information in our <a href="privacy-policy.html">Privacy Policy</a>. For text messages, see the <a href="sms-terms-and-conditions.html">SMS Terms &amp; Conditions</a>.</p>' +
          '<p>This chat does not ask for personal information. Please don&rsquo;t type policy numbers, Social Security numbers or card numbers here.</p>'
      },
      {
        id: 'about',
        title: 'About Indemnus',
        quick: 'About Indemnus',
        keywords: ['about', 'about us', 'who are you', 'who is indemnus', 'indemnus', 'agency', 'independent', 'company', 'history', 'years', '25', 'since', 'founded', 'team', 'licensed', 'license', 'states', 'nationwide', 'iowa', 'west des moines', 'advisor*', 'agent*'],
        answer:
          '<p>INDEMNUS is an independent insurance agency serving individuals, families, and businesses across the United States. We compare coverage from a wide range of respected national and specialty carriers, help you put the right protection in place, and stay with you after the policy is issued.</p>' +
          '<p>Our team is based in West Des Moines, Iowa, and works with clients nationwide. We are licensed in Iowa and in additional states across the country. For which states, please ask a person.</p>' +
          '<p>Read more on our <a href="about.html">About page</a>.</p>'
      },
      {
        id: 'advice',
        title: 'Advice, buying or cancelling',
        quick: '',
        keywords: ['should i', 'recommend*', 'advice', 'advise', 'best coverage', 'which policy', 'which plan', 'am i covered', 'is it covered', 'is this covered', 'covered', 'do i need', 'how much coverage', 'deductible*', 'limits', 'buy', 'purchase', 'bind', 'cancel', 'cancel my policy', 'cancellation', 'renew', 'renewal', 'renewals', 'endorsement*', 'what is covered', 'exclusion*'],
        answer:
          '<p>I can&rsquo;t give quotes or coverage advice, and I can&rsquo;t buy, change or cancel coverage in this chat. An Indemnus advisor can help with that:</p>' + PERSON +
          '<p>Or <a href="quote.html">request a free quote</a> and an agent will follow up.</p>'
      },
      {
        id: 'person',
        title: 'Talk to a person',
        quick: 'Talk to a person',
        keywords: ['person', 'human', 'real person', 'agent', 'representative', 'rep', 'someone', 'operator', 'talk to', 'speak to', 'call me', 'live', 'talk to a person', 'talk to a human'],
        answer:
          '<p>Of course. You can reach a person at Indemnus here:</p>' + PERSON +
          '<p>Or use the <a href="contact.html">Contact Us page</a>.</p>'
      },
      {
        id: 'greeting',
        title: 'Hello',
        quick: '',
        keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy'],
        answer:
          '<p>Hello! What would you like to know? Pick a topic below or type a question.</p>'
      },
      {
        id: 'thanks',
        title: 'Thanks',
        quick: '',
        keywords: ['thanks', 'thank you', 'thx', 'ty', 'bye', 'goodbye', 'great', 'perfect'],
        answer:
          '<p>You&rsquo;re welcome! If you need anything else, I&rsquo;m here, or you can call <a href="tel:8009799030">800-979-9030</a>.</p>'
      }
    ]
  };
})();
