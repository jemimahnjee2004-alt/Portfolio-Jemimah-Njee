'use strict';
/* ===== DATA — add projects here. Set img:'images/file.jpg' to replace a placeholder. ===== */
const CATEGORIES = [
  {id:'graphic',  title:'Graphic Design', label:'Graphic Design', desc:'Posters, layouts and visual communication.'},
  {id:'branding', title:'Brand Identity', label:'Branding', desc:'Visual systems and brand expression.'},
  {id:'advertising', title:'Advertising', label:'Advertising', desc:'Campaign concepts and creative direction.'},
  {id:'uiux',     title:'UI/UX and Web Design', label:'UI/UX & Web', desc:'Digital interfaces and responsive layouts.',  },
  {id:'motion',   title:'Motion Graphics', label:'Motion', desc:'Movement, rhythm and visual storytelling.'}
];
const PROJECTS = [
  {id:'nadhari', cats:['branding'], title:'Nadhari — Pure Green Tea', type:'Brand identity, packaging and product presentation', c:['#C7F36B','#20211E'], featured:true,img:'images/Nadhari — Pure Green Tea.jpg',
    desc: [
  'A four-panel box packaging design for Nadhari Pure Green Tea ("Chai asili ya Kenya", 40g / 25 tagged tea bags) featuring front display, nutritional and manufacturing details, sustainability and brewing instructions, plus QR code and origin branding.'
],
story: {
  problem: 'Tea packaging needs to stand out on shelves with an authentic Kenyan identity while organizing nutrition tables, batch dates, sustainability notes, and brewing steps across four small box panels without feeling cluttered.',
  insight: 'Using a unified sage-green leaf pattern, a dark charcoal wave base, and clear panel-by-panel hierarchy keeps the front bold and inviting while making back and side instructions effortless to read.',
  process: 'Designed a cohesive four-panel layout pairing the Nadhari serif wordmark with a subtle botanical background, framed the front tea cup visual in a dark rounded arch, structured the back nutritional table and manufacturer specs, and illustrated simple 4-step brewing icons alongside compostable packaging messaging and a scannable QR side panel.',
  result: 'Delivered a complete, print-ready four-panel tea box packaging suite that balances Kenyan heritage, eco-conscious storytelling, and clear shelf readability.'
},
tools: 'Adobe Illustrator'
   },
  {id:'campaign', cats:['graphic'], title:'Food advert poster', type:'Advertising and poster design', c:['#20211E','#C7F36B'], featured:true, img:'images/Food advert poster.jpg',
    desc:[
      'This food poster sets a fresh, energetic, and appetizing mood that feels lively and approachable for a fast-casual food launch.',
      'For visual direction and color choice, a clean white background lets the wrap and bold headline pop, while layered green brush strokes, floating leaf and chili accents, and curved shapes add movement and emphasize freshness and brand identity.'
    ],
    tools:'Adobe Illustrator, Corel draw',
    process:'In the creative process, combining clean product cutouts, soft drop shadows, and a clear typographic hierarchy created an eye-catching promotional piece that highlights the dish and keeps ordering details easy to spot.'
  },
  {id:'digital', cats:['uiux'], title:'Bora Eats', type:'UI/UX and web design concept', c:['#DEDBD1','#20211E'], featured:true, img:'images/Bora Eats.jpg',
    desc:[
      'A UI/UX and web design concept for Bora Eats focused on straightforward browsing and clear visual hierarchy across screens.'
    ],
    story:{
      problem:'Browsing food options and moving through a screen flow can feel slow or confusing when layouts are cluttered.',
      insight:'Clear visual grouping, readable labels, and obvious next steps help users decide faster without getting lost.',
      process:'Mapped out the screen structure and interface components in Figma, tested spacing and contrast, and refined the layout for clarity.',
      result:'Created a cohesive UI/UX presentation showcasing the interface flow and visual system.'
    },
    tools:'Figma'
  },
  {id:'nexora', cats:['branding'], title:'Nadhari', type:'Logo Design', c:['#DEDBD1','#20211E'],featured:true, img:'images/Nadhari.jfif',
    desc:
[
'A brand identity design for Nadhari, featuring a nature-inspired logo, earthy colour palette, and consistent branding across merchandise, packaging, and digital platforms.'
],

story:
{
problem: 'Creating a recognizable and consistent visual identity across different brand applications.',

insight: 'Natural green tones, simple typography, and a memorable logo communicate the brand’s connection to nature.',

process: 'Designed a minimalist logo and developed a cohesive visual identity, applying it to merchandise, packaging, signage, and digital platforms.',
result: 'Created a unified brand identity with consistent visual elements across multiple touchpoints.'
},

tools: 'Adobe Illustrator, Photoshop'
  },
  {id:'eribra', cats:['branding'], title:'yala springs', type:'Water Branding Mockeups', c:['#C7F36B','#20211E'], img:'images/yala springs.jpg',
    desc: [
  'Front and back bottle label design and brand mark for Yala Springs Natural Spring Water, highlighting purity and mineral composition.'
],
story: {
  problem: 'Bottled water labels must communicate freshness and trust at a glance while fitting detailed nutritional tables and regulatory text onto a compact 500ml wrap.',
  insight: 'Combining a water-droplet river icon with deep navy (#131F3B) and crisp cyan (#37A9D5) establishes immediate visual trust and hydration cues.',
  process: 'Crafted the droplet-and-stream emblem, structured the arched front badge for shelf impact, and formatted a high-contrast back panel housing the mineral table, source details, and barcode.',
  result: 'Produced a crisp, commercial-ready beverage label system complete with brand color specifications and 3D bottle mockups.'
},
tools: 'Adobe Illustrator, Adobe Photoshop'
  },
  {id:'urban', cats:['branding'], title:'business', type:'Visual Identity', c:['#77786F','#F5F3EC'], img:'images/business.jfif',
    desc: [
  'A comprehensive brand identity and stationery design project for Elimu Hub, focused on creating a consistent and recognizable visual identity across educational and corporate materials.'
],

story: {
  problem: 'Elimu Hub needed a cohesive visual identity that could establish brand recognition and maintain consistency across different communication and promotional materials.',

  insight: 'Applying consistent logo placement, typography, and brand colors across stationery and merchandise creates a professional, unified brand experience.',

  process: 'Developed a visual identity system using the Elimu Hub logo, a combination of academic blue, bright yellow, white, and dark grey. Applied the branding across stationery, office supplies, merchandise, and promotional materials using realistic mockups.',

  result: 'Delivered a cohesive brand identity presentation featuring branded letterheads, notebooks, business cards, envelopes, mugs, tote bags, USB drives, phone cases, and other corporate stationery.'
},

tools: 'CorelDRAW, Adobe Photoshop'
  },

  {id:'royal', cats:['branding'], title:'snail cream packaging', type:'Logo and Packaging', c:['#20211E','#C7F36B'], img:'images/snail cream packaging.jpg',
    desc: [
  'A coordinated skincare label collection for Odelia Skincare covering body brightening cream, snail cream, body scrub, and glow serum.'
],
story: {
  problem: 'Skincare product lines require dense regulatory and usage details—ingredients, benefits, directions, and batch dates—without looking cluttered or clinical.',
  insight: 'Framing text inside clean white rounded containers over soft blush-pink gradients keeps technical details scannable while preserving an elegant beauty aesthetic.',
  process: 'Designed wrap-around and front-panel label layouts for 300ml and 500ml containers, standardizing the floral emblem, serif product titles, and contact/date tables across all four SKUs.',
  result: 'Created a unified, shelf-ready cosmetic label suite that balances feminine visual appeal with clear consumer information.'
},
tools: 'Adobe Illustrator, Adobe Photoshop'
  },
  {id:'glitz', cats:['branding'], title:'Bora eats branding', type:'Branding Mockeups', c:['#F5F3EC','#20211E'], img:'images/Bora eats branding.jpg',
    desc: [
  'Coordinated brand merchandise and visual identity presentation for Bora Eats across apparel, packaging, flags, mugs, and promotional items.'
],
story: {
  problem: 'A food brand expanding into physical touchpoints risks looking fragmented if its logo and graphic motifs are applied inconsistently across items.',
  insight: 'Combining the fork-and-spoon leaf mark with concentric green circular patterns and a bold black-and-green palette keeps every item unmistakably Bora Eats.',
  process: 'Adapted the brand mark and organic swirl graphics across a polo shirt, cap, tote bag, flag, mug, pen, lighter, flash drive, and mobile screen in cohesive mockups.',
  result: 'Created a unified merchandise and branding showcase demonstrating how the identity scales across promotional and everyday items.'
},
tools: 'Adobe Illustrator, Adobe Photoshop'
  },
  {id:'brightroot', cats:['branding'], title:'Business cards branding', type:'Business cards Branding', c:['#C7F36B','#77786F'], img:'images/Business cards branding.jpg',
    desc: [
  'Print business card design featuring a gold-on-dark aesthetic.'
],
story: {
  problem: 'Legal and notary services need business cards that project authority, formal credibility, and instant legibility at a glance.',
  insight: 'Pairing a classic scales-of-justice emblem with metallic gold typography on a rich dark textured card stock creates a formal, high-trust impression.',
  process: 'Structured the scales emblem, firm name, and official title in clean hierarchy, formatted the layout for physical print production, and presented finished card prints.',
  result: 'Delivered authoritative, print-finished legal business cards suited to client handoffs and formal professional settings.'
},
tools: 'Adobe Illustrator, Adobe Photoshop'
  },
  {id:'feat5', cats:['advertising'], title:'Beauty Poster', type:'Graphic design and Visual identity', c:['#77786F','#F5F3EC'], featured:true, img:'images/Beauty Poster.jpg',
    desc: [
  'An advertising poster for Tess Beauty promoting makeup, piercing, lash extensions, and manicure and pedicure services in Ruiru.'
],
story: {
  problem: 'Beauty clients looking for salon services want to see real visual examples of the work and quickly find out where and how to book.',
  insight: 'Combining a glowing portrait and service sample photos with a clear list of treatments, a "Book Now" callout, and Ruiru contact details builds interest and trust.',
  process: 'Arranged the beauty photos, grouped the four main services inside a dark maroon panel, used soft pink and maroon tones, and placed the location and phone/WhatsApp numbers at the bottom.',
  result: 'Produced an inviting service ad that showcases beauty results and guides potential clients straight to booking.'
},
tools: 'Adobe Photoshop, Adobe Illustrator'
  },
{id:'Campaign', cats:['advertising'], title:'Food advert poster', type:'Graphic design and Visual identity', c:['#77786F','#F5F3EC'], img:'images/Food advert poster.jpg',
  desc: [
  'A promotional food poster advertising the launch of Delicious Treta at Bora Eats with a special offer and easy ways to order.'
],
story: {
  problem: 'People scrolling past food ads often ignore posts that do not immediately show what the food looks like or how to get it.',
  insight: 'Showing a tasty wrap right in the center alongside a clear launch message, special offer, location in Juja, phone number, and QR code makes it easy for hungry buyers to act fast.',
  process: 'Placed the wrap over green brush strokes and leaf/chili accents, used bold text for the product name and offer, and grouped the address, phone number, and QR code for quick reading.',
  result: 'Created a clear, eye-catching launch ad that promotes the new wrap while making ordering and finding the shop simple.'
},
tools: 'Adobe Photoshop, Adobe Illustrator'
},
  {id:'feat4', cats:['graphic'], title:'Beauty Poster', type:'Add title and category', c:['#C7F36B','#77786F'], img:'images/Beauty Poster.jpg',
    desc:[
      'This poster design conveys a feminine, glamorous and elegant mood, creating a sense of beauty, confidence and sophistication. .',
      ' The design uses a modern beauty aesthetic, combining a prominent beauty portrait, supporting service images, bold typography and decorative floral elements. Burgundy was chosen to communicate elegance and confidence, while soft pink introduces femininity and warmth. Together, the colours create a balance between boldness and softness.'
    ],
    tools:'Adobe Illustrator',
    process:'Selected the colour palette and beauty imagery, then arranged the content to create a clear visual hierarchy. The result is an eye-catching poster that promotes the services and encourages bookings.'
  },
  {id:'feat6', cats:['branding'], title:'Pishi restaurant', type:'Branding Mockeups', c:['#F5F3EC','#20211E'], featured:true, img:'images/Pishi restaurant.jfif',
    desc: [
  'A hospitality branding package for Pishi Restaurant featuring a fresh leaf-inspired emblem applied across staff uniforms, takeaway packaging, and stationery.'
],
story: {
  problem: 'Food and restaurant brands need an approachable, hygienic, and consistent look that translates cleanly from kitchen aprons to takeaway cups.',
  insight: 'Pairing a bright green-and-gold leaf icon with friendly script lettering evokes fresh ingredients and warm hospitality.',
  process: 'Created the circular badge logo in vector format, established a vibrant green and kraft-brown color system, and mocked up real-world deliverables including polo shirts, aprons, bags, mugs, and menu cards.',
  result: 'Delivered a complete hospitality identity kit ready for physical print, embroidery, and everyday restaurant operations.'
},
tools: 'Adobe Illustrator, Adobe Photoshop'
  },
  {id:'g4', cats:['graphic'], title:'Church poster', type:'Graphic design and Visual identity', c:['#C7F36B','#20211E'], img:'images/Church poster.jpg',
    desc:[
      'The poster creates an uplifting, spiritual and energetic mood, reflecting worship, unity and youthful expression. It aims to inspire participation and create anticipation for the event.',
      'The design follows a dramatic worship-inspired aesthetic, using a grayscale background image of raised hands to communicate praise and worship. Black and white create contrast and a solemn atmosphere, while golden light effects introduce warmth,hope and a divine feel. Bold typography and brushstroke textures add energy and emphasis to the event title.'
    ],
    tools:'Adobe Illustrator',
    process:'Combined worship imagery, lighting effects and bold typography to establish a clear visual hierarchy. The result is an engaging event poster that communicates the event details while capturing the spirit of youth worship.'
  },
  {id:'g5', cats:['graphic'], title:'Environmental poster', type:'Graphic design and Visual identity', c:['#DEDBD1','#77786F'], img:'images/Environmental poster.jpg',
    desc:[
      'The poster sets a hopeful, collaborative mood that inspires collective responsibility and respect for environmental heritage.',
      'For visual direction and color choice, earth tones and deep greens symbolize growth, framing a central photo of hands planting a sapling against a clean white background for readability.'
    ],
    tools:'Corel draw',
    process:'In the creative process, combining communal action photography, cultural storytelling, and clear action icons creates an engaging campaign that motivates conservation.'
  },
 {id:'g6', cats:['graphic'], title:'invitation card', type:'Graphic design and Visual identity', c:['#20211E','#F5F3EC'], img:'images/invitation card.jpg',
 desc:[
      'The invitation card sets a warm, respectful, and formal mood, welcoming guests into a spirit of faith, fellowship, and community support.   ',
      'For visual direction and color choice, deep royal blue aligns with the Mothers Union brand identity to convey trust and reverence, while soft flowing waves against a clean white background keep the layout airy and easy to read.'
    ],
    tools:'Corel draw',
    process:'In the creative process, pairing a bold central banner, script accents, and a clear typographic hierarchy highlights the event purpose, date, and theme while leaving clean space for personalized guest details.   '
 },
  {id:'motion2', cats:['motion'], title:'Press release', type:'Motion and Animation', c:['#C7F36B','#20211E'], vid:'Videos/press release.mp4',
    desc:
[
'A motion graphics press release video for CHAWAKIRO at Rongo University, announcing an upcoming book launch and highlighting its purpose, key activities, and expected attendees.'
],

story:
{
problem: 'Communicating event details in an engaging and easily understandable way.',

insight: 'Combining motion graphics, visuals, and concise text makes event information more engaging and accessible.',

process: 'Developed an animated press release using text animations, transitions, photographs, and institutional branding to communicate key event details.',

result: 'Created an informative motion graphics video promoting the book launch and its significance.'
},

tools: 'Adobe After Effects, Adobe Premiere Pro'
  },
  {id:'uiux2', cats:['uiux'], title:'elimu hub', type:'UI/UX and web design concept', c:['#77786F','#C7F36B'], img:'images/elimu hub.jpg',
    desc: [
  'A UI/UX and web design concept for Elimu Hub focused on making high school revision notes, KCSE past papers, and quizzes easy to locate and download across Form 1–4.'
],
story: {
  problem: 'Finding organized high school revision materials and past exam papers can be slow and overwhelming when resources are scattered across uncategorized pages.',
  insight: 'Grouping content by academic level (Form 1–4) and subject clusters with clear filter tabs and direct PDF download cards helps students find study materials quickly.',
  process: 'Structured the multi-page user flow in Figma, organized subject categories into scannable cards and tables, and balanced a calm academic blue palette with high-contrast action buttons.',
  result: 'Delivered a cohesive, student-friendly UI/UX presentation featuring a structured home page, categorized subject directory, and filterable resource library.'
},
tools: 'Figma'
  },
  {id:'poster1', cats:['graphic'], title:'business card', type:'Graphic design and Visual identity', c:['#DEDBD1','#20211E'], img:'images/business card.jpg',
  desc:[
      'The business card sets a clean, corporate, and trustworthy mood, projecting professionalism and reliability for retail operations.',
      'For visual direction and color choice, deep navy and bright cyan blue convey confidence and dependability, while a sweeping curved divider splits the layout into high-contrast dark and light zones against a crisp white background.'
    ],
    tools:'Adobe Photoshop',
    process:'In the creative process, pairing a bold geometric monogram, clear sans-serif typography, and boxed contact icons creates an organized, scannable layout that balances brand identity with immediate readability.'
  },
  {id:'motion1', cats:['motion'], title:'motion bora', type:'Motion and Animation', c:['#20211E','#C7F36B'], vid:'Videos/motion bora.mp4', 
    desc:[
      'A 20-second promotional motion graphics piece for Boraeats that introduces healthy meal options with Ksh pricing, an in-screen ordering callout, doorstep delivery route motion, and the brand tagline "Nourishment for your soul".'
    ],
    story:{
      problem:'A static graphic can struggle to hold attention while communicating meal variety, local pricing, ordering action, and delivery convenience in one short clip.',
      insight:'Pacing the message in clear visual beats—hook question, food and price highlights, ordering prompt, map route, and brand close—keeps a short social video easy to follow.',
      process:'Animated kinetic typography and hand-drawn accents over a green background with subtle vegetable motifs, transitioned into meal showcases with Ksh pricing, a phone ordering frame, a map path with a destination pin, and finished with the Boraeats leaf-fork-spoon logo and tagline.',
      result:'Produced a complete 20-second animated brand and meal-ordering motion spot ready for portfolio showcase.'
    },
    tools:'Adobe After Effects, Adobe Premiere Pro'
  }
  /* Optional per-project fields: video:'videos/x.mp4' (motion), story:{problem:'',insight:'',process:'',result:''} (shown for branding, advertising, UI/UX and motion), img:'images/x.jpg', desc:['paragraph', ...], tools:'text', process:'text', more:[{img:'images/y.jpg', alt:'...'}] */
];
const PER_PAGE = 6;
const STORY_CATS = ['branding', 'advertising', 'uiux', 'motion'];
const STORY_KEYS = [['problem', 'Problem', 'Add the problem this project set out to solve.'], ['insight', 'Insight', 'Add the insight that shaped the direction.'], ['process', 'Process', 'Add how the idea developed, step by step.'], ['result', 'Result', 'Add the final outcome (only real results).']];
function video(p) {
  return `<video class="ph" controls playsinline preload="metadata" ${p.img ? `poster="${esc(p.img)}"` : ''} aria-label="${esc(p.title)} video"><source src="${esc(p.video)}" type="video/mp4">Your browser can't play this video.</video>`;
}
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const catOf = id => CATEGORIES.find(c => c.id === id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Image, video or clearly-labelled placeholder */
function visual(p, alt, label) {
  if (p.vid) return `<video class="ph" src="${esc(p.vid)}" controls playsinline preload="metadata"></video>`;
  if (p.img) return `<img class="ph" src="${esc(p.img)}" alt="${esc(alt || p.title)}" loading="lazy">`;
  return `<div class="ph" role="img" aria-label="Placeholder image for ${esc(p.title)}" style="--c1:${p.c[0]};--c2:${p.c[1]}"><b>${esc(label || p.title)}</b><small>Placeholder — add artwork</small></div>`;
}

/* ===== Views ===== */
const views = {home: $('#home'), gallery: $('#gallery'), project: $('#project')};
let cameFromGallery = false, galleryPage = 1;
function show(name) { Object.entries(views).forEach(([k, el]) => el.hidden = k !== name); }

function renderGallery(catId, page) {
  const cat = catOf(catId); if (!cat) return route('#top');
  const list = PROJECTS.filter(p => p.cats.includes(catId));
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  page = Math.min(Math.max(1, page), pages); galleryPage = page;
  const items = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  views.gallery.innerHTML = `
    <a class="back" href="#capabilities" data-home>← Back to Portfolio</a>
    <h2>${esc(cat.title)}<span class="hl">.</span></h2><p class="sub">${esc(cat.desc)}</p>
    <div class="grid">${items.map(p => `<a class="card" href="#/project/${p.id}/${catId}">${visual(p)}<h3>${esc(p.title)}</h3><p>${esc(p.type)}</p><span class="open">View project ↗</span></a>`).join('')}</div>
    <div class="status"><span>Showing ${items.length} sample${items.length === 1 ? '' : 's'} in ${esc(cat.label)} · Page ${page} of ${pages}</span>
    <span><button data-pg="${page - 1}" ${page <= 1 ? 'disabled' : ''}>← Prev</button><button data-pg="${page + 1}" ${page >= pages ? 'disabled' : ''}>Next →</button></span></div>`;
  views.gallery.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { renderGallery(catId, +b.dataset.pg); scrollTo(0, 0); });
  show('gallery'); scrollTo(0, 0);
}

function renderProject(id, catId) {
  const p = PROJECTS.find(x => x.id === id); if (!p) return route('#top');
  const cat = catOf(catId) || catOf(p.cats[0]);
  const desc = p.desc || [`${p.title} is a ${p.type.toLowerCase()} project.`, 'Full write-up coming soon: the purpose of the design, the visual direction, the design choices, and how the work communicates the brand or message.'];
  const st = p.story || {};
  const story = STORY_CATS.includes(cat.id) ? `<div class="story">${STORY_KEYS.map(([k, t, d], i) => `<div class="sb${st[k] ? '' : ' empty'}"><span>0${i + 1}</span><h4>${t}</h4><p>${esc(st[k] || d)}</p></div>`).join('')}</div>` : '';
  views.project.innerHTML = `<article class="proj">
    <a class="back" href="#/gallery/${cat.id}" id="pback">← Back to ${esc(cat.label)}</a>
    ${p.video ? video(p) : visual(p)}
    <span class="cat">${esc(cat.label)}</span>
    <p class="id">Jemimah Njee · Selected work</p>
    <h1>${esc(p.title)}</h1>
    <div class="body">${desc.map(t => `<p>${esc(t)}</p>`).join('')}</div>
    ${story}
    <h3>Tools &amp; Creative Process</h3>
    <div class="body"><p>${esc(p.tools || 'Tools used: to be added (for example Illustrator, Photoshop, InDesign or Figma).')}</p>${story ? '' : `<p>${esc(p.process || 'Creative process to be added: the approach, how the idea developed, and the key design decisions.')}</p>`}</div>
    ${p.more ? `<div class="more">${p.more.map(m => `<img class="ph" src="${esc(m.img)}" alt="${esc(m.alt || p.title)}" loading="lazy">`).join('')}</div>` : ''}
  </article>`;
  $('#pback').onclick = e => { if (cameFromGallery) { e.preventDefault(); history.back(); } };
  show('project'); scrollTo(0, 0);
}

function route(hash = location.hash) {
  const m = hash.split('/');
  if (m[0] === '#' && m[1] === 'gallery') { renderGallery(m[2], 1); }
  else if (m[0] === '#' && m[1] === 'project') { renderProject(m[2], m[3]); }
  else {
    show('home');
    const t = hash.length > 1 && $(hash);
    if (t) t.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'}); else if (!hash) scrollTo(0, 0);
  }
}
addEventListener('hashchange', () => {
  cameFromGallery = location.hash.startsWith('#/project') && cameFromGallery !== 'x' && prevHash.startsWith('#/gallery');
  prevHash = location.hash; route();
});
let prevHash = location.hash;

/* ===== Capabilities ===== */
$('#caps').innerHTML = CATEGORIES.map((c, i) => `<a class="cap" href="#/gallery/${c.id}"><span class="n">0${i + 1}</span><span class="t">${esc(c.title)}</span><span class="d">${esc(c.desc)}</span><span class="a" aria-hidden="true">↗</span></a>`).join('');

/* ===== Carousel ===== */
const track = $('#track'), feat = PROJECTS.filter(p => p.featured);
track.innerHTML = feat.map((p, i) => `<figure class="slide" id="s${i}">${visual(p)}<figcaption>${esc(p.title)}<span>${esc(p.type)}</span></figcaption></figure>`).join('');
const slides = [...track.children], pad2 = n => String(n).padStart(2, '0');
let idx = 0, playing = !reduce, timer, resumeAt = 0;
function go(i) { idx = (i + slides.length) % slides.length; track.scrollTo({left: slides[idx].offsetLeft - slides[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth'}); }
function sync() {
  let best = 0, d = 1e9;
  slides.forEach((s, i) => { const x = Math.abs(s.offsetLeft - slides[0].offsetLeft - track.scrollLeft); if (x < d) { d = x; best = i; } });
  idx = best; $('#count').textContent = `${pad2(idx + 1)} / ${pad2(slides.length)}`;
}
track.addEventListener('scroll', sync, {passive: true});
function tick() { if (playing && !document.hidden && Date.now() > resumeAt) go(idx + 1); }
function setPlay(on) { playing = on; const b = $('#toggle'); b.textContent = on ? '❚❚' : '▶'; b.setAttribute('aria-label', on ? 'Pause carousel' : 'Play carousel'); }
const slow = () => resumeAt = Date.now() + 9000;
$('#prev').onclick = () => { slow(); go(idx - 1); };
$('#next').onclick = () => { slow(); go(idx + 1); };
$('#toggle').onclick = () => setPlay(!playing);
track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { slow(); go(idx + 1); } if (e.key === 'ArrowLeft') { slow(); go(idx - 1); } });
['touchstart', 'wheel'].forEach(ev => track.addEventListener(ev, slow, {passive: true}));
let down = false, sx = 0, sl = 0, moved = false;
track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; slow(); });
addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; track.classList.add('drag'); } track.scrollLeft = sl - dx; });
addEventListener('pointerup', () => { if (!down) return; down = false; track.classList.remove('drag'); if (moved) go(idx); });
track.addEventListener('mouseenter', () => resumeAt = Date.now() + 2000);
timer = setInterval(tick, 4000); setPlay(playing); sync();

/* ===== Mobile menu ===== */
const burger = $('#burger'), menu = $('#menu');
const closeMenu = () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
burger.onclick = () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
menu.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* Nav links from gallery/project views: return to home, then scroll */
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-home]'); if (!a || !views.home.hidden) return;
  e.preventDefault(); history.pushState(null, '', a.getAttribute('href')); prevHash = location.hash; route();
});
$('#totop').addEventListener('click', e => { if (!views.home.hidden) return; e.preventDefault(); history.pushState(null, '', '#top'); route('#top'); });

/* ===== Scroll reveal ===== */
if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); } }), {threshold: .12});
  document.querySelectorAll('.sec .head, .about .two, .caps, .tools, .contact > *').forEach(el => { el.classList.add('rv'); io.observe(el); });
}
/* ===== WhatsApp: change WA_NUMBER (country code, no + or spaces) to update every link ===== */
const WA_NUMBER = '254790090891';
const waLink = txt => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(txt)}`;
const baseMsg = "Hi Jemimah! I found your portfolio and I'd like to chat about a project.";
$('#wa-go').href = waLink(baseMsg);
const wtype = $('#wtype'), wmain = $('#wa-main');
const setMain = () => wmain.href = waLink(wtype.value ? `Hi Jemimah! I found your portfolio and I'm interested in ${wtype.value}. Could we chat about it?` : baseMsg);
wtype.addEventListener('change', setMain); setMain();
const pop = $('#wapop'), fab = $('#wafab'); let popTouched = false;
const setPop = open => { pop.hidden = !open; fab.setAttribute('aria-expanded', open); if (open) $('.badge').hidden = true; };
fab.onclick = () => { popTouched = true; setPop(pop.hidden); };
$('#wax').onclick = () => { popTouched = true; setPop(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') setPop(false); });
setTimeout(() => { if (!popTouched && !reduce) setPop(true); }, 7000);

route();
