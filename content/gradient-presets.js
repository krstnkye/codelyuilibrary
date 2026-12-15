/* Codely Studio — curated gradient presets (data only).
   Format per collection: [collection, defaults, items]. Each item: [name, colours, overrides].
   colours: space-separated CSS colours. overrides: space-separated key=value
   (t=type, a=angle, cx/cy=centre %, shape, size, noise, rep=repeat size, interp, anim=kind:dur,
    mesh=x,y,colour,r;..., base=mesh base colour, blur=mesh blur, pos=stop positions).
   Every preset is a distinct composition; CodelyGradient.presetToConfig() turns it into a config.
   Add presets here; ids come from names, so names must stay unique. */
(function (root) {
  'use strict';
  var COLS = [
    ['Codely Signature', 't=linear a=135', [
      ['Lime Protocol', '#B9F36B #A78BFA'], ['Violet Horizon', '#151719 #3B2A6B #A78BFA', 'a=180'], ['Midnight Compiler', '#151719 #1E2A1A #B9F36B', 't=radial cx=50 cy=100 shape=ellipse'],
      ['Aurora Syntax', '#B9F36B #5EEAD4 #A78BFA', 'a=100 interp=oklch'], ['Lavender Runtime', '#F5F5F0 #DCD3FF #A78BFA', 'a=160'], ['Terminal Glow', '#0B0F0A #B9F36B', 't=radial cx=50 cy=120 size=farthest-side'],
      ['Cosmic Cache', '#151719 #A78BFA #B9F36B #151719', 't=conic a=200'], ['Codely Mesh', '#B9F36B #A78BFA', 't=mesh base=#151719 mesh=18,20,#B9F36B,55;82,25,#A78BFA,60;60,85,#5EEAD4,50 blur=10'],
      ['Neon Algorithm', '#B9F36B #22D3EE #A78BFA #F472B6', 'a=90 interp=oklch']]],
    ['Sunset', 't=linear a=180', [
      ['Sunset Stack', '#2E1A47 #C2417A #F6A04D #FFE3A3'], ['Golden Hour', '#FFB347 #FF6F61 #6B3E75', 'a=200'], ['Dusk Boulevard', '#1F1C2C #928DAB #F1A7A1'],
      ['Tangerine Sky', '#FF9A3C #FF5E62', 'a=120'], ['Coral Reef Evening', '#FF7E5F #FEB47B', 'a=60'], ['Last Light', '#0F2027 #FF4E50 #F9D423', 't=radial cx=50 cy=110'],
      ['Desert Mirage', '#EDC9AF #E07A5F #3D405B'], ['Ember Fade', '#3A0CA3 #F72585 #FF9E00', 'a=160'], ['Rosé Sunset', '#FFC3A0 #FFAFBD', 'a=45']]],
    ['Ocean', 't=linear a=180', [
      ['Deep Current', '#00111C #003554 #006494 #0582CA'], ['Lagoon', '#43CEA2 #185A9D', 'a=135'], ['Tidepool', '#B2FEFA #0ED2F7', 'a=90'],
      ['Abyss Light', '#000428 #004E92', 't=radial cx=50 cy=0'], ['Sea Glass', '#D4FC79 #96E6A1 #5EC7C2', 'a=150'], ['Coral Drift', '#0093E9 #80D0C7', 'a=160'],
      ['Midnight Tide', '#020024 #090979 #00D4FF'], ['Foam Line', '#E0F7FA #80DEEA #0097A7', 'a=200'], ['Kelp Forest', '#0B3D2E #1B6B5A #6BBFA3', 'a=110']]],
    ['Aurora', 't=mesh', [
      ['Northern Veil', '#5EEAD4 #A78BFA', 'base=#05080F mesh=20,30,#22D3EE,70;55,15,#A78BFA,60;85,40,#5EEAD4,65;40,80,#4338CA,55 blur=30 anim=drift:18'],
      ['Polar Bloom', '#B9F36B #22D3EE', 'base=#061017 mesh=15,20,#B9F36B,60;70,25,#22D3EE,65;45,75,#0EA5E9,55 blur=24'],
      ['Solar Wind', '#F0ABFC #34D399', 'base=#0B0717 mesh=25,25,#F0ABFC,60;75,30,#34D399,60;50,85,#6366F1,60 blur=28 anim=drift:20'],
      ['Arctic Pulse', '#67E8F9 #C4B5FD', 'base=#020617 mesh=10,40,#67E8F9,55;50,20,#C4B5FD,55;90,60,#38BDF8,55 blur=20'],
      ['Magnetosphere', '#4ADE80 #818CF8', 'base=#030712 mesh=30,10,#4ADE80,65;80,50,#818CF8,60;20,90,#2DD4BF,50 blur=34 anim=drift:24'],
      ['Ice Song', '#E0F2FE #A5F3FC', 'base=#0C4A6E mesh=20,20,#E0F2FE,55;80,30,#A5F3FC,55;50,80,#7DD3FC,60 blur=18'],
      ['Green Lantern Sky', '#84CC16 #14B8A6', 'base=#020A05 mesh=20,30,#84CC16,60;65,20,#14B8A6,60;80,80,#0D9488,50 blur=26'],
      ['Violet Borealis', '#A855F7 #22D3EE', 'base=#07031A mesh=15,25,#A855F7,65;60,30,#22D3EE,55;40,85,#7C3AED,55 blur=32 anim=drift:16']]],
    ['Cosmic', 't=radial', [
      ['Event Horizon', '#000000 #1A0B2E #7B2FF7', 'cx=50 cy=50 pos=0,55,100'], ['Nebula Core', '#FBCFE8 #A21CAF #1E1B4B #020617', 'cx=40 cy=40'], ['Quasar', '#FFFFFF #60A5FA #1E3A8A #020617', 'cx=50 cy=50 shape=circle pos=0,8,40,100'],
      ['Stardust Drift', '#1E1B4B #4C1D95 #DB2777', 't=linear a=135'], ['Dark Matter', '#020617 #0F172A #312E81', 't=linear a=200'], ['Supernova', '#FEF3C7 #F97316 #7C2D12 #0C0A09', 'cx=50 cy=60 pos=0,15,45,100'],
      ['Orion Belt', '#0F0C29 #302B63 #24243E', 't=linear a=160'], ['Pulsar Ring', '#020617 #22D3EE #020617', 'rep=18 cx=50 cy=50 shape=circle'], ['Galactic Plane', '#0B1026 #5B21B6 #F0ABFC #0B1026', 't=linear a=20 pos=0,45,52,100']]],
    ['Pastel', 't=linear a=135 interp=oklch', [
      ['Cotton Cloud', '#FBC2EB #A6C1EE'], ['Peach Sorbet', '#FFDEE9 #B5FFFC', 'a=0'], ['Lilac Morning', '#E0C3FC #8EC5FC', 'a=120'],
      ['Mint Macaron', '#D4FC79 #C2E9FB', 'a=160'], ['Baby Blush', '#FFF1EB #ACE0F9', 'a=90'], ['Lemon Haze', '#FDFCDF #FFE29F #FFA99F', 'a=200'],
      ['Sugar Glass', '#FAD0C4 #FFD1FF', 'a=45'], ['Pistachio Cream', '#EAFFD0 #C9F7D9 #FCE38A', 'a=110'], ['Powder Room', '#F3E7E9 #E3EEFF', 'a=0']]],
    ['Neon', 't=linear a=120', [
      ['Electric Bloom', '#F72585 #7209B7 #3A0CA3 #4CC9F0'], ['Acid Rave', '#B9F36B #00F5D4', 'a=90'], ['Hot Wire', '#FF0080 #FF8C00', 'a=45'],
      ['Ultraviolet Rush', '#7F00FF #E100FF'], ['Laser Lime', '#0A0A0A #39FF14', 't=radial cx=50 cy=100'], ['Cyan Shock', '#00F0FF #0057FF', 'a=200'],
      ['Pink Voltage', '#FF2E97 #FFD300', 'a=150'], ['Night Sign', '#0D0221 #FF2E97 #0D0221', 'a=90 pos=0,50,100'], ['Glow Stick', '#00FF87 #60EFFF', 'a=60']]],
    ['Cyberpunk', 't=linear a=160', [
      ['Neo Tokyo', '#0D0221 #261447 #FF3864 #2DE2E6'], ['Chrome District', '#0B0C10 #1F2833 #66FCF1', 'a=200'], ['Glitch City', '#FF003C #0D0221 #00F0FF', 'a=90'],
      ['Synthetic Rain', '#05050F #2E1065 #22D3EE', 't=radial cx=80 cy=0'], ['Overclocked', '#FCEE0A #FF003C #0D0221', 'a=135'], ['Data Haven', '#020617 #0EA5E9 #A855F7 #020617', 't=conic a=90'],
      ['Holo Billboard', '#F0ABFC #22D3EE #FDE047', 'rep=40 a=120 interp=oklch'], ['Underground Net', '#09090B #14532D #22C55E', 'a=180'], ['Corpo Tower', '#0F172A #334155 #F43F5E', 'a=200']]],
    ['Nature', 't=linear a=180', [
      ['Forest Floor', '#134E5E #71B280'], ['Moss & Stone', '#3F4E36 #8A9A5B #D9D4C7', 'a=200'], ['Fern Light', '#D9F99D #4D7C0F', 'a=135'],
      ['Wildflower Field', '#FDE68A #F9A8D4 #86EFAC', 'a=100 interp=oklch'], ['Autumn Leaf', '#7C2D12 #EA580C #FACC15', 'a=135'], ['Morning Dew', '#E0F2E9 #A7F3D0 #34D399', 'a=160'],
      ['Canyon Clay', '#B45309 #D97706 #FDE68A', 'a=200'], ['Pine Ridge', '#022C22 #065F46 #A7F3D0', 'a=170'], ['Lavender Field', '#C4B5FD #FBCFE8 #FEF3C7', 'a=180']]],
    ['Tropical', 't=linear a=135', [
      ['Mango Tango', '#FFE259 #FFA751'], ['Papaya Punch', '#FF6A88 #FF99AC #FCB69F', 'a=45'], ['Palm Shade', '#11998E #38EF7D'],
      ['Lagoon Daiquiri', '#00C9FF #92FE9D', 'a=90'], ['Hibiscus', '#F83600 #F9D423', 'a=160'], ['Coconut Shore', '#FFF7E6 #FFD8A8 #2EC4B6', 'a=180'],
      ['Passionfruit', '#7F00FF #FF5F6D #FFC371', 'a=120'], ['Island Dusk', '#0F3443 #34E89E', 'a=200']]],
    ['Luxury', 't=linear a=135 interp=oklab', [
      ['Champagne Toast', '#F7E7CE #E6C9A8 #C9A27E'], ['Velvet Noir', '#0C0C0C #2B1B17 #5A3E36', 'a=160'], ['Royal Plum', '#2A0845 #6441A5', 'a=200'],
      ['Emerald Vault', '#022C22 #065F46 #D4AF37', 'a=150 pos=0,70,100'], ['Gilded Ink', '#0B0B0F #1C1917 #B08D57', 't=radial cx=80 cy=10'], ['Pearl Satin', '#FDFBFB #EBEDEE #E2D1C3', 'a=120'],
      ['Bordeaux Silk', '#3B0918 #8E1B3A #C9A27E', 'a=160'], ['Midnight Sapphire', '#020617 #1E3A8A #93C5FD', 'a=200'], ['Rose Gold Hour', '#F4C4B5 #E8A598 #B76E79', 'a=45']]],
    ['Metallic', 't=linear a=115 interp=srgb', [
      ['Chrome Mirage', '#5C5C5C #F2F2F2 #3A3A3A #DADADA #6F6F6F', 'pos=0,22,45,70,100'], ['Brushed Steel', '#8E9EAB #EEF2F3 #8E9EAB', 'a=90'], ['Gold Bar', '#8C6A1F #F3D57A #A57C1B #FBE7A1 #7A5A12', 'pos=0,25,50,72,100'],
      ['Copper Coil', '#6E3B1E #E6A06A #8A4B24 #F2C29E', 'a=135'], ['Titanium', '#2C3E50 #BDC3C7 #2C3E50', 'a=160'], ['Silver Screen', '#D7D2CC #304352', 'a=180'],
      ['Bronze Age', '#3E2723 #A1887F #5D4037 #D7CCC8', 'a=125'], ['Gunmetal', '#1F2224 #4B5258 #2A2E31 #6C757D', 'a=100'], ['Platinum Sheen', '#FFFFFF #C9D6DF #F5F7FA #AAB7C4', 'a=140']]],
    ['Holographic', 't=linear a=120 interp=oklch', [
      ['Dream in RGB', '#FF9A9E #FAD0C4 #A1C4FD #C2E9FB #D4FC79', 'anim=hue:12'], ['Prism Foil', '#F0ABFC #A5F3FC #FDE68A #F0ABFC', 'rep=60'], ['Opal Shift', '#FFDEE9 #B5FFFC #E0C3FC', 't=conic cx=30 cy=30 a=45'],
      ['Holo Sticker', '#FBC2EB #A6C1EE #C2FFD8 #FBC2EB', 'rep=35 a=135'], ['Mermaid Scale', '#43E97B #38F9D7 #A18CD1 #FBC2EB', 'a=100'], ['Unicorn Vapor', '#FDFCFB #E2D1F9 #A1C4FD #FBC2EB', 't=radial cx=30 cy=30'],
      ['Spectral Glass', '#FFFFFF #F0ABFC #67E8F9 #FFFFFF', 'a=60 noise=8'], ['Laser Disc', '#E0E7FF #FBCFE8 #A7F3D0 #E0E7FF', 't=conic a=0']]],
    ['Monochrome', 't=linear a=180 interp=oklab', [
      ['Graphite', '#232526 #414345'], ['Fog Bank', '#ECE9E6 #FFFFFF', 'a=90'], ['Ink Wash', '#000000 #434343', 'a=200'],
      ['Concrete', '#BDC3C7 #2C3E50', 'a=135'], ['Paper White', '#FAFAF9 #E7E5E4', 't=radial cx=50 cy=0'], ['Charcoal Studio', '#151719 #2B3136', 'a=160'],
      ['Silverline', '#0F0F0F #8A8A8A #0F0F0F', 'a=90 pos=0,50,100'], ['Smoke Signal', '#3A3A3A #9E9E9E #E0E0E0', 'a=120']]],
    ['Minimalist', 't=linear a=180 interp=oklab', [
      ['Quiet Mint', '#F0FDF4 #DCFCE7'], ['Soft Sand', '#FEFCE8 #FEF3C7'], ['Blank Canvas', '#FFFFFF #F4F4F5', 't=radial cx=50 cy=0'],
      ['Morning Paper', '#FFFBF5 #F5EFE6', 'a=135'], ['Clean Slate', '#F8FAFC #E2E8F0', 'a=160'], ['Whisper Lilac', '#FAF5FF #EDE9FE'],
      ['Cool Air', '#F0F9FF #E0F2FE', 'a=120'], ['Stone Hush', '#FAFAF9 #D6D3D1', 'a=200']]],
    ['Dark Mode', 't=linear a=180', [
      ['Night Shift', '#0F172A #020617'], ['Obsidian', '#09090B #18181B', 't=radial cx=50 cy=0'], ['Deep Space Gray', '#1C1C1E #2C2C2E', 'a=135'],
      ['Ink Violet', '#0B0717 #1E1B4B', 'a=160'], ['Carbon Lime', '#0B0F0A #151719 #1A2414', 'a=200'], ['Shadow Teal', '#021014 #083344', 'a=150'],
      ['Midnight Oil', '#0C0A09 #292524', 'a=180'], ['Void Glow', '#020617 #111827 #1E293B', 't=radial cx=50 cy=100'], ['Blackberry', '#0F0A19 #2E1036', 'a=120']]],
    ['Light Mode', 't=linear a=135 interp=oklch', [
      ['Daybreak', '#FFFBEB #FDE68A', 'a=180'], ['Sky Paper', '#F0F9FF #BAE6FD'], ['Petal Light', '#FFF1F2 #FECDD3', 'a=160'],
      ['Spring Linen', '#F7FEE7 #ECFCCB #FEF9C3'], ['Lavender Paper', '#F5F3FF #DDD6FE', 'a=200'], ['Seafoam Page', '#F0FDFA #CCFBF1', 't=radial cx=0 cy=0'],
      ['Apricot Air', '#FFF7ED #FED7AA', 'a=120'], ['Glacier Light', '#F8FAFC #E0E7FF #CFFAFE']]],
    ['Modern SaaS', 't=linear a=135 interp=oklab', [
      ['Launch Blue', '#4F46E5 #06B6D4'], ['Growth Curve', '#22C55E #14B8A6', 'a=90'], ['Signal Purple', '#6366F1 #A855F7 #EC4899', 'a=120'],
      ['Pipeline', '#0EA5E9 #6366F1', 'a=180'], ['Dashboard Dawn', '#F8FAFC #E0E7FF #C7D2FE', 'a=160'], ['Pricing Glow', '#111827 #4F46E5', 't=radial cx=50 cy=0'],
      ['Onboarding Mint', '#ECFDF5 #A7F3D0 #34D399', 'a=200'], ['Metric Orange', '#F97316 #FB7185', 'a=45'], ['API Indigo', '#1E1B4B #3730A3 #818CF8', 'a=150']]],
    ['Retro', 't=linear a=180 interp=srgb', [
      ['Arcade Carpet', '#2B1055 #7597DE'], ['Diner Booth', '#D7263D #F46036 #F2E8CF', 'a=135'], ['Cassette Sunset', '#F9C80E #F86624 #EA3546 #662E9B'],
      ['Polaroid Fade', '#F4E1D2 #F7B267 #9C6644', 'a=160'], ['Disco Floor', '#FF00CC #333399', 'a=45'], ['Seventies Couch', '#C68B59 #865439 #402218'],
      ['Mint Fridge', '#B8F2E6 #AED9E0 #FFA69E', 'a=120'], ['Rainbow Stripe', '#E63946 #F4A261 #E9C46A #2A9D8F', 'a=90 pos=0,33,66,100'], ['TV Test', '#C0C0C0 #FFFF00 #00FFFF #00FF00 #FF00FF #FF0000 #0000FF', 'a=90 rep=100']]],
    ['Vaporwave', 't=linear a=180 interp=oklch', [
      ['Mall Fountain', '#FF71CE #01CDFE #05FFA1'], ['Palm Tape', '#B967FF #FFFB96', 'a=135'], ['Marble Bust', '#FFB3E6 #B3E5FF', 'a=90'],
      ['Windows 95 Dream', '#008080 #FF71CE', 'a=200'], ['Pastel Grid Sun', '#2A0845 #FF6FD8 #FFE29F'], ['Aesthetic Static', '#94D0FF #8795E8 #966BFF #AD8CFF #C774E8'],
      ['Neon Lagoon', '#01CDFE #B967FF', 't=radial cx=50 cy=100'], ['Chill Mode', '#FDD5FF #9CE7FF #FFF9B5', 'a=160']]],
    ['Candy', 't=linear a=135 interp=oklch', [
      ['Bubblegum Pop', '#FF9A9E #FECFEF'], ['Cotton Candy Swirl', '#FBC2EB #A6C1EE #FBC2EB', 't=conic a=0'], ['Sour Apple', '#C1F376 #44D7A8', 'a=90'],
      ['Gummy Bear', '#FF5F6D #FFC371 #A0E426', 'a=120'], ['Blue Raspberry', '#00DBDE #FC00FF'], ['Lollipop', '#FF6CAB #7366FF', 'a=45'],
      ['Jelly Bean', '#F6D365 #FDA085', 'a=160'], ['Sprinkle Shake', '#FFDDE1 #EE9CA7 #A1C4FD', 'a=200']]],
    ['Iridescent', 't=conic interp=oklch', [
      ['Pearl Flame', '#FDE2E4 #E2ECE9 #DFE7FD #FDE2E4', 'a=30 cx=40 cy=40'], ['Beetle Shell', '#0F766E #4338CA #7E22CE #0F766E', 'a=120 cx=60 cy=50'], ['Soap Bubble', '#FFFFFF #FBCFE8 #A5F3FC #FDE68A #FFFFFF', 'a=0 noise=6'],
      ['Oil Slick', '#1E1B4B #0E7490 #A21CAF #CA8A04 #1E1B4B', 'a=200 cx=30 cy=60'], ['Moonstone', '#E0E7FF #F5F3FF #CCFBF1 #E0E7FF', 'a=90'], ['Dragonfly Wing', '#99F6E4 #C4B5FD #F0ABFC #99F6E4', 't=linear a=110'],
      ['Abalone', '#134E4A #2DD4BF #818CF8 #134E4A', 'a=300 cx=50 cy=50'], ['Nacre Glow', '#FFF7ED #FCE7F3 #E0F2FE #FFF7ED', 't=radial cx=35 cy=35']]],
    ['Cinematic', 't=radial interp=oklab', [
      ['Teal & Orange', '#F59E0B #9A3412 #134E4A #042F2E', 'cx=30 cy=40 pos=0,25,65,100'], ['Noir Spotlight', '#E7E5E4 #44403C #0C0A09', 'cx=50 cy=0 pos=0,30,80'], ['Blade Haze', '#FDBA74 #C2410C #1C1917', 'cx=50 cy=80 noise=14'],
      ['Moonlit Set', '#BFDBFE #1E3A8A #020617', 'cx=70 cy=10'], ['Desert Epic', '#FDE68A #D97706 #451A03', 't=linear a=180 noise=10'], ['Neon Alley', '#F472B6 #6D28D9 #0B0717', 'cx=80 cy=90 noise=12'],
      ['Golden Projector', '#FEF3C7 #B45309 #1C1917', 'cx=50 cy=50 shape=circle'], ['Green Room', '#BBF7D0 #166534 #052E16', 'cx=20 cy=20 noise=10'], ['Final Frame', '#1C1917 #0C0A09', 't=linear a=180 noise=18']]],
    ['Editorial', 't=linear a=180 interp=oklab', [
      ['Magazine Cream', '#FFFBF0 #F3E9D2'], ['Serif Rose', '#FBE9E7 #F8BBD0', 'a=135'], ['Broadsheet', '#F5F5F0 #DCDCD2', 'a=90'],
      ['Gallery Wall', '#FAFAF9 #E7E5E4 #A8A29E', 't=radial cx=50 cy=30'], ['Olive Column', '#F7F7E8 #C9CBA3', 'a=160'], ['Ink Masthead', '#1C1917 #44403C', 'a=200'],
      ['Clay Feature', '#F5E6DA #D9A88F', 'a=120'], ['Sage Spread', '#EEF2E6 #B5C99A', 'a=150']]],
    ['Experimental', 't=linear a=90', [
      ['Quantum Mist', '#A78BFA #B9F36B', 'noise=35 a=135'], ['Pixel Paradise', '#FF0080 #7928CA #2AFADF', 'rep=12 a=45'], ['Digital Daydream', '#B9F36B #A78BFA #22D3EE #F472B6', 't=conic a=0 cx=50 cy=50'],
      ['Hard Edge', '#151719 #151719 #B9F36B #B9F36B', 'pos=0,50,50,100 a=135 interp=srgb'], ['Moire Rings', '#0F172A #A78BFA', 't=radial rep=6 shape=circle'], ['Spiral Tunnel', '#151719 #B9F36B', 't=conic rep=10 a=0'],
      ['Static Bloom', '#F472B6 #0F172A', 't=radial cx=50 cy=50 noise=55'], ['Chromatic Shift', '#FF0000 #00FF00 #0000FF #FF0000', 't=conic a=0 interp=oklch anim=rotate:12'], ['Breathing Lime', '#B9F36B #151719', 't=radial cx=50 cy=50 anim=pulse:5'],
      ['Flow State', '#22D3EE #A78BFA #B9F36B', 'a=120 anim=pan:10'], ['Mood Ring', '#F43F5E #A855F7 #22D3EE #84CC16', 'a=135 anim=hue:14']]]
  ];
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function parseKV(str) {
    var o = {};
    String(str || '').split(/\s+/).filter(Boolean).forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) o[kv.slice(0, i)] = kv.slice(i + 1); });
    return o;
  }
  var out = [];
  COLS.forEach(function (c) {
    var def = parseKV(c[1]);
    c[2].forEach(function (it) {
      var o = {}, k, ov = parseKV(it[2]);
      for (k in def) o[k] = def[k];
      for (k in ov) o[k] = ov[k];
      var p = { id: slug(it[0]), n: it[0], cat: c[0], t: o.t || 'linear', s: it[1].split(/\s+/) };
      if (o.a != null) p.a = +o.a;
      if (o.cx != null) p.cx = +o.cx;
      if (o.cy != null) p.cy = +o.cy;
      if (o.shape) p.shape = o.shape;
      if (o.size) p.size = o.size;
      if (o.noise) p.noise = +o.noise;
      if (o.rep) p.rep = +o.rep;
      if (o.interp) p.interp = o.interp;
      if (o.pos) p.pos = o.pos.split(',').map(Number);
      if (o.anim) { var a = o.anim.split(':'); p.anim = [a[0], +(a[1] || 10), a[0] === 'rotate' || a[0] === 'hue' ? 'linear' : 'ease-in-out', a[0] === 'rotate' ? 'normal' : 'alternate', 50]; }
      if (o.mesh) { p.t = 'mesh'; p.base = o.base; p.blur = +(o.blur || 0); p.mesh = o.mesh.split(';').map(function (m) { var q = m.split(','); return [+q[0], +q[1], q[2], +(q[3] || 55)]; }); }
      out.push(p);
    });
  });
  root.CODELY_GRADIENT_PRESETS = out;
  root.CODELY_GRADIENT_COLLECTIONS = COLS.map(function (c) { return c[0]; });
  if (typeof module === 'object' && module.exports) module.exports = { presets: out, collections: root.CODELY_GRADIENT_COLLECTIONS };
})(typeof self !== 'undefined' ? self : this);
