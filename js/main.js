/* theauraadvisor — site interactions (vanilla JS, no dependencies) */
(function () {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const img = (file, w) => `./img/${file}`;
  const icon = (id) => `<svg class="i" aria-hidden="true" focusable="false"><use href="#i-${id}" /></svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const deferNonCritical = (callback) => {
    requestAnimationFrame(() => {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(callback, { timeout: 1000 });
      } else {
        window.setTimeout(callback, 0);
      }
    });
  };
  let revealObserver = null;
  const observeReveals = (root) => {
    const elements = $$('.reveal', root);
    if (revealObserver) elements.forEach((el) => revealObserver.observe(el));
    else elements.forEach((el) => el.classList.add('in'));
  };
  let updatePostVisibility = () => {};
  let updateReviewVisibility = () => {};

  /* ------------------------------------------------------------------
     Content — journal articles and client reviews
     ------------------------------------------------------------------ */
  const POSTS = [
    {
      id: 'unspoken-expectations',
      title: 'The unspoken expectations every engaged couple should name',
      category: 'Before marriage',
      date: 'October 18, 2026',
      read: '7 min read',
      image: 'partner-journey.svg',
      excerpt: 'Most disagreements in early marriage are not about what happened, but about what each partner quietly assumed would happen.',
      body: [
        'Engagement invites us to imagine a shared future. Yet each partner tends to imagine it through the lens of their own upbringing: who cooks, how holidays are spent, how money is saved and how they balance time together and apart.',
        ['Begin with the ordinary', 'The biggest surprises in marriage are rarely dramatic. They hide inside weekday routines. Spend an evening describing an ordinary Tuesday five years from now, in detail, and notice where your pictures differ.'],
        ['Talk about money as a value, not a number', 'Ask each other what money meant in your childhood homes. Security? Freedom? Worry? Understanding the feeling behind spending habits makes budgeting a shared project rather than a battleground.'],
        ['Agree on how you will disagree', 'Every couple will argue. The couples who thrive decide in advance how they will handle disagreements: by taking breaks when overwhelmed, avoiding contempt and always returning to repair. Write your agreements down. They become a quiet anchor later.'],
        'Naming expectations is not unromantic. It is one of the most loving things you can do: it says, “I want to understand the life you are hoping for, so we can build it together.”'
      ]
    },
    {
      id: 'questions-before-commitment',
      title: 'Questions to explore before you make a commitment',
      category: 'Before marriage',
      date: 'November 8, 2026',
      read: '7 min read',
      image: 'partner-journey.svg',
      excerpt: 'Move beyond first impressions and talk about the everyday choices, values and hopes that shape a shared life.',
      body: [
        'Getting to know a potential life partner is not an interview with a perfect answer key. It is a chance to learn how each of you thinks, what matters, and how you respond when your views differ.',
        ['Picture an ordinary week', 'Talk about work, rest, household responsibilities and time together. Small routines often reveal more about compatibility than grand plans do.'],
        ['Compare hopes, not just checklists', 'Discuss finances, children, where you may live and the priorities you want to share. You do not have to be identical, but you should be able to speak honestly and make room for each other.'],
        ['Notice how a hard conversation feels', 'Can you ask a follow-up question, admit uncertainty and disagree without pressure? Feeling safe enough to be honest is an important part of deciding whether to move forward.'],
        'There is no need to rush towards certainty. Give yourselves enough time and space to make a decision that feels informed and freely chosen.'
      ]
    },
    {
      id: 'misunderstanding-and-distance',
      title: 'When misunderstandings turn into distance',
      category: 'Misunderstanding',
      date: 'October 26, 2026',
      read: '7 min read',
      image: 'healing-heart.svg',
      excerpt: 'Repeated miscommunication can leave partners feeling alone. Slow the cycle, seek clarity and decide what support or next step is right for you.',
      body: [
        'A misunderstanding can begin with a missed detail and grow into a painful story about what the other person meant. When this happens repeatedly, both people may start protecting themselves instead of asking what is really going on.',
        ['Separate what happened from what you inferred', 'Try describing one specific moment, how it affected you and what you need to understand. Leave room for your partner to explain their perspective without dismissing your own experience.'],
        ['Pause the cycle before it escalates', 'If either of you feels overwhelmed, agree on a time to return to the conversation. A pause is useful when it creates space to listen; disappearing or using silence to punish tends to deepen uncertainty.'],
        ['Make space for an honest decision', 'Some couples want to work toward repair; others need help understanding whether continuing together is right for them. A neutral professional can support that conversation without deciding for you. If separation or divorce is the path, compassionate support can help you navigate grief, communication and boundaries at your own pace.'],
        'If you feel unsafe, threatened or controlled, prioritise your safety and seek support from someone you trust or a local professional service.'
      ]
    },
    {
      id: 'listening-to-understand',
      title: 'Listening to understand, not to reply',
      category: 'Communication',
      date: 'October 2, 2026',
      read: '6 min read',
      image: 'active-listening.svg',
      excerpt: 'A simple shift in how we listen can soften even long-standing tension. Here is a practice couples can begin tonight.',
      body: [
        'When we feel criticised, we listen for the flaw in our partner’s argument. It is a natural defence, but it keeps both people feeling unheard.',
        ['The reflective pause', 'Before responding, summarise what you heard in your own words and ask, “Did I get that right?” This small step slows the conversation and signals respect.'],
        ['Listen for the need beneath the complaint', 'A complaint about chores is often a request for partnership. A complaint about phones is often a longing for attention. Respond to the need, and the complaint usually loses its sharpness.'],
        ['Ten minutes, daily', 'Set aside ten minutes each evening where one partner speaks and the other only listens and reflects. Then switch. Couples who keep this ritual for a month often describe it as the most valuable habit they have formed.']
      ]
    },
    {
      id: 'healthy-boundaries',
      title: 'Healthy space: why closeness needs room to breathe',
      category: 'Wellbeing',
      date: 'September 21, 2026',
      read: '5 min read',
      image: 'healthy-boundaries.svg',
      excerpt: 'Togetherness and individuality are not opposites. The healthiest relationships make generous room for both.',
      body: [
        'Many couples worry that wanting time alone signals a problem. In reality, partners who maintain their own interests and friendships tend to bring more energy and curiosity back into the relationship.',
        ['Separate is not distant', 'Reading quietly in the same room, pursuing different hobbies on a Saturday, or seeing friends independently can all strengthen a bond, when they are agreed upon rather than assumed.'],
        ['Ask, rather than withdraw', 'The difference between healthy space and emotional distance is communication. “I need an hour to recharge, then I would love to hear about your day” is an invitation, not a rejection.']
      ]
    },
    {
      id: 'small-rituals',
      title: 'Small rituals that keep a long marriage warm',
      category: 'After marriage',
      date: 'September 4, 2026',
      read: '6 min read',
      image: 'shared-rituals.svg',
      excerpt: 'Grand gestures fade. It is the small, repeated moments of connection that carry couples through decades.',
      body: [
        'Research on long-term partnerships consistently points to the same finding: lasting closeness is built from many small moments of turning towards each other.',
        ['Rituals of connection', 'A shared morning coffee without phones. Cooking together on Sundays. A six-second kiss on returning home. These moments seem minor, but they quietly reaffirm, every day, that you choose each other.'],
        ['The weekly check-in', 'Once a week, ask three questions: What went well for us this week? What felt hard? What would make next week a little better? Keep it brief, kind and consistent.'],
        'Rituals do not need to be elaborate. They only need to be yours, and to be kept.'
      ]
    },
    {
      id: 'after-the-wedding',
      title: 'After the wedding: navigating the first year with grace',
      category: 'After marriage',
      date: 'August 16, 2026',
      read: '8 min read',
      image: 'marriage-guidance.svg',
      excerpt: 'The first year of marriage is often described as the happiest and, at times, the most challenging. Both can be true.',
      body: [
        'After months of planning, the wedding ends and real life begins. Many newlyweds are surprised by a sense of anticlimax, or by friction they did not expect.',
        ['Expect adjustment, not perfection', 'Merging two households, two calendars and two families is a significant transition. Treat friction as information, not failure.'],
        ['Protect time for the two of you', 'New obligations multiply quickly. Schedule unhurried time together as seriously as any other commitment.'],
        ['Seek support early', 'A few sessions in the first year can set patterns that last a lifetime. Advisory is not only for crisis; it is a wise investment in a relationship that is going well.']
      ]
    },
    {
      id: 'repair-after-conflict',
      title: 'The art of repair after a difficult argument',
      category: 'Communication',
      date: 'December 10, 2026',
      read: '7 min read',
      image: 'healing-heart.svg',
      excerpt: 'It is not the absence of conflict that predicts a strong relationship, but how well partners come back together afterwards.',
      body: [
        'Every couple says things they regret. What matters most is the repair: the moment one partner reaches back across the distance.',
        ['Calm the body first', 'When heart rates are high, productive conversation is almost impossible. Take a pause of at least twenty minutes to do something soothing before returning to the conversation.'],
        ['Own your part', 'Repair begins with a sincere acknowledgement of your own contribution, however small. It invites your partner to do the same.'],
        ['Return to the issue, gently', 'Once reconnected, revisit the original topic with curiosity. Most arguments carry an important message that deserves to be heard once emotions settle.']
      ]
    }
  ];

  const REVIEWS = [
    { name: 'Priya & Arjun S.', service: 'Pre-marriage advisory', text: 'We thought we knew everything about each other. The sessions gave us language for things we had never said aloud. We married feeling truly prepared.' },
    { name: 'Kavya & Rohit M.', service: 'Marriage enrichment', text: 'Eleven years in, we had become polite roommates. Our advisor helped us find our way back to warmth. Home finally feels like ours again.' },
    { name: 'Sneha & Rohan K.', service: 'Pre-marriage advisory', text: 'The advisors were professional, calm and deeply kind. The compatibility assessment opened up conversations about money and future plans that we are so grateful to have had early on.' },
    { name: 'Anonymous client', service: 'After breakup/divorce', text: 'After my breakup, I was completely heartbroken. The Aura Advisor helped me overcome it.' },
    { name: 'Anjali R.', service: 'Marriage enrichment', text: 'I came alone at first, unsure my husband would join. By the third session he was asking when the next one was. The work was thoughtful and beautifully held.' },
    { name: 'Anonymous client', service: 'After breakup/divorce', text: 'My marriage ended after two years. I had lost all hope, but the counsellor’s guidance gave me hope to live life for myself.' },
    { name: 'Vikram & Priya', service: 'Pre-marriage advisory', rating: 5, text: 'It was the best decision we made during our engagement. Instead of just planning a wedding, we actually prepared for a marriage. The conflict-resolution tools we learned are already paying off.' },
    { name: 'Neha & Karan L.', service: 'Marriage enrichment', text: 'The small rituals we learned have changed the feel of our everyday life. We laugh more. We talk more. It feels easy again.' },
    { name: 'Aarav & Meera', service: 'Pre-marriage advisory', rating: 5, text: 'We were nervous about taking the leap into marriage, especially when it came to finances and our future plans. These sessions gave us a safe space to align our goals before the wedding.' },
    { name: 'Kabir & Sneha', service: 'Pre-marriage advisory', rating: 4, text: 'We came from very different cultural backgrounds and kept clashing over wedding planning and future living arrangements. Having an objective mediator helped us find practical compromises.' },
    { name: 'Siddharth & Neha', service: 'Marriage enrichment', rating: 5, text: 'After seven years of marriage and two kids, we felt more like roommates than partners. These sessions helped us rebuild emotional intimacy and prioritise each other again.' },
    { name: 'Rohan & Ananya', service: 'Pre-marriage advisory', rating: 5, text: "Even though we had been dating for four years, pre-marital counselling uncovered communication habits we didn't realise were holding us back. We feel much more confident heading into our marriage." },
    { name: 'Aditya & Kavita', service: 'Marriage enrichment', rating: 5, text: "Nothing was necessarily 'broken' in our marriage; we just wanted to strengthen our bond. The guided exercises brought back the warmth and deep conversations we had when we first met." },
    { name: 'Shreya', service: 'After breakup/divorce', rating: 5, text: 'Going through a divorce left me feeling completely lost and questioning my self-worth. The support I received helped me process the grief and rebuild my confidence step by step.' },
    { name: 'Nikhil & Pooja', service: 'Marriage enrichment', rating: 5, text: 'We learned how to navigate disagreements with empathy rather than keeping score. Our communication is healthier now than it has ever been in ten years together.' },
    { name: 'Rajiv & Soniya', service: 'Marriage enrichment', text: 'As a love-marriage couple, we were excited to begin married life but unsure how to bring our different expectations together. The sessions helped us listen, communicate openly and feel like a team.' },
    { name: 'Sanjay & Karishma', service: 'Marriage enrichment', text: 'We chose each other, but had not talked through many everyday expectations before the wedding. Our sessions helped us understand one another better and build a more thoughtful, joyful married life.' },
    { name: 'Rahul', service: 'After breakup/divorce', rating: 5, text: 'Ending a long-term relationship was the hardest thing I have ever done. These sessions gave me clarity on my past patterns and helped me heal without carrying bitterness forward.' },
    { name: 'Anup & Jyoti', service: 'Marriage enrichment', text: 'Before our love marriage, we often wondered how things would work out and how we would manage our families. After some wonderful sessions with the advisors, we found ways to navigate family expectations and are now enjoying a beautiful married life.' },
    { name: 'Karan & Divya', service: 'Marriage enrichment', rating: 4, text: 'Work stress had quietly created a lot of distance between us. Learning how to check in emotionally without getting defensive completely changed the atmosphere at home.' },
    { name: 'Dev & Anjali', service: 'After breakup/divorce', rating: 5, text: "Co-parenting after our separation felt impossible at first, but learning to separate past resentment from our children's needs made all the difference for both of us." }
  ];

  /* ------------------------------------------------------------------
     Renderers
     ------------------------------------------------------------------ */
  const stars = (n = 5) => Array.from({ length: n }, () => '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-star" /></svg>').join('');
  const initials = (name) => name.replace(/&/g, '').split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  const reviewCard = (r) => `
    <article class="neu review" data-service="${esc(r.service)}">
      <svg class="quote-mark" aria-hidden="true"><use href="#i-quote" /></svg>
      <div class="stars" role="img" aria-label="${r.rating || 5} out of 5 stars">${stars(r.rating || 5)}</div>
      <blockquote>${esc(r.text)}</blockquote>
      <div class="reviewer"><span class="avatar" aria-hidden="true">${initials(r.name)}</span><div><strong>${esc(r.name)}</strong><span>${esc(r.service)}</span></div></div>
    </article>`;

  const postCard = (p) => `
    <article class="neu card post reveal" data-category="${esc(p.category)}" data-text="${esc((p.title + ' ' + p.excerpt).toLowerCase())}">
      <div class="post-media"><img src="${img(p.image, 640)}" alt="" loading="lazy" decoding="async" width="640" height="400" /></div>
      <div class="post-body">
        <div class="post-meta"><b>${esc(p.category)}</b><span>${esc(p.read)}</span></div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.excerpt)}</p>
        <button class="card-link" data-read="${p.id}" aria-label="Read article: ${esc(p.title)}">Read article ${icon('arrow')}</button>
      </div>
    </article>`;

  $$('[data-reviews]').forEach((el) => {
    el.setAttribute('aria-busy', 'true');
    deferNonCritical(() => {
      const list = el.dataset.reviews === 'home' ? REVIEWS.slice(0, 6) : REVIEWS;
      el.innerHTML = list.map(reviewCard).join('');
      el.setAttribute('aria-busy', 'false');
      if (el.dataset.reviews === 'all') $$('.review', el).forEach((c) => c.classList.add('reveal'));
      observeReveals(el);
      updateReviewVisibility();
    });
  });
  $$('[data-stars]').forEach((el) => { el.innerHTML = stars(+el.dataset.stars); });

  $$('[data-posts]').forEach((el) => {
    el.setAttribute('aria-busy', 'true');
    deferNonCritical(() => {
      const list = el.dataset.posts === 'home' ? POSTS.slice(0, 3) : POSTS.slice(1);
      el.innerHTML = list.map(postCard).join('');
      el.setAttribute('aria-busy', 'false');
      observeReveals(el);
      updatePostVisibility();
    });
  });

  const feature = $('[data-feature]');
  if (feature) {
    const p = POSTS[0];
    feature.innerHTML = `
      <article class="neu post post--feature">
        <div class="post-media"><img src="${img(p.image, 900)}" alt="" loading="lazy" decoding="async" width="900" height="600" /></div>
        <div class="post-body">
          <div class="post-meta"><b>Featured &middot; ${esc(p.category)}</b><span>${esc(p.date)}</span><span>${esc(p.read)}</span></div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.excerpt)}</p>
          <button class="btn btn-primary" data-read="${p.id}" aria-label="Read essay: ${esc(p.title)}" style="align-self:flex-start;margin-top:10px">Read the essay ${icon('arrow')}</button>
        </div>
      </article>`;
  }

  /* Article reader */
  const reader = $('#reader');
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-read]');
    if (!btn || !reader) return;
    const p = POSTS.find((x) => x.id === btn.dataset.read);
    if (!p) return;
    const body = p.body.map((b) => (Array.isArray(b) ? `<h4>${esc(b[0])}</h4><p>${esc(b[1])}</p>` : `<p>${esc(b)}</p>`)).join('');
    reader.innerHTML = `
      <button class="reader-close" aria-label="Close article">${icon('close')}</button>
      <div class="reader-inner">
        <div class="post-meta"><b>${esc(p.category)}</b><span>${esc(p.date)}</span><span>${esc(p.read)}</span></div>
        <h2 id="reader-title">${esc(p.title)}</h2>
        <img src="${img(p.image, 1200)}" alt="" loading="lazy" decoding="async" />
        ${body}
        <div class="neu-in" style="padding:26px 28px;margin-top:34px;border-radius:20px">
          <p style="margin:0 0 14px;color:var(--ink)"><strong>Would you like guidance on this?</strong></p>
          <a href="./contact.html" class="btn btn-primary">Speak with an advisor ${icon('arrow')}</a>
        </div>
      </div>`;
    reader.showModal();
    reader.scrollTop = 0;
  });
  if (reader) {
    reader.addEventListener('click', (e) => {
      if (e.target === reader || e.target.closest('.reader-close')) reader.close();
    });
  }

  /* Journal filters + search */
  const postGrid = $('[data-posts="all"]');
  if (postGrid) {
    let active = 'all';
    const search = $('[data-search]');
    const apply = () => {
      const q = (search.value || '').trim().toLowerCase();
      let shown = 0;
      $$('.post', postGrid).forEach((c) => {
        const ok = (active === 'all' || c.dataset.category === active) && (!q || c.dataset.text.includes(q));
        c.classList.toggle('is-hidden', !ok);
        if (ok) shown++;
      });
      $('[data-empty]').classList.toggle('is-hidden', shown > 0);
    };
    updatePostVisibility = apply;
    $$('[data-filters] .chip').forEach((chip) => chip.addEventListener('click', () => {
      $$('[data-filters] .chip').forEach((c) => {
        c.classList.toggle('on', c === chip);
        c.setAttribute('aria-pressed', c === chip);
      });
      active = chip.dataset.filter;
      apply();
    }));
    search.addEventListener('input', apply);
  }

  /* Review filters */
  const reviewGrid = $('[data-reviews="all"]');
  if (reviewGrid) {
    let activeReviewFilter = 'all';
    updateReviewVisibility = () => {
      $$('.review', reviewGrid).forEach((review) => {
        review.classList.toggle('is-hidden', activeReviewFilter !== 'all' && review.dataset.service !== activeReviewFilter);
      });
    };
    $$('[data-review-filters] .chip').forEach((chip) => chip.addEventListener('click', () => {
      $$('[data-review-filters] .chip').forEach((c) => {
        c.classList.toggle('on', c === chip);
        c.setAttribute('aria-pressed', c === chip);
      });
      activeReviewFilter = chip.dataset.filter;
      updateReviewVisibility();
    }));
  }

  /* Carousel */
  $$('[data-carousel]').forEach((car) => {
    const track = $('.carousel-track', car);
    let index = 0;
    const perView = () => (innerWidth <= 640 ? 1 : innerWidth <= 1080 ? 2 : 3);
    const go = (d) => {
      if (!track.children.length) return;
      const max = Math.max(0, track.children.length - perView());
      index = (index + d + max + 1) % (max + 1);
      const item = track.children[0];
      const step = item.getBoundingClientRect().width + 30;
      track.style.transform = `translateX(${-index * step}px)`;
    };
    $('[data-next]', car).addEventListener('click', () => go(1));
    $('[data-prev]', car).addEventListener('click', () => go(-1));
    addEventListener('resize', () => go(0));
    let timer = setInterval(() => go(1), 7000);
    car.addEventListener('mouseenter', () => clearInterval(timer));
    car.addEventListener('mouseleave', () => { timer = setInterval(() => go(1), 7000); });
  });

  /* ------------------------------------------------------------------
     Charts (hand-built SVG)
     ------------------------------------------------------------------ */
  const NS = 'http://www.w3.org/2000/svg';
  const tipFor = (wrap) => {
    let t = $('.chart-tip', wrap);
    if (!t) { t = document.createElement('div'); t.className = 'chart-tip'; wrap.appendChild(t); }
    return t;
  };
  const showTip = (wrap, svg, x, y, html) => {
    const t = tipFor(wrap);
    const r = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    t.style.left = (x / vb.width) * r.width + 'px';
    t.style.top = (y / vb.height) * r.height + 'px';
    t.innerHTML = html;
    t.classList.add('show');
  };
  const hideTip = (wrap) => tipFor(wrap).classList.remove('show');

  const LINE = {
    pre: { label: 'Pre-marriage', data: [62, 65, 68, 71, 73, 76, 78, 80, 82, 84, 85, 87] },
    post: { label: 'Married', data: [48, 51, 55, 58, 61, 65, 68, 71, 74, 76, 79, 81] }
  };

  function drawLine(wrap, key) {
    const W = 600, H = 300, P = { t: 20, r: 16, b: 34, l: 36 };
    const data = LINE[key].data;
    const description = data.map((score, i) => `Week ${i + 1}: ${score}`).join('; ');
    const x = (i) => P.l + (i * (W - P.l - P.r)) / (data.length - 1);
    const y = (v) => P.t + (1 - (v - 40) / 60) * (H - P.t - P.b);
    let grid = '', axis = '';
    [40, 55, 70, 85, 100].forEach((v) => {
      grid += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}" />`;
      axis += `<text x="${P.l - 10}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    });
    data.forEach((_, i) => { if (i % 2 === 0 || i === data.length - 1) axis += `<text x="${x(i)}" y="${H - 10}" text-anchor="middle">W${i + 1}</text>`; });
    const pts = data.map((v, i) => [x(i), y(v)]);
    const path = pts.map((p, i) => {
      if (!i) return `M${p[0]},${p[1]}`;
      const prev = pts[i - 1];
      const cx = (prev[0] + p[0]) / 2;
      return `C${cx},${prev[1]} ${cx},${p[1]} ${p[0]},${p[1]}`;
    }).join(' ');
    const area = `${path} L${x(data.length - 1)},${H - P.b} L${x(0)},${H - P.b} Z`;
    wrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${LINE[key].label} relationship satisfaction scores over 12 weeks. ${description}.">
        <defs>
          <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b2a8c" stop-opacity=".22" /><stop offset="1" stop-color="#d4457f" stop-opacity="0" /></linearGradient>
          <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#251a63" /><stop offset=".55" stop-color="#4b2a8c" /><stop offset="1" stop-color="#d4457f" /></linearGradient>
        </defs>
        <g class="chart-grid">${grid}</g>
        <g class="chart-axis">${axis}</g>
        <path d="${area}" fill="url(#lineFill)" />
        <path class="line-path" d="${path}" fill="none" stroke="url(#lineStroke)" stroke-width="3.5" stroke-linecap="round" />
        <g class="dots">${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i === pts.length - 1 ? 6 : 4}" fill="#eceef3" stroke="${i === pts.length - 1 ? '#d4457f' : '#4b2a8c'}" stroke-width="2.5" data-i="${i}" />`).join('')}</g>
        <rect class="hit" x="${P.l}" y="0" width="${W - P.l - P.r}" height="${H}" fill="transparent" />
      </svg>`;
    const svg = $('svg', wrap);
    const line = $('.line-path', svg);
    const len = line.getTotalLength();
    line.style.strokeDasharray = len;
    line.style.strokeDashoffset = len;
    line.getBoundingClientRect();
    line.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1)';
    requestAnimationFrame(() => { line.style.strokeDashoffset = 0; });
    $('.hit', svg).addEventListener('mousemove', (e) => {
      const r = svg.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * W;
      const i = Math.max(0, Math.min(data.length - 1, Math.round(((px - P.l) / (W - P.l - P.r)) * (data.length - 1))));
      showTip(wrap, svg, pts[i][0], pts[i][1] - 6, `Week ${i + 1} &middot; <b>${data[i]}</b>`);
    });
    $('.hit', svg).addEventListener('mouseleave', () => hideTip(wrap));
  }

  const BARS = [
    ['Communication', 4.6, 8.4],
    ['Trust', 5.2, 8.1],
    ['Intimacy', 4.1, 7.6],
    ['Conflict ease', 3.8, 7.9],
    ['Shared goals', 5.5, 8.7]
  ];
  function drawBars(wrap) {
    const W = 420, H = 300, P = { t: 14, r: 10, b: 40, l: 28 };
    const description = BARS.map(([label, intake, after]) => `${label}: ${intake} at intake, ${after} after 12 weeks`).join('; ');
    const gw = (W - P.l - P.r) / BARS.length;
    const bw = Math.min(20, gw / 3.2);
    const y = (v) => P.t + (1 - v / 10) * (H - P.t - P.b);
    let grid = '', axis = '', bars = '';
    [0, 5, 10].forEach((v) => {
      grid += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}" />`;
      axis += `<text x="${P.l - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    });
    BARS.forEach(([label, a, b], i) => {
      const cx = P.l + gw * i + gw / 2;
      axis += `<text x="${cx}" y="${H - 14}" text-anchor="middle">${label}</text>`;
      bars += `<rect class="bar" x="${cx - bw - 2}" y="${y(a)}" width="${bw}" height="${y(0) - y(a)}" rx="5" fill="#c4c7d0" data-tip="${label} at intake &middot; <b>${a}</b>" />`;
      bars += `<rect class="bar" x="${cx + 2}" y="${y(b)}" width="${bw}" height="${y(0) - y(b)}" rx="5" fill="url(#barGrad)" data-tip="${label} after 12 weeks &middot; <b>${b}</b>" />`;
    });
    wrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Average scores out of 10, ${description}.">
        <defs><linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4457f" /><stop offset=".6" stop-color="#4b2a8c" /><stop offset="1" stop-color="#251a63" /></linearGradient></defs>
        <g class="chart-grid">${grid}</g>
        <g class="chart-axis">${axis}</g>
        <g>${bars}</g>
      </svg>`;
    const svg = $('svg', wrap);
    $$('.bar', svg).forEach((bar, i) => {
      bar.style.transformOrigin = `0 ${y(0)}px`;
      bar.style.transform = 'scaleY(0)';
      bar.style.transition = `transform 1.1s cubic-bezier(.2,.7,.2,1) ${i * 60}ms`;
      requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transform = 'scaleY(1)'; }));
      bar.addEventListener('mouseenter', () => {
        showTip(wrap, svg, +bar.getAttribute('x') + +bar.getAttribute('width') / 2, +bar.getAttribute('y') - 4, bar.dataset.tip);
      });
      bar.addEventListener('mouseleave', () => hideTip(wrap));
    });
  }

  function drawRing(el) {
    const v = +el.dataset.ring;
    const r = 48, c = 2 * Math.PI * r;
    $('svg', el).innerHTML = `
      <circle cx="60" cy="60" r="${r}" fill="none" stroke="#c4c7d0" stroke-opacity=".45" stroke-width="10" />
      <circle class="arc" cx="60" cy="60" r="${r}" fill="none" stroke="url(#auraGrad)" stroke-width="10" stroke-linecap="round"
        stroke-dasharray="${c}" stroke-dashoffset="${c}" transform="rotate(-90 60 60)" style="transition:stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1)" />
      <circle cx="60" cy="60" r="34" fill="#e6e8ee" style="filter:drop-shadow(3px 3px 4px #c4c7d0) drop-shadow(-3px -3px 4px #fff)" />`;
    requestAnimationFrame(() => requestAnimationFrame(() => { $('.arc', el).style.strokeDashoffset = c * (1 - v / 100); }));
  }

  function countUp(el) {
    const end = +el.dataset.count, suffix = el.dataset.suffix || '';
    const t0 = performance.now(), dur = 1600;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(end * e).toLocaleString() + suffix;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* Run visuals when they scroll into view */
  const onView = (el, fn) => {
    if (!('IntersectionObserver' in window)) return fn(el);
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { fn(el); io.unobserve(el); }
    }), { threshold: 0.25 });
    io.observe(el);
  };

  const lineWrap = $('#lineChart');
  if (lineWrap) {
    let current = 'pre';
    onView(lineWrap, () => drawLine(lineWrap, current));
    $$('[data-series]').forEach((b) => b.addEventListener('click', () => {
      $$('[data-series]').forEach((x) => {
        x.classList.toggle('on', x === b);
        x.setAttribute('aria-pressed', x === b);
      });
      current = b.dataset.series;
      drawLine(lineWrap, current);
    }));
  }
  const barWrap = $('#barChart');
  if (barWrap) onView(barWrap, drawBars);
  $$('[data-ring]').forEach((el) => onView(el, drawRing));
  $$('[data-count]').forEach((el) => onView(el, countUp));
  $$('[data-meter]').forEach((el) => onView(el, () => { $('.meter-fill', el).style.width = el.dataset.meter + '%'; }));

  /* Reveal on scroll */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); revealObserver.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* Header + mobile nav */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const toggle = $('.nav-toggle');
  toggle.addEventListener('click', () => {
    const open = header.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.innerHTML = icon(open ? 'close' : 'menu');
  });

  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  $$('.newsletter').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = $('input', form);
      const button = $('button', form);
      button.disabled = true;
      try {
        const res = await fetch(form.action, {
          method: form.method,
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: new URLSearchParams(new FormData(form)).toString()
        });
        if (!res.ok) throw new Error(res.status);
        input.value = '';
        button.textContent = 'Subscribed';
      } catch (err) {
        button.textContent = 'Try again';
        console.error('Newsletter submission failed', err);
      } finally {
        button.disabled = false;
      }
    });
  });

  /* Contact form — submits to Formspree via AJAX, falls back to normal POST */
  const form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = $('.form-status', form);
      const btn = $('button[type="submit"]', form);
      btn.disabled = true;
      status.className = 'form-status';
      status.textContent = 'Sending your note…';
      try {
        const res = await fetch(form.action, {
          method: form.method,
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: new URLSearchParams(new FormData(form)).toString()
        });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        status.classList.add('ok');
        status.textContent = 'Thank you. Your note has been received, and an advisor will reply within one working day.';
      } catch (err) {
        status.classList.add('err');
        status.textContent = 'Something went wrong sending your note. Please try again, or email us directly.';
      } finally {
        btn.disabled = false;
      }
    });
  }
})();
