import type { LocalizedText, Tree, TreePart } from '../types/tree'

type ReadyTreeInput = Omit<Tree, 'imageReady' | 'status' | 'altText'> & {
  altText?: LocalizedText
}

const t = (en: string, cz: string): LocalizedText => ({ en, cz })

const part = (
  id: string,
  label: LocalizedText,
  shortDescription: LocalizedText,
  x: number,
  y: number,
  labelX: number,
  labelY: number,
  mobileLabelX?: number,
  mobileLabelY?: number,
): TreePart => ({
  id,
  label,
  shortDescription,
  x,
  y,
  labelX,
  labelY,
  mobileLabelX,
  mobileLabelY,
})

const readyTree = (tree: ReadyTreeInput): Tree => ({
  ...tree,
  imageReady: true,
  status: 'ready',
  altText:
    tree.altText ??
    t(
      `Botanical illustration of ${tree.commonName.en} twig showing key identifying features.`,
      `Botanická ilustrace větvičky druhu ${tree.commonName.cz} s hlavními rozlišovacími znaky.`,
    ),
})

export const trees: Tree[] = [
  readyTree({
    id: 'english-oak',
    commonName: t('English Oak', 'Dub letní'),
    latinName: 'Quercus robur',
    family: t('Fagaceae', 'bukovité'),
    image: '/twigs/english-oak.png',
    shortDescription: t(
      'A broad, ancient-feeling oak recognised by rounded lobed leaves, clustered twig buds, rugged bark, and acorns held in small scaly cups.',
      'Mohutný, starobylý dub poznáte podle zaobleně laločnatých listů, shluků pupenů na koncích větviček, rozbrázděné borky a žaludů v malých číškovitých cupulích.',
    ),
    habitat: t(
      'Common in parks, hedgerows, ancient woodland, old estates, and open countryside.',
      'Běžný v parcích, mezích, starých lesích, zámeckých alejích i otevřené krajině.',
    ),
    seasonalClue: t(
      'In autumn, look for acorns beneath the canopy and clustered near the ends of branches. In winter, look for small buds grouped near the twig tips.',
      'Na podzim hledejte žaludy pod korunou a u konců větví. V zimě si všímejte drobných pupenů nahloučených u špiček větviček.',
    ),
    recognitionTips: [
      t('Rounded lobed leaves with very short stalks', 'Zaobleně laločnaté listy s velmi krátkou stopkou'),
      t('Acorns held in scaly cups called cupules', 'Žaludy uložené v šupinatých číškách'),
      t('Small buds clustered near the tips of twigs', 'Drobné pupeny nahloučené u konců větviček'),
    ],
    parts: [
      part('leaf', t('Leaf', 'List'), t('Rounded lobes and a very short stalk.', 'Zaoblené laloky a velmi krátká stopka.'), 65, 20, 51, 17, 70, 22),
      part('acorn', t('Acorn', 'Žalud'), t('Acorns sit in small scaly cups.', 'Žaludy sedí v malých šupinatých číškách.'), 75, 51, 91, 49, 66, 54),
      part('bud', t('Bud', 'Pupen'), t('Small buds cluster near the twig tip.', 'Drobné pupeny se shlukují u konce větvičky.'), 39, 24, 20, 22, 16, 29),
      part('bark', t('Bark', 'Borka'), t('Old bark is grey-brown and deeply ridged.', 'Stará borka je šedohnědá a hluboce brázditá.'), 84, 88, 67, 80, 58, 84),
      part('catkin', t('Catkin', 'Jehněda'), t('Spring flowers can hang as catkins.', 'Jarní květy mohou viset v jehnědách.'), 53, 39, 42, 39, 58, 39),
      part('seed-section', t('Seed section', 'Řez semenem'), t('A cut acorn shows the seed inside.', 'Rozříznutý žalud ukazuje semeno uvnitř.'), 64, 88, 36, 88, 28, 84),
    ],
    altText: t(
      'Botanical illustration of English Oak branch showing leaves, buds, bark, catkins, acorns and seed details.',
      'Botanická ilustrace dubu letního s listy, pupeny, borkou, jehnědami, žaludy a řezem semenem.',
    ),
  }),
  readyTree({
    id: 'silver-birch',
    commonName: t('Silver Birch', 'Bříza bělokorá'),
    latinName: 'Betula pendula',
    family: t('Betulaceae', 'břízovité'),
    image: '/twigs/silver-birch.png',
    shortDescription: t(
      'A light, graceful tree with papery pale bark, fine drooping twigs, and small triangular leaves.',
      'Lehký, půvabný strom s papírově světlou kůrou, jemnými převislými větvičkami a drobnými trojúhelníkovitými listy.',
    ),
    habitat: t(
      'Often found on heaths, woodland edges, parks, gardens, and open ground where light reaches the soil.',
      'Často roste na vřesovištích, okrajích lesů, v parcích, zahradách a na otevřených světlých stanovištích.',
    ),
    seasonalClue: t(
      'In winter, the pale bark and delicate pendant twigs remain easy to spot even after leaf fall.',
      'V zimě zůstává nápadná světlou kůrou a jemnými převislými větvičkami i po opadu listů.',
    ),
    recognitionTips: [
      t('White bark peeling into papery layers', 'Bílá kůra odlupující se v papírových vrstvách'),
      t('Slender drooping branch tips', 'Tenké převislé konce větví'),
      t('Small triangular leaves with toothed edges', 'Drobné trojúhelníkovité listy s pilovitým okrajem'),
    ],
    parts: [
      part('leaf', t('Leaf', 'List'), t('Small triangular leaf with toothed edge.', 'Drobný trojúhelníkovitý list s pilovitým okrajem.'), 62, 27, 73, 24, 68, 24),
      part('catkin', t('Catkin', 'Jehněda'), t('Slender catkins hang from fine twigs.', 'Štíhlé jehnědy visí z jemných větviček.'), 43, 34, 25, 34, 15, 35),
      part('bud', t('Bud', 'Pupen'), t('Tiny pointed buds sit along the twig.', 'Drobné špičaté pupeny sedí podél větvičky.'), 48, 51, 57, 50, 55, 48),
      part('bark', t('Bark', 'Kůra'), t('Pale papery bark with dark marks.', 'Světlá papírová kůra s tmavými značkami.'), 78, 84, 62, 82, 56, 82),
    ],
  }),
  readyTree({
    id: 'common-beech',
    commonName: t('Common Beech', 'Buk lesní'),
    latinName: 'Fagus sylvatica',
    family: t('Fagaceae', 'bukovité'),
    image: '/twigs/common-beech.png',
    shortDescription: t(
      'A smooth-barked woodland tree with glossy oval leaves and a dense, shade-casting canopy.',
      'Lesní strom s hladkou šedou kůrou, lesklými oválnými listy a hustou korunou vrhající hluboký stín.',
    ),
    habitat: t(
      'Frequent in mature woodland, parks, estates, hedges, and chalk or well-drained soils.',
      'Častý ve vzrostlých lesích, parcích, oborách, živých plotech a na dobře propustných půdách.',
    ),
    seasonalClue: t(
      'In autumn, the leaves turn copper and often stay on younger trees through winter.',
      'Na podzim listy mědí a na mladších stromech často zůstávají přes zimu.',
    ),
    recognitionTips: [
      t('Smooth grey bark', 'Hladká šedá kůra'),
      t('Oval leaves with soft wavy edges', 'Oválné listy s jemně zvlněným okrajem'),
      t('Long pointed copper-brown winter buds', 'Dlouhé špičaté měděně hnědé zimní pupeny'),
    ],
    parts: [
      part('leaf', t('Leaf', 'List'), t('Oval leaf with a soft wavy edge.', 'Oválný list s jemně zvlněným okrajem.'), 63, 28, 74, 24, 68, 24),
      part('bud', t('Bud', 'Pupen'), t('Long narrow buds are very distinctive.', 'Dlouhé úzké pupeny jsou velmi nápadné.'), 43, 35, 25, 34, 16, 36),
      part('beech-mast', t('Beech mast', 'Bukvice'), t('Triangular nuts sit in a prickly husk.', 'Trojboké oříšky sedí v ostnité číšce.'), 70, 58, 79, 58, 64, 60),
      part('bark', t('Bark', 'Kůra'), t('Smooth grey bark, even on old trees.', 'Hladká šedá kůra i na starších stromech.'), 82, 84, 65, 82, 58, 82),
    ],
  }),
  readyTree({
    id: 'horse-chestnut',
    commonName: t('Horse Chestnut', 'Jírovec maďal'),
    latinName: 'Aesculus hippocastanum',
    family: t('Sapindaceae', 'mýdelníkovité'),
    image: '/twigs/horse-chestnut.png',
    shortDescription: t(
      'A large parkland tree with sticky winter buds, hand-shaped leaves, spring candles, and glossy conkers.',
      'Velký parkový strom s lepkavými zimními pupeny, dlanitými listy, jarními svícemi květů a lesklými kaštany.',
    ),
    habitat: t(
      'Common in parks, avenues, school grounds, churchyards, and planted urban spaces.',
      'Běžný v parcích, alejích, školních zahradách, u kostelů a v městských výsadbách.',
    ),
    seasonalClue: t(
      'Look for upright white flower candles in spring and spiny conker cases in early autumn.',
      'Na jaře hledejte vzpřímené bílé květní svíce a začátkem podzimu ostnité obaly kaštanů.',
    ),
    recognitionTips: [
      t('Large sticky brown buds', 'Velké lepkavé hnědé pupeny'),
      t('Palmate leaves with five to seven leaflets', 'Dlanité listy s pěti až sedmi lístky'),
      t('Glossy conkers inside green spiny cases', 'Lesklé kaštany v zelených ostnitých obalech'),
    ],
    parts: [
      part('palmate-leaf', t('Palmate leaf', 'Dlanitý list'), t('Leaflets spread like fingers from one point.', 'Lístky se rozbíhají z jednoho bodu jako prsty.'), 61, 27, 72, 24, 66, 24),
      part('bud', t('Bud', 'Pupen'), t('Large brown buds are sticky in winter.', 'Velké hnědé pupeny jsou v zimě lepkavé.'), 42, 37, 24, 36, 15, 38),
      part('flower-cluster', t('Flower cluster', 'Květenství'), t('Upright spring candles of white flowers.', 'Vzpřímené jarní svíce bílých květů.'), 54, 52, 64, 50, 58, 51),
      part('conker-fruit-case', t('Conker / fruit case', 'Kaštan / obal'), t('Glossy seed inside a spiny case.', 'Lesklé semeno v ostnitém obalu.'), 73, 63, 82, 62, 64, 64),
    ],
  }),
  readyTree({
    id: 'london-plane',
    commonName: t('London Plane', 'Platan javorolistý'),
    latinName: 'Platanus × acerifolia',
    family: t('Platanaceae', 'platanovité'),
    image: '/twigs/london-plane.png',
    shortDescription: t(
      'A resilient city tree with flaking camouflage bark, broad maple-like leaves, and hanging seed balls.',
      'Odolný městský strom s odlupující se maskovací borkou, širokými javorovitými listy a visícími kulovitými plodenstvími.',
    ),
    habitat: t(
      'Widely planted along streets, squares, parks, and riversides, especially in towns and cities.',
      'Často vysazovaný v ulicích, na náměstích, v parcích a u řek, zejména ve městech.',
    ),
    seasonalClue: t(
      'Round seed balls often hang from bare winter branches after the leaves have fallen.',
      'Kulatá plodenství často visí na holých zimních větvích i po opadu listů.',
    ),
    recognitionTips: [
      t('Patchwork bark in cream, olive, and grey', 'Mozaikovitá borka v krémových, olivových a šedých tónech'),
      t('Broad lobed leaves similar to maple', 'Široké laločnaté listy podobné javoru'),
      t('Spherical seed balls on long stalks', 'Kulovitá plodenství na dlouhých stopkách'),
    ],
    parts: [
      part('leaf', t('Leaf', 'List'), t('Broad lobes with a maple-like outline.', 'Široké laloky s javorovitým obrysem.'), 63, 27, 73, 24, 68, 24),
      part('seed-ball', t('Seed ball', 'Plodenství'), t('Round seed balls hang on long stalks.', 'Kulatá plodenství visí na dlouhých stopkách.'), 72, 56, 81, 55, 64, 57),
      part('bud', t('Bud', 'Pupen'), t('Buds sit along the twig near leaf bases.', 'Pupeny sedí podél větvičky u bází listů.'), 45, 38, 27, 37, 18, 39),
      part('mottled-bark', t('Mottled bark', 'Skvrnitá borka'), t('Flaking bark forms a camouflage pattern.', 'Odlupující se borka tvoří maskovací kresbu.'), 82, 84, 62, 82, 56, 82),
    ],
  }),
  readyTree({
    id: 'sycamore-maple',
    commonName: t('Sycamore Maple', 'Javor klen'),
    latinName: 'Acer pseudoplatanus',
    family: t('Sapindaceae', 'mýdelníkovité'),
    image: '/twigs/sycamore-maple.png',
    shortDescription: t(
      'A robust maple with broad five-lobed leaves, paired winged seeds, and green flower clusters.',
      'Statný javor se širokými pětilaločnými listy, párovými křídlatými nažkami a zelenavými květenstvími.',
    ),
    habitat: t(
      'Common in woodland edges, parks, roadsides, old gardens, and disturbed ground.',
      'Častý na okrajích lesů, v parcích, podél cest, starých zahradách a na narušených místech.',
    ),
    seasonalClue: t(
      'In late summer and autumn, paired winged keys hang in clusters beneath the leaves.',
      'Koncem léta a na podzim visí pod listy shluky párových křídlatých nažek.',
    ),
    recognitionTips: [
      t('Large five-lobed leaves with coarse teeth', 'Velké pětilaločné listy s hrubými zuby'),
      t('Paired winged seeds called samaras', 'Párové křídlaté nažky'),
      t('Greenish dangling spring flower clusters', 'Zelenavá převislá jarní květenství'),
    ],
    parts: [
      part('leaf', t('Leaf', 'List'), t('Large five-lobed leaf with coarse teeth.', 'Velký pětilaločný list s hrubými zuby.'), 63, 27, 73, 24, 68, 24),
      part('winged-seed', t('Winged seed', 'Křídlatá nažka'), t('Paired wings carry the seed away.', 'Párová křídla odnášejí semeno od stromu.'), 71, 57, 80, 56, 62, 58),
      part('bud', t('Bud', 'Pupen'), t('Green buds sit in opposite pairs.', 'Zelené pupeny sedí v protistojných párech.'), 43, 36, 25, 35, 16, 37),
      part('flower-cluster', t('Flower cluster', 'Květenství'), t('Greenish flowers hang in loose clusters.', 'Zelenavé květy visí v řídkých hroznech.'), 54, 48, 64, 47, 58, 48),
    ],
  }),
  readyTree({
    id: 'field-maple',
    commonName: t('Field Maple', 'Javor babyka'),
    latinName: 'Acer campestre',
    family: t('Sapindaceae', 'mýdelníkovité'),
    image: '/twigs/field-maple.png',
    shortDescription: t(
      'A modest native maple with small rounded lobes, corky twigs, and golden autumn colour.',
      'Nenápadný domácí javor s menšími zaoblenými laloky, korkovitými větvičkami a zlatým podzimním zbarvením.',
    ),
    habitat: t(
      'Typical of hedgerows, field margins, woodland edges, scrub, and old lanes.',
      'Typický pro živé ploty, okraje polí, lesní lemy, křoviny a staré cesty.',
    ),
    seasonalClue: t(
      'Autumn leaves often turn a clear buttery yellow before dropping.',
      'Na podzim se listy často barví do čistě máslově žluté.',
    ),
    recognitionTips: [
      t('Small rounded five-lobed leaves', 'Menší zaoblené pětilaločné listy'),
      t('Winged seeds held nearly horizontal', 'Křídlaté nažky často téměř vodorovné'),
      t('Older twigs may show corky ridges', 'Starší větvičky mohou mít korkovité lišty'),
    ],
    parts: [
      part('leaf', t('Leaf', 'List'), t('Small rounded lobes, softer than sycamore.', 'Menší zaoblené laloky, jemnější než u klenu.'), 62, 28, 72, 25, 67, 25),
      part('winged-seed', t('Winged seed', 'Křídlatá nažka'), t('Seed wings are often held wide and flat.', 'Křídla nažek bývají široce rozevřená.'), 71, 56, 80, 55, 62, 57),
      part('bud', t('Bud', 'Pupen'), t('Small buds sit opposite along the twig.', 'Drobné pupeny sedí vstřícně podél větvičky.'), 44, 37, 26, 36, 17, 38),
      part('corky-bark', t('Corky bark', 'Korkovitá borka'), t('Older twigs can develop corky ridges.', 'Starší větvičky mohou tvořit korkovité lišty.'), 80, 84, 62, 82, 56, 82),
    ],
  }),
  readyTree({
    id: 'rowan',
    commonName: t('Rowan', 'Jeřáb ptačí'),
    latinName: 'Sorbus aucuparia',
    family: t('Rosaceae', 'růžovité'),
    image: '/twigs/rowan.png',
    shortDescription: t(
      'A slender tree with feathered leaves, creamy spring blossom, and bright red berry clusters.',
      'Štíhlý strom se zpeřenými listy, krémovým jarním květenstvím a nápadnými červenými plody.',
    ),
    habitat: t(
      'Found in upland woods, rocky places, gardens, streets, and open moorland edges.',
      'Roste v horských lesích, na skalnatých místech, v zahradách, ulicích a na otevřených okrajích vřesovišť.',
    ),
    seasonalClue: t(
      'Late summer brings dense clusters of red berries that often persist into autumn.',
      'Koncem léta se objevují husté hrozny červených plodů, často vytrvávající do podzimu.',
    ),
    recognitionTips: [
      t('Many narrow leaflets on each leaf', 'Mnoho úzkých lístků v jednom listu'),
      t('Creamy white flower clusters in spring', 'Krémově bílé květy na jaře'),
      t('Bright red berries in bunches', 'Jasně červené plody ve shlucích'),
    ],
    parts: [
      part('compound-leaf', t('Compound leaf', 'Zpeřený list'), t('Many narrow leaflets on one stalk.', 'Mnoho úzkých lístků na jedné ose.'), 61, 29, 72, 26, 66, 26),
      part('berries-flowers', t('Berries / flowers', 'Plody / květy'), t('Cream flowers become red berry clusters.', 'Krémové květy se mění v červené plody.'), 72, 55, 81, 54, 63, 56),
      part('bud', t('Bud', 'Pupen'), t('Dark buds are often slightly hairy.', 'Tmavé pupeny bývají lehce chlupaté.'), 43, 36, 25, 35, 16, 37),
      part('bark', t('Bark', 'Kůra'), t('Young bark is smooth and grey.', 'Mladá kůra je hladká a šedá.'), 82, 84, 64, 82, 56, 82),
    ],
  }),
  readyTree({
    id: 'hawthorn',
    commonName: t('Hawthorn', 'Hloh jednosemenný'),
    latinName: 'Crataegus monogyna',
    family: t('Rosaceae', 'růžovité'),
    image: '/twigs/hawthorn.png',
    shortDescription: t(
      'A thorny hedgerow tree with small lobed leaves, white blossom, and deep red haws.',
      'Trnitý strom živých plotů s drobnými laločnatými listy, bílými květy a tmavě červenými hložinkami.',
    ),
    habitat: t(
      'Abundant in hedges, scrub, woodland edges, field boundaries, and waysides.',
      'Hojný v živých plotech, křovinách, lesních lemech, na mezích a podél cest.',
    ),
    seasonalClue: t(
      'May blossom covers the branches in spring; red haws follow in autumn.',
      'Na jaře větve pokryjí bílé květy, na podzim je střídají červené hložinky.',
    ),
    recognitionTips: [
      t('Sharp thorns on dark twigs', 'Ostré trny na tmavých větvičkách'),
      t('Small deeply lobed leaves', 'Drobné hluboce laločnaté listy'),
      t('White flowers followed by red haws', 'Bílé květy následované červenými hložinkami'),
    ],
    parts: [
      part('lobed-leaf', t('Lobed leaf', 'Laločnatý list'), t('Small leaves with deep rounded lobes.', 'Drobné listy s hlubokými zaoblenými laloky.'), 62, 29, 72, 26, 67, 26),
      part('thorn', t('Thorn', 'Trn'), t('Sharp thorns protect the dark twigs.', 'Ostré trny chrání tmavé větvičky.'), 43, 42, 25, 41, 16, 43),
      part('flower-haw', t('Flower / haw', 'Květ / hložinka'), t('White blossom becomes red haws.', 'Bílé květy se mění v červené hložinky.'), 72, 56, 81, 55, 62, 57),
      part('bud', t('Bud', 'Pupen'), t('Small buds sit near leaves and thorns.', 'Drobné pupeny sedí u listů a trnů.'), 47, 35, 55, 34, 54, 36),
    ],
  }),
  readyTree({
    id: 'elder',
    commonName: t('Elder', 'Bez černý'),
    latinName: 'Sambucus nigra',
    family: t('Adoxaceae', 'pižmovkovité'),
    image: '/twigs/elder.png',
    shortDescription: t(
      'A fast-growing shrubby tree with soft pithy stems, frothy elderflowers, and dark berry clusters.',
      'Rychle rostoucí keřovitý strom s měkkými dřeňovými větvemi, pěnovitými květy a tmavými plodenstvími.',
    ),
    habitat: t(
      'Common in hedgerows, waste ground, gardens, woodland edges, and nutrient-rich soils.',
      'Běžný v živých plotech, na rumištích, v zahradách, lesních lemech a na živných půdách.',
    ),
    seasonalClue: t(
      'Flat plates of creamy scented flowers appear in early summer before purple-black berries ripen.',
      'Začátkem léta se objevují plochá vonná květenství, později dozrávají fialově černé plody.',
    ),
    recognitionTips: [
      t('Opposite leaves divided into leaflets', 'Vstřícné listy složené z lístků'),
      t('Pithy stems and corky older bark', 'Dřeňové větve a korkovitá starší borka'),
      t('Flat elderflower heads and dark berries', 'Plochá květenství a tmavé plody'),
    ],
    parts: [
      part('compound-leaf', t('Compound leaf', 'Složený list'), t('Opposite leaves divided into leaflets.', 'Vstřícné listy složené z několika lístků.'), 62, 29, 72, 26, 66, 26),
      part('flower-berry-cluster', t('Flower / berry cluster', 'Květy / plody'), t('Flat flowers become dark berry clusters.', 'Plochá květenství se mění v tmavé plody.'), 72, 55, 81, 54, 62, 56),
      part('pith-branch', t('Pith / branch', 'Dřeň / větev'), t('Young stems have soft pale pith.', 'Mladé větve mají měkkou světlou dřeň.'), 48, 48, 58, 48, 56, 48),
      part('bark', t('Bark', 'Borka'), t('Older bark becomes corky and ridged.', 'Starší borka korkovatí a rýhuje se.'), 82, 84, 63, 82, 56, 82),
    ],
  }),
  readyTree({
    id: 'goat-willow',
    commonName: t('Goat Willow', 'Vrba jíva'),
    latinName: 'Salix caprea',
    family: t('Salicaceae', 'vrbovité'),
    image: '/twigs/goat-willow.png',
    shortDescription: t(
      'A broad-leaved willow known for soft spring catkins and rounded leaves with grey undersides.',
      'Širokolistá vrba známá měkkými jarními jehnědami a oválnými listy se šedavou spodní stranou.',
    ),
    habitat: t(
      'Grows in damp woods, scrub, river edges, ditches, rough ground, and young woodland.',
      'Roste ve vlhkých lesích, křovinách, na březích vod, v příkopech, ruderálech a mladých porostech.',
    ),
    seasonalClue: t(
      'Silvery catkins open in early spring before the leaves fully expand.',
      'Stříbřité jehnědy se otevírají brzy na jaře ještě před plným rozvinutím listů.',
    ),
    recognitionTips: [
      t('Soft grey catkins in spring', 'Měkké šedé jehnědy na jaře'),
      t('Broad oval leaves with pale undersides', 'Široce oválné listy se světlou spodní stranou'),
      t('Stout twigs compared with many willows', 'Silnější větvičky než u mnoha jiných vrb'),
    ],
    parts: [
      part('leaf', t('Leaf', 'List'), t('Broad oval leaf with a pale underside.', 'Široce oválný list se světlou spodní stranou.'), 62, 29, 72, 26, 66, 26),
      part('catkin', t('Catkin', 'Jehněda'), t('Soft silver catkins open in spring.', 'Měkké stříbřité jehnědy se otevírají na jaře.'), 43, 36, 25, 35, 16, 37),
      part('bud', t('Bud', 'Pupen'), t('Rounded buds sit on stout twigs.', 'Zaoblené pupeny sedí na silnějších větvičkách.'), 50, 49, 60, 48, 58, 48),
      part('bark', t('Bark', 'Borka'), t('Older bark becomes grey-brown and fissured.', 'Starší borka šedohnědne a rozpraskává.'), 82, 84, 63, 82, 56, 82),
    ],
  }),
  readyTree({
    id: 'hazel',
    commonName: t('Hazel', 'Líska obecná'),
    latinName: 'Corylus avellana',
    family: t('Betulaceae', 'břízovité'),
    image: '/twigs/hazel.png',
    shortDescription: t(
      'A coppice and hedgerow tree with rounded hairy leaves, long yellow catkins, and edible nuts.',
      'Stromek pařezin a živých plotů s okrouhlými chlupatými listy, dlouhými žlutými jehnědami a jedlými oříšky.',
    ),
    habitat: t(
      'Common in hedges, coppiced woodland, scrub, lanes, and woodland edges.',
      'Běžná v živých plotech, pařezinách, křovinách, podél cest a na okrajích lesů.',
    ),
    seasonalClue: t(
      'Long yellow catkins hang from bare twigs in late winter and early spring.',
      'Dlouhé žluté jehnědy visí z holých větviček koncem zimy a brzy na jaře.',
    ),
    recognitionTips: [
      t('Rounded heart-shaped leaves with hairy texture', 'Okrouhlé srdčité listy s chlupatým povrchem'),
      t('Long male catkins before leaf burst', 'Dlouhé samčí jehnědy před rašením listů'),
      t('Hazelnuts held in leafy husks', 'Lískové oříšky v listnatých obalech'),
    ],
    parts: [
      part('leaf', t('Leaf', 'List'), t('Rounded hairy leaf, often heart-shaped.', 'Okrouhlý chlupatý list, často srdčitý.'), 62, 29, 72, 26, 66, 26),
      part('catkin', t('Catkin', 'Jehněda'), t('Long yellow catkins hang before leaf burst.', 'Dlouhé žluté jehnědy visí před rašením listů.'), 43, 36, 25, 35, 16, 37),
      part('hazelnut', t('Hazelnut', 'Oříšek'), t('Nuts sit inside leafy husks.', 'Oříšky sedí v listnatých obalech.'), 72, 57, 81, 56, 62, 58),
      part('bud', t('Bud', 'Pupen'), t('Small rounded buds form along the twig.', 'Drobné zaoblené pupeny vyrůstají podél větvičky.'), 49, 48, 58, 48, 56, 48),
    ],
  }),
  readyTree({
    id: 'ash',
    commonName: t('Ash', 'Jasan ztepilý'),
    latinName: 'Fraxinus excelsior',
    family: t('Oleaceae', 'olivovníkovité'),
    image: '/twigs/ash.png',
    shortDescription: t(
      'A tall, airy tree with black buds, opposite twigs, and leaves divided into neat leaflets.',
      'Vysoký vzdušný strom s černými pupeny, vstřícnými větvemi a listy rozdělenými do pravidelných lístků.',
    ),
    habitat: t(
      'Found in woodland, hedgerows, limestone areas, parks, roadsides, and river valleys.',
      'Roste v lesích, mezích, vápencových oblastech, parcích, u cest a v říčních údolích.',
    ),
    seasonalClue: t(
      'In winter, the matte black buds are one of the clearest clues.',
      'V zimě patří matně černé pupeny k nejjistějším znakům.',
    ),
    recognitionTips: [
      t('Distinctive black winter buds', 'Nápadné černé zimní pupeny'),
      t('Opposite branching pattern', 'Vstřícné větvení'),
      t('Feathered leaves with many leaflets', 'Zpeřené listy s mnoha lístky'),
    ],
    parts: [
      part('black-bud', t('Black bud', 'Černý pupen'), t('Matte black buds are the winter clue.', 'Matně černé pupeny jsou zimním znakem.'), 43, 34, 25, 33, 16, 35),
      part('compound-leaf', t('Compound leaf', 'Zpeřený list'), t('Neat leaflets line a central stalk.', 'Pravidelné lístky lemují střední osu.'), 63, 28, 73, 25, 67, 25),
      part('winged-keys', t('Winged keys', 'Křídlaté nažky'), t('Bunches of winged seeds hang from twigs.', 'Trsy křídlatých nažek visí z větviček.'), 71, 56, 81, 55, 62, 57),
      part('opposite-branching', t('Opposite branching', 'Vstřícné větvení'), t('Buds and shoots sit in opposite pairs.', 'Pupeny a výhony sedí ve vstřícných párech.'), 51, 47, 60, 46, 58, 46),
      part('bark', t('Bark', 'Borka'), t('Mature bark is pale grey and ridged.', 'Dospělá borka je světle šedá a rýhovaná.'), 82, 84, 63, 82, 56, 82),
    ],
  }),
  readyTree({
    id: 'scots-pine',
    commonName: t('Scots Pine', 'Borovice lesní'),
    latinName: 'Pinus sylvestris',
    family: t('Pinaceae', 'borovicovité'),
    image: '/twigs/scots-pine.png',
    shortDescription: t(
      'A native conifer with paired blue-green needles, orange upper bark, and small woody cones.',
      'Domácí jehličnan s modrozelenými jehlicemi po dvou, oranžovou horní borkou a drobnými dřevnatými šiškami.',
    ),
    habitat: t(
      'Native to pinewoods and heathland, and widely planted in forests, parks, and estates.',
      'Původní v borech a na vřesovištích, hojně vysazovaná v lesích, parcích a oborách.',
    ),
    seasonalClue: t(
      'The warm orange bark on upper trunks and branches stands out in low winter light.',
      'Teplá oranžová borka na horních částech kmene a větví vyniká v nízkém zimním světle.',
    ),
    recognitionTips: [
      t('Needles held in pairs', 'Jehlice vyrůstají po dvou'),
      t('Orange flaky upper bark', 'Oranžová šupinatá horní borka'),
      t('Small cones with woody scales', 'Drobné šišky s dřevnatými šupinami'),
    ],
    parts: [
      part('paired-needles', t('Paired needles', 'Dvojice jehlic'), t('Blue-green needles grow in pairs.', 'Modrozelené jehlice vyrůstají po dvou.'), 62, 29, 72, 26, 66, 26),
      part('cone', t('Cone', 'Šiška'), t('Small woody cones carry the seeds.', 'Drobné dřevnaté šišky nesou semena.'), 72, 57, 81, 56, 62, 58),
      part('bud', t('Bud', 'Pupen'), t('Resinous buds sit at shoot tips.', 'Pryskyřičné pupeny sedí na koncích výhonů.'), 44, 36, 26, 35, 17, 37),
      part('bark', t('Bark', 'Borka'), t('Upper bark is warm orange and flaky.', 'Horní borka je teple oranžová a šupinatá.'), 82, 84, 63, 82, 56, 82),
    ],
  }),
  readyTree({
    id: 'yew',
    commonName: t('Yew', 'Tis červený'),
    latinName: 'Taxus baccata',
    family: t('Taxaceae', 'tisovité'),
    image: '/twigs/yew.png',
    shortDescription: t(
      'A dark evergreen with flat needles, reddish bark, and soft red arils around the seed.',
      'Tmavý stálezelený strom s plochými jehlicemi, načervenalou borkou a měkkými červenými míšky kolem semen.',
    ),
    habitat: t(
      'Often found in churchyards, old estates, hedges, limestone woods, and ancient sites.',
      'Často se vyskytuje u kostelů, ve starých parcích, živých plotech, vápencových lesích a na starobylých místech.',
    ),
    seasonalClue: t(
      'Red arils appear on female trees in late summer and autumn.',
      'Červené míšky se na samičích stromech objevují koncem léta a na podzim.',
    ),
    recognitionTips: [
      t('Flat dark evergreen needles', 'Ploché tmavé stálezelené jehlice'),
      t('Reddish peeling bark', 'Načervenalá odlupující se borka'),
      t('Red berry-like arils around seeds', 'Červené míšky podobné bobulím kolem semen'),
    ],
    parts: [
      part('needles', t('Needles', 'Jehlice'), t('Flat dark needles line the shoot.', 'Ploché tmavé jehlice lemují výhon.'), 62, 29, 72, 26, 66, 26),
      part('red-aril', t('Red aril', 'Červený míšek'), t('Soft red aril surrounds the seed.', 'Měkký červený míšek obklopuje semeno.'), 72, 57, 81, 56, 62, 58),
      part('bud', t('Bud', 'Pupen'), t('Small buds sit among evergreen needles.', 'Drobné pupeny sedí mezi stálezelenými jehlicemi.'), 44, 36, 26, 35, 17, 37),
      part('bark', t('Bark', 'Borka'), t('Reddish bark peels with age.', 'Načervenalá borka se věkem odlupuje.'), 82, 84, 63, 82, 56, 82),
    ],
  }),
  readyTree({
    id: 'holly',
    commonName: t('Holly', 'Cesmína ostrolistá'),
    latinName: 'Ilex aquifolium',
    family: t('Aquifoliaceae', 'cesmínovité'),
    image: '/twigs/holly.png',
    shortDescription: t(
      'A glossy evergreen with prickly leaves, pale flowers, and bright red winter berries.',
      'Lesklý stálezelený strom s pichlavými listy, světlými květy a jasně červenými zimními plody.',
    ),
    habitat: t(
      'Common in woods, hedges, gardens, parks, and shaded understories.',
      'Běžná v lesích, živých plotech, zahradách, parcích a stinném podrostu.',
    ),
    seasonalClue: t(
      'Red berries brighten female trees in winter when many deciduous trees are bare.',
      'Červené plody rozsvěcují samičí rostliny v zimě, kdy jsou listnaté stromy holé.',
    ),
    recognitionTips: [
      t('Glossy evergreen leaves', 'Lesklé stálezelené listy'),
      t('Spiny lower leaves, often smoother higher up', 'Dolní listy pichlavé, výše často hladší'),
      t('Red berries on female plants', 'Červené plody na samičích rostlinách'),
    ],
    parts: [
      part('spiny-leaf', t('Spiny leaf', 'Pichlavý list'), t('Glossy leaves often have sharp spines.', 'Lesklé listy často nesou ostré trny.'), 62, 29, 72, 26, 66, 26),
      part('berry-flower', t('Berry / flower', 'Plod / květ'), t('Pale flowers can become red berries.', 'Světlé květy se mohou změnit v červené plody.'), 72, 56, 81, 55, 62, 57),
      part('bud', t('Bud', 'Pupen'), t('Tiny buds sit in the leaf axils.', 'Drobné pupeny sedí v úžlabí listů.'), 44, 37, 26, 36, 17, 38),
      part('bark', t('Bark', 'Kůra'), t('Young bark is smooth and pale grey.', 'Mladá kůra je hladká a světle šedá.'), 82, 84, 63, 82, 56, 82),
    ],
  }),
  readyTree({
    id: 'blackthorn',
    commonName: t('Blackthorn', 'Trnka obecná'),
    latinName: 'Prunus spinosa',
    family: t('Rosaceae', 'růžovité'),
    image: '/twigs/blackthorn.png',
    shortDescription: t(
      'A dense thorny tree of hedges, flowering white before leaf burst and later bearing dark sloes.',
      'Hustý trnitý strom živých plotů, který bíle kvete před rašením listů a později nese tmavé trnky.',
    ),
    habitat: t(
      'Frequent in hedgerows, scrub, woodland edges, field margins, and coastal thickets.',
      'Častá v živých plotech, křovinách, lesních lemech, na mezích a v hustých pobřežních porostech.',
    ),
    seasonalClue: t(
      'White blossom appears on bare dark twigs in early spring before the leaves unfold.',
      'Bílé květy se objevují na holých tmavých větvičkách brzy na jaře před listy.',
    ),
    recognitionTips: [
      t('Long sharp thorns', 'Dlouhé ostré trny'),
      t('White flowers before leaves', 'Bílé květy před listy'),
      t('Blue-black sloes with a pale bloom', 'Modročerné trnky se světlým ojíněním'),
    ],
    parts: [
      part('thorn', t('Thorn', 'Trn'), t('Long sharp thorns on dark twigs.', 'Dlouhé ostré trny na tmavých větvičkách.'), 43, 39, 25, 38, 16, 40),
      part('blossom-sloe', t('Blossom / sloe', 'Květ / trnka'), t('White blossom becomes blue-black sloes.', 'Bílé květy se mění v modročerné trnky.'), 72, 56, 81, 55, 62, 57),
      part('leaf', t('Leaf', 'List'), t('Small oval leaves follow the blossom.', 'Drobné oválné listy následují po květech.'), 62, 29, 72, 26, 66, 26),
      part('dark-twig', t('Dark twig', 'Tmavá větvička'), t('Dark thorny twigs give blackthorn its name.', 'Tmavé trnité větvičky daly trnce jméno.'), 50, 48, 60, 47, 58, 47),
    ],
  }),
  readyTree({
    id: 'wild-cherry',
    commonName: t('Wild Cherry', 'Třešeň ptačí'),
    latinName: 'Prunus avium',
    family: t('Rosaceae', 'růžovité'),
    image: '/twigs/wild-cherry.png',
    shortDescription: t(
      'A graceful cherry with shining reddish bark, spring blossom, and small red to black fruits.',
      'Půvabná třešeň s lesklou načervenalou borkou, jarními květy a drobnými červenými až černými plody.',
    ),
    habitat: t(
      'Found in woods, hedges, old orchards, parks, and well-drained countryside.',
      'Roste v lesích, mezích, starých sadech, parcích a na dobře odvodněných stanovištích.',
    ),
    seasonalClue: t(
      'White blossom arrives in spring, followed by hanging cherries in early summer.',
      'Na jaře se objevují bílé květy, začátkem léta pak visící třešně.',
    ),
    recognitionTips: [
      t('Glossy bark with horizontal lenticels', 'Lesklá borka s vodorovnými lenticelami'),
      t('White spring blossom clusters', 'Bílá jarní květenství'),
      t('Oval toothed leaves with glands on the stalk', 'Oválné pilovité listy se žlázkami na řapíku'),
    ],
    parts: [
      part('blossom-cherry', t('Blossom / cherry', 'Květ / třešeň'), t('White blossom becomes small cherries.', 'Bílé květy se mění v drobné třešně.'), 72, 55, 81, 54, 62, 56),
      part('serrated-leaf', t('Serrated leaf', 'Pilovitý list'), t('Oval leaf with fine serrations.', 'Oválný list s jemným pilovitým okrajem.'), 62, 29, 72, 26, 66, 26),
      part('bud', t('Bud', 'Pupen'), t('Buds cluster on short shoots.', 'Pupeny se shlukují na krátkých výhonech.'), 43, 36, 25, 35, 16, 37),
      part('bark-lenticels', t('Bark lenticels', 'Lenticely'), t('Glossy bark shows horizontal lenticels.', 'Lesklá borka má vodorovné lenticely.'), 91, 82, 62, 80, 56, 82),
    ],
  }),
  readyTree({
    id: 'lime',
    commonName: t('Lime', 'Lípa obecná'),
    latinName: 'Tilia × europaea',
    family: t('Malvaceae', 'slézovité'),
    image: '/twigs/lime.png',
    shortDescription: t(
      'A broad urban and estate tree with heart-shaped leaves, fragrant flowers, and pale leafy bracts.',
      'Široký městský a parkový strom se srdčitými listy, vonnými květy a světlými jazykovitými listeny.',
    ),
    habitat: t(
      'Commonly planted in avenues, parks, streets, estates, churchyards, and large gardens.',
      'Často vysazovaná v alejích, parcích, ulicích, u zámků, kostelů a ve velkých zahradách.',
    ),
    seasonalClue: t(
      'Sweetly scented flowers hang from pale bracts in midsummer and attract many insects.',
      'Uprostřed léta visí vonné květy pod světlými listeny a lákají mnoho hmyzu.',
    ),
    recognitionTips: [
      t('Heart-shaped leaves with fine teeth', 'Srdčité listy s jemnými zuby'),
      t('Fragrant yellowish flower clusters', 'Vonné nažloutlé květy'),
      t('Papery bracts attached to fruit stalks', 'Papírovité listeny připojené ke stopkám plodů'),
    ],
    parts: [
      part('heart-shaped-leaf', t('Heart-shaped leaf', 'Srdčitý list'), t('Heart-shaped leaf with fine teeth.', 'Srdčitý list s jemným zubatým okrajem.'), 62, 29, 72, 26, 66, 26),
      part('bract', t('Bract', 'Listen'), t('Pale strap-like bract carries the fruits.', 'Světlý jazykovitý listen nese plody.'), 66, 49, 76, 48, 62, 49),
      part('flowers-fruits', t('Flowers / fruits', 'Květy / plody'), t('Scented flowers become small round fruits.', 'Vonné květy se mění v drobné kulaté plody.'), 72, 57, 81, 56, 62, 58),
      part('bud', t('Bud', 'Pupen'), t('Rounded red-brown buds alternate on twigs.', 'Zaoblené červenohnědé pupeny se střídají na větvičkách.'), 43, 36, 25, 35, 16, 37),
    ],
  }),
  readyTree({
    id: 'sweet-chestnut',
    commonName: t('Sweet Chestnut', 'Kaštanovník jedlý'),
    latinName: 'Castanea sativa',
    family: t('Fagaceae', 'bukovité'),
    image: '/twigs/sweet-chestnut.png',
    shortDescription: t(
      'A stately tree with long toothed leaves, rope-like bark, catkins, and spiny nut cases.',
      'Impozantní strom s dlouhými zubatými listy, provazcovitou borkou, jehnědami a ostnitými obaly plodů.',
    ),
    habitat: t(
      'Found in parks, old estates, plantations, wood pasture, and warmer well-drained sites.',
      'Roste v parcích, starých oborách, výsadbách, lesních pastvinách a na teplejších dobře odvodněných stanovištích.',
    ),
    seasonalClue: t(
      'In autumn, spiny husks split to reveal glossy edible chestnuts.',
      'Na podzim se ostnité obaly otevírají a odhalují lesklé jedlé kaštany.',
    ),
    recognitionTips: [
      t('Long lance-shaped leaves with strong teeth', 'Dlouhé kopinaté listy s výraznými zuby'),
      t('Creamy catkins in summer', 'Krémové jehnědy v létě'),
      t('Very spiny husks around glossy nuts', 'Velmi ostnité obaly kolem lesklých ořechů'),
    ],
    parts: [
      part('serrated-leaf', t('Serrated leaf', 'Zubatý list'), t('Long narrow leaf with strong teeth.', 'Dlouhý úzký list s výraznými zuby.'), 62, 29, 72, 26, 66, 26),
      part('catkin', t('Catkin', 'Jehněda'), t('Creamy catkins hang in summer.', 'Krémové jehnědy visí v létě.'), 44, 37, 26, 36, 17, 38),
      part('spiky-burr', t('Spiky burr', 'Ostnitý obal'), t('Spiky burrs hold the glossy nuts.', 'Ostnité obaly ukrývají lesklé plody.'), 72, 58, 81, 57, 62, 59),
      part('bark', t('Bark', 'Borka'), t('Old bark becomes deeply rope-like.', 'Stará borka je hluboce provazcovitá.'), 82, 84, 63, 82, 56, 82),
    ],
  }),
]
