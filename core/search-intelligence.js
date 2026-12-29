/* Codely shared search intelligence.
   Pure and deterministic: the browser registry and server Knowledge Core use the
   same intent parsing, compatibility constraints, confidence rules and ranking. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CodelySearch = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var STOP = new Set(('a an and are as at be but by can compatible component components do for from get give have how i in is it me my need of on or please show some suitable that the this to use want what which with you your ' +
    'brand brands page pages section sections interface interfaces implementation implementations website websites').split(' '));
  var FRAMEWORK_ALIASES = {
    react: 'react', jsx: 'react', 'reactjs': 'react',
    typescript: 'tsx', tsx: 'tsx',
    next: 'next', nextjs: 'next',
    tailwind: 'tailwind', tailwindcss: 'tailwind',
    html: 'html', css: 'html', javascript: 'html',
    systeme: 'systeme', systemeio: 'systeme'
  };
  var SYNONYMS = {
    button: ['btn', 'cta', 'call-to-action'], btn: ['button'], cta: ['button'],
    navigation: ['nav', 'navbar', 'menu'], nav: ['navigation', 'navbar'], navbar: ['navigation', 'nav'],
    modal: ['dialog', 'popup'], dialog: ['modal', 'popup'], popup: ['modal', 'dialog'],
    hero: ['header', 'landing'], landing: ['hero'],
    testimonial: ['review', 'quote'], review: ['testimonial'],
    carousel: ['slider'], slider: ['carousel'],
    pricing: ['price', 'plan'], price: ['pricing'],
    faq: ['accordion', 'question'], accordion: ['faq'],
    animated: ['animation', 'motion'], animation: ['animated', 'motion'], motion: ['animated', 'animation'],
    dashboard: ['analytics', 'stats', 'admin', 'saas'], saas: ['dashboard', 'analytics'],
    typography: ['text', 'type'], kinetic: ['animated', 'motion'],
    cursor: ['pointer', 'mouse'], map: ['topography', 'location'], topography: ['map', 'terrain'], topology: ['topography', 'map'],
    image: ['photo', 'gallery'], photo: ['image', 'gallery'], gallery: ['image', 'photo'],
    minimal: ['clean', 'simple'], luxury: ['premium', 'editorial'],
    dark: ['night'], gradient: ['mesh', 'aurora'],
    table: ['grid', 'data'], sorting: ['sortable', 'sort'],
    consent: ['cookie', 'preferences'], cookie: ['consent'],
    login: ['signin', 'auth'], signup: ['register', 'auth'],
    ecommerce: ['shop', 'product', 'cart'], shop: ['ecommerce', 'product'],
    pindutan: ['button'], presyo: ['pricing', 'price'], tanong: ['faq', 'question'], larawan: ['image', 'gallery'], kulay: ['color'],
    gumagalaw: ['animated', 'animation'], galaw: ['motion', 'animation'], tindahan: ['shop', 'product']
  };
  var GROUP_TERMS = {
    heroes: ['hero', 'landing'], dashboards: ['dashboard', 'analytics', 'admin'], pricing: ['pricing', 'price', 'plan'],
    navigation: ['navigation', 'nav', 'navbar', 'menu'], testimonials: ['testimonial', 'review', 'quote'],
    modals: ['modal', 'dialog', 'popup', 'consent', 'cookie'], forms: ['form', 'input', 'field', 'signup', 'login'],
    hover: ['cursor', 'hover', 'pointer'], maps: ['map', 'topography', 'location'], ecommerce: ['ecommerce', 'shop', 'product', 'cart'],
    cards: ['card'], accordions: ['faq', 'accordion'], footers: ['footer'], loaders: ['loader', 'loading', 'spinner']
  };
  var GENERIC = new Set('compatible framework platform resource resources effect effects intended intendeds'.split(' '));
  var DATA_CACHE = typeof WeakMap === 'function' ? new WeakMap() : null;

  function normalize(value) {
    return String(value || '').toLowerCase()
      .replace(/next\s*\.\s*js/g, 'nextjs').replace(/systeme\s*\.\s*io/g, 'systemeio')
      .replace(/type\s*script/g, 'typescript').replace(/tailwind\s*css/g, 'tailwindcss')
      .replace(/sign[ -]?in/g, 'signin').replace(/sign[ -]?up/g, 'signup')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function stem(word) {
    if (word.length > 5 && /ies$/.test(word)) return word.slice(0, -3) + 'y';
    if (word.length > 4 && /s$/.test(word) && !/(ss|js)$/.test(word)) return word.slice(0, -1);
    return word;
  }
  function editDistance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var previous = [], beforePrevious = null;
    for (var j = 0; j <= b.length; j++) previous[j] = j;
    for (var i = 1; i <= a.length; i++) {
      var current = [i], best = i;
      for (j = 1; j <= b.length; j++) {
        current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (beforePrevious && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) current[j] = Math.min(current[j], beforePrevious[j - 2] + 1);
        if (current[j] < best) best = current[j];
      }
      if (best > max) return max + 1;
      beforePrevious = previous; previous = current;
    }
    return previous[b.length];
  }
  function unique(list) { return list.filter(function (item, index) { return list.indexOf(item) === index; }); }
  function analyze(query) {
    var normalized = normalize(query), raw = normalized ? normalized.split(' ') : [];
    var framework = '', platform = '', animation = false;
    raw.forEach(function (word) {
      if (FRAMEWORK_ALIASES[word]) framework = FRAMEWORK_ALIASES[word];
      if (word === 'systeme' || word === 'systemeio') platform = 'systeme';
      if (/^(animated|animation|motion|kinetic)$/.test(word)) animation = true;
    });
    var dependencyFree = /\b(no|without|zero) (external |package )?(dependency|dependencies)\b/.test(normalized);
    var frameworkPosition = raw.indexOf('framework');
    var namedFramework = frameworkPosition >= 0 ? raw[frameworkPosition + 1] : '';
    var unsupportedFramework = Boolean(namedFramework && !FRAMEWORK_ALIASES[namedFramework] && !/^(compatible|support|filter)$/.test(namedFramework));
    var terms = unique(raw.map(stem).filter(function (word) {
      if (dependencyFree && /^(no|without|zero|external|package|dependency|dependencies)$/.test(word)) return false;
      return word.length > 1 && !STOP.has(word) && !GENERIC.has(word) && !FRAMEWORK_ALIASES[word] && !/^(animated|animation|motion)$/.test(word);
    }));
    var groups = [];
    Object.keys(GROUP_TERMS).forEach(function (group) {
      if (terms.some(function (term) {
        return GROUP_TERMS[group].some(function (known) {
          if (known === term) return true;
          if (SYNONYMS[term]) return false;
          var limit = term.length >= 7 ? 2 : 1;
          return term.length >= 4 && known[0] === term[0] && editDistance(term, known, limit) <= limit;
        });
      })) groups.push(group);
    });
    return { raw: String(query || ''), normalized: normalized, terms: terms, framework: framework, platform: platform, animation: animation, groups: groups, dependencyFree: dependencyFree, unsupportedFramework: unsupportedFramework };
  }
  function recordData(record) {
    if (DATA_CACHE && DATA_CACHE.has(record)) return DATA_CACHE.get(record);
    var name = normalize(record.name), description = normalize(record.description), category = normalize(record.category), categoryName = normalize(record.categoryName), group = normalize(record.group), groupName = normalize(record.groupName);
    var tags = (record.tags || []).map(normalize).join(' ');
    var data = {
      name: name, nameTokens: name.split(' '), scores: new Map(),
      description: description, category: category, categoryName: categoryName,
      group: group, groupName: groupName, tags: tags,
      all: [name, description, category, categoryName, group, groupName, tags].join(' '),
      allTokens: unique([name, description, category, categoryName, group, groupName, tags].join(' ').split(' ').filter(Boolean).map(stem))
    };
    if (DATA_CACHE) DATA_CACHE.set(record, data);
    return data;
  }
  function termMatch(data, term) {
    if (data.scores.has(term)) return data.scores.get(term);
    var variants = [term].concat(SYNONYMS[term] || []).map(stem), best = 0;
    variants.forEach(function (variant, index) {
      var weight = index ? 0.65 : 1;
      if (data.nameTokens.indexOf(variant) !== -1) best = Math.max(best, 12 * weight);
      else if (data.name.indexOf(variant) !== -1) best = Math.max(best, 9 * weight);
      if (data.group.split(' ').indexOf(variant) !== -1 || data.category.split(' ').indexOf(variant) !== -1) best = Math.max(best, 9 * weight);
      if (data.groupName.indexOf(variant) !== -1 || data.categoryName.indexOf(variant) !== -1) best = Math.max(best, 7 * weight);
      if (data.tags.split(' ').indexOf(variant) !== -1) best = Math.max(best, 7 * weight);
      if (data.description.indexOf(variant) !== -1) best = Math.max(best, 3 * weight);
    });
    if (!best && term.length >= 4) {
      var limit = term.length >= 8 ? 2 : 1;
      for (var i = 0; i < data.allTokens.length; i++) {
        var candidate = data.allTokens[i];
        if (candidate[0] === term[0] && editDistance(term, candidate, limit) <= limit) { best = data.nameTokens.indexOf(candidate) !== -1 ? 7 : 3; break; }
      }
    }
    if (data.scores.size >= 24) data.scores.delete(data.scores.keys().next().value);
    data.scores.set(term, best);
    return best;
  }
  function compatible(record, intent, options) {
    if (intent.unsupportedFramework) return false;
    var framework = options.framework || intent.framework;
    if (framework && (record.frameworks || []).indexOf(framework) === -1) return false;
    if (options.group && record.group !== options.group) return false;
    if (options.category && record.category !== options.category) return false;
    if (options.tag && (record.tags || []).indexOf(options.tag) === -1) return false;
    if (options.difficulty && String(record.difficulty).toLowerCase() !== String(options.difficulty).toLowerCase()) return false;
    if ((options.animation || options.animated === true || intent.animation) && !record.isAnimation) return false;
    if (intent.dependencyFree && (record.dependencies || []).length) return false;
    if (options.section && !record.isSection) return false;
    return true;
  }
  function rank(records, query, options) {
    options = options || {};
    var intent = typeof query === 'string' ? analyze(query) : query;
    var results = [];
    records.forEach(function (record, index) {
      if (!compatible(record, intent, options)) return;
      var data = recordData(record), score = 0, matched = 0;
      intent.terms.forEach(function (term) { var value = termMatch(data, term); if (value) { matched++; score += value; } });
      if (intent.normalized && data.name === intent.normalized) score += 100;
      else if (intent.terms.length > 1 && data.name.indexOf(intent.terms.join(' ')) !== -1) score += 24;
      if (intent.groups.indexOf(record.group) !== -1) score += 18;
      if (intent.animation && record.isAnimation) score += 10;
      if (!intent.terms.length) score = 1 + (record.featured ? 1 : 0);

      var required = intent.terms.length <= 2 ? intent.terms.length : Math.ceil(intent.terms.length * 0.5);
      if (intent.groups.length) required = Math.min(required, Math.max(1, intent.terms.length - 1));
      if (matched < required || score <= 0) return;
      results.push({ record: record, score: Math.round(score * 100) / 100, matchedTerms: matched, intent: intent, order: record.order == null ? index : record.order });
    });
    results.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
    if (options.fullCatalog) return results;
    return results.slice(0, Math.min(options.limit || results.length, 100));
  }
  function suggest(records, query, options) {
    options = options || {};
    var intent = analyze(query), seen = {}, suggestions = [];
    intent.terms.forEach(function (term) {
      rank(records, { raw: term, normalized: term, terms: [term], framework: '', platform: '', animation: false, groups: [], dependencyFree: false, unsupportedFramework: false }, { limit: options.limit || 3 }).forEach(function (item) {
        if (item.score < 7 || seen[item.record.id]) return;
        seen[item.record.id] = true;
        item.reason = 'Matches “' + term + '”';
        suggestions.push(item);
      });
    });
    suggestions.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
    return suggestions.slice(0, options.limit || 3);
  }

  return { analyze: analyze, rank: rank, suggest: suggest, normalize: normalize, editDistance: editDistance };
});
