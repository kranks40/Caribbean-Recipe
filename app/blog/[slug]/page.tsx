import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { format } from 'date-fns'

interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  author: string
  date: string
  readTime: string
  tags: string[]
  category: string
}

const posts: Record<string, BlogPost> = {
  'history-of-jerk': {
    slug: 'history-of-jerk',
    title: 'The History of Jerk: From Maroon Communities to Global Phenomenon',
    excerpt: 'How a preservation technique born of necessity became Jamaica\'s most famous culinary export. A story of resistance, ingenuity, and flavor.',
    image: '/images/blog/jerk-history.svg',
    author: 'Caribbean Spice & Spirit',
    date: '2024-11-15',
    readTime: '8 min read',
    tags: ['History', 'Jamaican', 'Culture'],
    category: 'Food History',
    content: `
      <p class="lead">Long before jerk chicken appeared on menus from London to Tokyo, it was a survival strategy. The story of jerk is the story of the Maroons — enslaved Africans who escaped Spanish and British plantations and formed free communities in Jamaica's mountainous interior.</p>

      <h2>The Origins: Preservation as Resistance</h2>
      <p>The word "jerk" likely comes from the Spanish <em>charqui</em>, meaning dried meat (the same root as "jerky"). But the technique the Maroons developed was uniquely their own. They needed to preserve wild boar and other game without refrigeration, and they needed to cook without smoke giving away their hidden settlements.</p>

      <p>The solution: a paste of allspice (pimento), scotch bonnet peppers, thyme, and other aromatics, rubbed into meat and slow-cooked over a smokeless fire of pimento wood in underground pits. The allspice acted as a preservative; the pepper created an inhospitable environment for bacteria; the pit trapped smoke and heat.</p>

      <h2>The Maroon Communities</h2>
      <p>By the early 18th century, Maroon communities like Nanny Town and Accompong had developed sophisticated culinary traditions. Women were the primary keepers of jerk knowledge, passing marinade recipes and pit techniques down through generations. Each family had its own blend — some heavier on thyme, others on allspice, some with added cinnamon or nutmeg.</p>

      <blockquote>
        "Jerk wasn't just food. It was freedom on a plate. Every bite reminded them: we feed ourselves, we preserve our own, we survive on our own terms."
      </blockquote>

      <h2>From Pit to Pan: The Evolution</h2>
      <p>After the Maroon treaties with the British (1739-1740), jerk began moving from hidden mountain pits to more accessible cooking methods. The oil drum grill — a 20th-century innovation — democratized jerk. Cut in half lengthwise, fitted with grates, and fired with charcoal and pimento wood, the "jerk pan" brought the technique to roadsides across Jamaica.</p>

      <p>By the 1960s and 70s, jerk stands were fixtures of Jamaican nightlife. Boston Bay in Portland became the jerk capital, its famous stands drawing locals and tourists alike. The marinade evolved too — soy sauce and brown sugar (post-colonial additions) balanced the heat and added caramelization.</p>

      <h2>Global Spread</h2>
      <p>The Jamaican diaspora carried jerk to London, New York, Toronto, and Miami. In the 1980s and 90s, Caribbean restaurants introduced it to wider audiences. By the 2000s, jerk seasoning appeared in supermarkets worldwide — though purists argue the jarred version captures only a shadow of the real thing.</p>

      <h2>What Makes It Authentic</h2>
      <ul>
        <li><strong>Pimento wood</strong> — the smoke is non-negotiable. Bay leaves or hickory are the closest substitutes.</li>
        <li><strong>Scotch bonnet peppers</strong> — habaneros work in a pinch, but the floral-fruity note of scotch bonnet is distinctive.</li>
        <li><strong>Fresh thyme</strong> — dried loses the bright, piney quality essential to the marinade.</li>
        <li><strong>Allspice berries, freshly ground</strong> — pre-ground loses volatile oils rapidly.</li>
        <li><strong>Time</strong> — 24-hour minimum marination. Overnight is not optional.</li>
      </ul>

      <h2>Jerk Today</h2>
      <p>Modern jerk walks a line between tradition and adaptation. Some pits in Boston Bay still cook the old way. Others use gas-fired rotisseries. The best jerk stands — whether in Portland or Peckham — understand that the soul of jerk isn't in any single ingredient, but in the patience and intention behind it.</p>

      <p>When you make jerk at home, you're not just cooking chicken. You're participating in a 300-year tradition of ingenuity, resistance, and community. That's the real flavor.</p>
    `,
  },
  'scotch-bonnet-guide': {
    slug: 'scotch-bonnet-guide',
    title: 'Scotch Bonnet Peppers: A Complete Guide to the Caribbean\'s Favorite Heat',
    excerpt: 'Everything you need to know about selecting, handling, and cooking with scotch bonnets. Plus: what to substitute when you can\'t find them.',
    image: '/images/blog/scotch-bonnet.svg',
    author: 'Caribbean Spice & Spirit',
    date: '2024-10-22',
    readTime: '6 min read',
    tags: ['Ingredients', 'Technique', 'Spicy'],
    category: 'Ingredient Guide',
    content: `
      <p class="lead">If Caribbean cooking has a signature flavor, it's not a spice — it's a pepper. The scotch bonnet (<em>Capsicum chinense</em>) is the soul of jerk, the fire in pepper sauce, the hidden heat in callaloo. Understanding this pepper is understanding Caribbean food.</p>

      <h2>What Makes It Special</h2>
      <p>Scotch bonnets rate 100,000–350,000 Scoville units — similar to habaneros. But heat isn't the point. The magic is in the <em>flavor</em>: fruity, floral, almost apricot-like, with a sweetness that balances the fire. That complexity is why a dash of pepper sauce transforms a dish rather than just burning it.</p>

      <p>The name comes from the pepper's resemblance to a tam o'shanter (a Scottish bonnet). In Trinidad they're "bonnet peppers"; in Guyana, "ball of fire"; in Haiti, "piment bouc." Same pepper, many names.</p>

      <h2>Selecting & Storing</h2>
      <ul>
        <li><strong>Look for:</strong> Glossy, firm skin; vibrant color (red, yellow, orange, or chocolate brown); green stem still attached.</li>
        <li><strong>Avoid:</strong> Wrinkled skin, soft spots, mold at the stem.</li>
        <li><strong>Store:</strong> Refrigerate in a paper bag (plastic traps moisture → mold). Keeps 2–3 weeks. Freeze whole for 6+ months — no need to thaw before using.</li>
      </ul>

      <h2>Handling Safely</h2>
      <p><strong>Wear gloves.</strong> Capsaicin binds to skin and transfers to everything you touch — eyes, face, other food. If you skip gloves, wash hands with dish soap and cold water immediately after, then rub with oil (capsaicin is oil-soluble), then wash again.</p>

      <p><strong>Remove seeds and membranes</strong> for less heat (that's where 80% of capsaicin lives). Keep them for full fire. The flavor is in the flesh either way.</p>

      <h2>Cooking Techniques</h2>

      <h3>Whole (for steeping)</h3>
      <p>Drop a whole pepper into soups, stews, or rice pots. It infuses flavor and gentle heat without dispersing seeds. <em>Remove before serving</em> — a whole scotch bonnet is a surprise nobody wants.</p>

      <h3>Minced (for marinades & sauces)</h3>
      <p>Fine mince distributes heat evenly. Essential for jerk marinade, pepper sauce, and seasoning pastes. Blend with aromatics (onion, garlic, thyme) to make a "green seasoning" base.</p>

      <h3>Charred (for depth)</h3>
      <p>Blacken whole peppers over open flame or under broiler. Steam in a bowl 5 minutes, peel, remove stem/seeds. The smoky-sweet flesh makes incredible pepper sauce or chutney.</p>

      <h2>The Substitution Hierarchy</h2>
      <table>
        <thead>
          <tr><th>Substitute</th><th>Heat Match</th><th>Flavor Match</th><th>Notes</th></tr>
        </thead>
        <tbody>
          <tr><td>Habanero</td><td>★★★★★</td><td>★★★☆☆</td><td>Closest heat; less floral, more citrus</td></tr>
          <tr><td>Scotch bonnet hot sauce</td><td>★★★★☆</td><td>★★★★☆</td><td>Convenient; check ingredients for fillers</td></tr>
          <tr><td>Frozen scotch bonnets</td><td>★★★★★</td><td>★★★★★</td><td>Best option — many Caribbean markets sell frozen</td></tr>
          <tr><td>Jalapeño + pinch cayenne</td><td>★★☆☆☆</td><td>★☆☆☆☆</td><td>Emergency only; lacks complexity</td></tr>
          <tr><td>Peri-peri (African bird's eye)</td><td>★★★★☆</td><td>★★★☆☆</td><td>Different fruit note; works in marinades</td></tr>
        </tbody>
      </table>

      <h2>Building Your Pepper Sauce</h2>
      <p>Every Caribbean household has its recipe. The template:</p>
      <ul>
        <li>10–15 scotch bonnets (adjust for heat tolerance)</li>
        <li>1 cup vinegar (white or apple cider)</li>
        <li>1/2 cup water</li>
        <li>6 cloves garlic</li>
        <li>1 onion, quartered</li>
        <li>1 tbsp mustard seeds</li>
        <li>1 tsp salt</li>
        <li>Optional: mango, papaya, or carrot for sweetness/body</li>
      </ul>
      <p>Blend everything smooth. Simmer 15 minutes. Bottle hot in sterilized jars. Keeps 6+ months refrigerated. The flavor deepens over weeks.</p>

      <h2>Respect the Pepper</h2>
      <p>A scotch bonnet isn't a dare. It's an ingredient with history — brought from the Amazon by Indigenous peoples, carried through the Caribbean by the Arawak and Carib, adopted and adapted by African and Indian cooks. When you cook with it, you're tasting 500 years of migration and adaptation in a single bite.</p>

      <p>Start small. Taste as you go. And always, <em>always</em> wear gloves.</p>
    `,
  },
  'rum-cake-tradition': {
    slug: 'rum-cake-tradition',
    title: 'Why Every Caribbean Family Has a Rum Cake Recipe (And Why They\'re All Different)',
    excerpt: 'The Christmas cake that\'s more than dessert — it\'s a family heirloom. We explore the variations across islands and generations.',
    image: '/images/blog/rum-cake-tradition.svg',
    author: 'Caribbean Spice & Spirit',
    date: '2024-10-01',
    readTime: '7 min read',
    tags: ['Holiday', 'Tradition', 'Dessert'],
    category: 'Culture',
    content: `
      <p class="lead">Ask a Caribbean person about their family's black cake recipe, and you'll get a story, not just ingredients. "My grandmother soaked fruit for a year." "We use Wray & Nephew, nothing else." "My aunt burns the sugar until it almost catches fire." Each detail is a chapter in a family history.</p>

      <h2>The Common Thread</h2>
      <p>Every version shares DNA: dried fruit soaked in rum (and often cherry brandy or port), burnt sugar for color ("browning"), warm spices, and a slow, low bake. But the variations — <em>those</em> are where identity lives.</p>

      <h2>Island by Island</h2>

      <h3>Jamaica: Rich, Dark, Boozy</h3>
      <p>Jamaican black cake is dense, almost fudge-like. High fruit-to-flour ratio. Browning made from scratch (never bottled). Wray & Nephew White Overproof Rum is the gold standard — 63% ABV cuts the sweetness. Often includes rose water or vanilla essence. Served in thin slices with a glass of sorrel.</p>

      <h3>Trinidad: Lighter, More Spiced</h3>
      <p>Trini black cake (often called "fruit cake") uses more spices — cinnamon, nutmeg, mace, clove, allspice — and sometimes Angostura bitters (made in Trinidad). The fruit is often chopped finer. Butter cake base rather than pound cake texture. Eaten year-round, not just Christmas.</p>

      <h3>Barbados: The "Great Cake"</h3>
      <p>Bajan great cake is a production. Multiple tins. Fruit soaked 6+ months. Often includes citrus peel (lime, orange) and nuts. The browning is darker, almost black. Traditionally baked in a "copper" (heavy iron pot) over coals. Given as gifts — receiving one means you're family.</p>

      <h3>Guyana: Black Cake with a Twist</h3>
      <p>Guyanese black cake often includes local cherries (not maraschino — the real West Indian cherry), and sometimes a splash of cashew wine or local rum (El Dorado 15-year). Texture tends toward moist and crumbly rather than dense.</p>

      <h2>The Family Variations</h2>
      <p>Beyond geography, every family has its non-negotiables:</p>
      <ul>
        <li><strong>Soaking time:</strong> 2 weeks (impatient) to 2 years (obsessive). Longer = deeper flavor, softer fruit.</li>
        <li><strong>Rum choice:</strong> White overproof, dark aged, spiced, or a blend. Some families use the same bottle for decades.</li>
        <li><strong>Browning:</strong> Homemade (sugar burned to precise amber) vs. store-bought. Homemade wins on flavor; store-bought wins on consistency.</li>
        <li><strong>Nuts:</strong> Walnuts, pecans, almonds, or none. Toasted or raw. Chopped fine or halved.</li>
        <li><strong>Feeding schedule:</strong> Weekly rum brushings from bake day to Christmas. Some families "feed" monthly all year.</li>
        <li><strong>Pan prep:</strong> Double parchment + brown paper + string (traditional) vs. modern non-stick spray.</li>
      </ul>

      <h2>More Than Dessert</h2>
      <p>Black cake is the only dish that appears at every major Caribbean celebration: Christmas, weddings, christenings, funerals, housewarmings. A slice wrapped in foil and tucked into a visitor's bag says "take this piece of home with you."</p>

      <p>The cake also carries grief. In many families, the recipe dies with the matriarch who held it. Others photocopy stained index cards and distribute them like sacred texts. Teaching a daughter or niece to make black cake is a rite of passage — "now you can feed the family."</p>

      <h2>Our Recipe Philosophy</h2>
      <p>We believe the "best" black cake is the one your family makes. But if you're starting your own tradition, our recipe (linked below) is a solid foundation: balanced spices, proper fruit ratio, clear feeding instructions. Make it once. Take notes. Adjust next year. In a decade, it'll be <em>your</em> family recipe.</p>

      <p>And when someone asks for your secret? Smile and say: "Time. Good rum. And patience." That's the only honest answer.</p>
    `,
  },
  'roti-vs-paratha': {
    slug: 'roti-vs-paratha',
    title: 'Roti, Paratha, Buss-Up-Shut: Understanding Caribbean Flatbreads',
    excerpt: 'They look similar but taste completely different. A breakdown of the flatbreads you\'ll find across the Caribbean and how to tell them apart.',
    image: '/images/blog/roti-types.svg',
    author: 'Caribbean Spice & Spirit',
    date: '2024-09-18',
    readTime: '5 min read',
    tags: ['Technique', 'Trinidadian', 'Street Food'],
    category: 'Technique',
    content: `
      <p class="lead">Walk into a Trinidadian roti shop and you'll see a menu: "Dhalpuri," "Paratha," "Buss-up-shut," "Sada." They're all flatbreads. They're all cooked on a tawa. But order the wrong one with your curry goat, and you'll know immediately — each has a distinct texture, technique, and purpose.</p>

      <h2>The Family Tree</h2>
      <p>All Caribbean flatbreads trace back to Indian immigrants who arrived as indentured laborers (1845–1917). They brought chapati, paratha, and puri techniques. Over generations, these adapted to local flours, fats, and fillings — becoming distinctly Caribbean.</p>

      <h2>Sada Roti — The Daily Bread</h2>
      <p><strong>Ingredients:</strong> Flour, baking powder, salt, water, oil.</p>
      <p><strong>Method:</strong> Simple dough, divided into balls, rolled thin, cooked on dry tawa until puffed and spotted.</p>
      <p><strong>Texture:</strong> Soft, pliable, slightly chewy. Like a thicker tortilla.</p>
      <p><strong>Best for:</strong> Breakfast with tomato choka, baigan choka (smoked eggplant), or cheese. The everyday roti — no filling, no layers, just honest bread.</p>

      <h2>Dhalpuri — The Stuffed Masterpiece</h2>
      <p><strong>Ingredients:</strong> Sada dough + filling of ground split peas (dhal), cumin, garlic, pepper, turmeric.</p>
      <p><strong>Method:</strong> Dough rolled, filling placed in center, edges sealed, re-rolled gently (distributing filling evenly), cooked on oiled tawa.</p>
      <p><strong>Texture:</strong> Thin, tender, with flavorful flecks throughout. The filling should be dry enough not to leak, moist enough to taste.</p>
      <p><strong>Best for:</strong> Wrapping curried meats, channa, pumpkin. The gold standard for "roti skin" in Trinidad.</p>

      <h2>Paratha (Oil Roti) — The Flaky One</h2>
      <p><strong>Ingredients:</strong> Flour, baking powder, salt, water, <em>lots of oil/ghee</em>.</p>
      <p><strong>Method:</strong> Dough rolled, brushed heavily with oil, folded/rolled into a coil, rested, re-rolled, cooked on oiled tawa with more oil basting.</p>
      <p><strong>Texture:</strong> Distinct flaky layers that separate when torn. Crisp exterior, tender interior. Rich, buttery.</p>
      <p><strong>Best for:</strong> Eating plain with tea, or with light curries (channa, aloo). Too rich for heavy meat curries.</p>

      <h2>Buss-Up-Shut — The "Torn Up Shirt"</h2>
      <p><strong>Ingredients:</strong> Same as paratha.</p>
      <p><strong>Method:</strong> Paratha cooked on tawa, then <em>beaten</em> with two wooden spoons (dabla) while hot — shredding it into flaky, buttery strands.</p>
      <p><strong>Texture:</strong> Irregular shards, maximum surface area for sauce absorption. The name comes from the resemblance to a torn shirt ("bust up shirt").</p>
      <p><strong>Best for:</strong> Sopping up thin, flavorful gravies — especially dhal, pumpkin talkari, or mango chutney. Not for wrapping.</p>

      <h2>Puri — The Puffed One</h2>
      <p><strong>Ingredients:</strong> Flour, salt, water, oil for frying.</p>
      <p><strong>Method:</strong> Small dough balls rolled thin, deep-fried until they balloon into hollow spheres.</p>
      <p><strong>Texture:</strong> Crisp, airy, hollow. Shatters at first bite.</p>
      <p><strong>Best for:</strong> Special occasions, religious offerings, or with sweet fillings (halwa, shira). Not an everyday bread.</p>

      <h2>How to Tell Them Apart (Visual Guide)</h2>
      <table>
        <thead>
          <tr><th>Type</th><th>Surface</th><th>Cross-Section</th><th>Tear Test</th></tr>
        </thead>
        <tbody>
          <tr><td>Sada</td><td>Smooth, pale spots</td><td>Uniform, no layers</td><td>Stretches, doesn't flake</td></tr>
          <tr><td>Dhalpuri</td><td>Speckled (filling shows)</td><td>Even flecks throughout</td><td>Tears cleanly</td></tr>
          <tr><td>Paratha</td><td>Oily sheen, layered</td><td>Distinct flaky layers</td><td>Peels in sheets</td></tr>
          <tr><td>Buss-Up-Shut</td><td>Shredded, buttery</td><td>Irregular strands</td><td>Already "torn"</td></tr>
          <tr><td>Puri</td><td>Golden, blistered</td><td>Hollow center</td><td>Shatters</td></tr>
        </tbody>
      </table>

      <h2>What to Order With What</h2>
      <ul>
        <li><strong>Curry goat/chicken/duck:</strong> Dhalpuri (wraps cleanly, stands up to thick gravy)</li>
        <li><strong>Channa & aloo:</strong> Paratha or Buss-up-shut</li>
        <li><strong>Pumpkin talkari:</strong> Buss-up-shut (maximum sauce capture)</li>
        <li><strong>Baigan choka / tomato choka:</strong> Sada (lets the choka shine)</li>
        <li><strong>Breakfast with cheese:</strong> Sada or Paratha</li>
      </ul>

      <h2>The Unifying Thread</h2>
      <p>Every type is made on a tawa — the concave cast-iron griddle that's the heart of the Indo-Caribbean kitchen. The tawa distributes heat evenly, creates the characteristic spotted surface, and imparts a subtle iron-mineral note. No tawa? A heavy cast-iron skillet works. But the rhythm — the flip, the press, the baste — that takes practice.</p>

      <p>Next time you're at a roti shop, ask for "one of each" (they'll know what you mean). Taste them side by side. The differences aren't subtle — they're the language of a cuisine that turned survival into art.</p>
    `,
  },
  'callaloo-varieties': {
    slug: 'callaloo-varieties',
    title: 'Callaloo Confusion: Amaranth, Taro, Spinach — What\'s Actually in the Pot?',
    excerpt: 'The leafy green that causes the most debate in Caribbean cooking. We settle the score on what callaloo really is, island by island.',
    image: '/images/blog/callaloo-varieties.svg',
    author: 'Caribbean Spice & Spirit',
    date: '2024-08-30',
    readTime: '6 min read',
    tags: ['Ingredients', 'Trinidadian', 'Jamaican'],
    category: 'Ingredient Guide',
    content: `
      <p class="lead">"That's not callaloo, that's spinach." "Callaloo IS amaranth." "In Jamaica we use the taro leaves." Three Caribbean cooks, three different plants, all called callaloo. The confusion is real, and it matters — each green brings different texture, flavor, and cooking behavior to the pot.</p>

      <h2>The Botanical Reality</h2>
      <p>"Callaloo" is a <em>dish name</em>, not a plant name. The word comes from West African languages (likely Twi or Fante) for a leafy stew. Enslaved Africans brought the concept; the Caribbean provided different leaves. Each island adapted.</p>

      <h2>By Island: What Goes in the Pot</h2>

      <h3>Trinidad & Tobago: Amaranth (Amaranthus viridis/spinosus)</h3>
      <p><strong>Local name:</strong> Callaloo bush, bhaji.</p>
      <p><strong>Characteristics:</strong> Tender leaves, thin stems, mild earthy flavor, slight mucilage (slippery texture when cooked) — this thickens the stew naturally.</p>
      <p><strong>Prep:</strong> Stems peeled if mature; leaves and tender stems chopped together.</p>
      <p><strong>Traditional dish:</strong> Callaloo with okra, coconut milk, crab — blended smooth with a swizzle stick.</p>

      <h3>Jamaica: Taro Leaves (Colocasia esculenta)</h3>
      <p><strong>Local name:</strong> Callaloo, dasheen leaves.</p>
      <p><strong>Characteristics:</strong> Large heart-shaped leaves, thick stems, more fibrous, distinct "green" flavor. MUST be cooked thoroughly — raw taro contains calcium oxalate crystals that irritate throat and skin.</p>
      <p><strong>Prep:</strong> Stems peeled (essential), leaves stripped, washed multiple times. Long simmer (30+ min) to break down fibers and neutralize oxalates.</p>
      <p><strong>Traditional dish:</strong> Callaloo with saltfish, tomato, onion, scotch bonnet — chunky, not blended.</p>

      <h3>Guyana & Suriname: Amaranth + Spinach Mix</h3>
      <p>Often a blend of amaranth (for texture/thickening) and spinach (for color/tenderness). Sometimes includes water spinach (kangkong) or cassava leaves.</p>

      <h3>Haiti: Lalo (Jute Leaves — Corchorus olitorius)</h3>
      <p><strong>Different dish, same family:</strong> Lalo uses jute leaves, which create extreme mucilage — the stew becomes almost gelatinous. Cooked with beef, crab, or smoked herring. Served with white rice and beans.</p>

      <h3>Rest of the Caribbean: Whatever's Growing</h3>
      <p>St. Lucia, Dominica, Grenada: mostly amaranth. Barbados: amaranth or spinach. U.S./UK diaspora: often spinach or kale blend (availability-driven).</p>

      <h2>Comparison Table</h2>
      <table>
        <thead>
          <tr><th>Green</th><th>Botanical</th><th>Texture Cooked</th><th>Flavor</th><th>Oxalate Risk</th><th>Thickening Power</th></tr>
        </thead>
        <tbody>
          <tr><td>Amaranth</td><td>Amaranthus spp.</td><td>Tender, slightly slippery</td><td>Mild, earthy</td><td>Low</td><td>High (natural mucilage)</td></tr>
          <tr><td>Taro/Dasheen</td><td>Colocasia esculenta</td><td>Fibrous, holds shape</td><td>Distinct, "green"</td><td><strong>High — must cook long</strong></td><td>Medium</td></tr>
          <tr><td>Spinach</td><td>Spinacia oleracea</td><td>Silky, collapses</td><td>Mineral, sweet</td><td>Medium</td><td>Low</td></tr>
          <tr><td>Jute (Lalo)</td><td>Corchorus olitorius</td><td>Very slippery/gelatinous</td><td>Mild, herbal</td><td>Low</td><td><strong>Very High</strong></td></tr>
          <tr><td>Water Spinach</td><td>Ipomoea aquatica</td><td>Crunchy stems, tender leaves</td><td>Mild, hollow stems</td><td>Low</td><td>Medium</td></tr>
        </tbody>
      </table>

      <h2>Substitution Guide</h2>
      <ul>
        <li><strong>Trini-style callaloo (amaranth) →</strong> Spinach + 1/2 cup okra (for mucilage/thickening)</li>
        <li><strong>Jamaican callaloo (taro) →</strong> Kale (stems removed, long cook) or collard greens</li>
        <li><strong>Lalo (jute) →</strong> Spinach + 1 cup okra + 1 tbsp filé powder (sassafras) for texture</li>
        <li><strong>Any callaloo →</strong> Frozen chopped callaloo (Caribbean markets) — usually amaranth</li>
      </ul>

      <h2>Why It Matters</h2>
      <p>Using spinach in a Trini callaloo gives you green soup — no body, no silkiness. Using amaranth in Jamaican callaloo gives you mush — no texture contrast with the saltfish. The green <em>is</em> the dish.</p>

      <p>If you're cooking someone else's recipe, ask: "What green do you use?" If you're writing a recipe, specify: "1 lb amaranth callaloo (Trinidadian style)" or "1 lb dasheen leaves (Jamaican style)." The ambiguity serves no one.</p>

      <h2>Finding It</h2>
      <ul>
        <li><strong>Caribbean/Asian/Latin markets:</strong> Fresh bunches (amaranth, taro, water spinach)</li>
        <li><strong>Frozen section:</strong> "Callaloo" or "bhaji" — usually amaranth</li>
        <li><strong>Grow your own:</strong> Amaranth grows fast in containers, heat-tolerant, cut-and-come-again</li>
        <li><strong>Last resort:</strong> Spinach + okra (for Trini style); kale (for Jamaican style)</li>
      </ul>

      <p>The next time someone corrects your callaloo, ask which island they're from. Then you'll both be right.</p>
    `,
  },
  'pimento-wood-alternatives': {
    slug: 'pimento-wood-alternatives',
    title: 'No Pimento Wood? No Problem: Smoking Jerk at Home',
    excerpt: 'Authentic jerk needs pimento wood, but most of us don\'t have a pimento tree in the backyard. Here are the best alternatives that actually work.',
    image: '/images/blog/pimento-alternatives.svg',
    author: 'Caribbean Spice & Spirit',
    date: '2024-08-12',
    readTime: '5 min read',
    tags: ['Technique', 'Jamaican', 'Grilling'],
    category: 'Technique',
    content: `
      <p class="lead">Ask a Jamaican pitmaster what makes jerk <em>jerk</em>, and they'll say: the wood. Pimento (allspice) wood — <em>Pimenta dioica</em> — burns clean, hot, and releases aromatic oils that penetrate meat with a flavor no jarred seasoning can replicate. But outside Jamaica, pimento wood is nearly impossible to find. So what's a home cook to do?</p>

      <h2>Why Pimento Wood Is Special</h2>
      <p>The allspice tree produces berries (the spice), leaves (for tea/steam), and wood. The wood contains the same volatile oils — eugenol, cineole, caryophyllene — that give allspice its warm, clove-cinnamon-nutmeg profile. When burned, these oils vaporize and condense on meat. It's not just smoke flavor; it's <em>allspice smoke</em> flavor.</p>

      <h2>The Alternatives, Ranked</h2>

      <h3>1. Bay Leaves (Fresh or Dried) — Best Accessible Option</h3>
      <p><strong>Why:</strong> Bay (<em>Laurus nobilis</em>) shares eugenol and cineole with allspice. Fresh bay branches burn similarly — aromatic, clean, slightly sweet.</p>
      <p><strong>How:</strong> Soak fresh branches 30 min. Layer on coals. For gas grill: foil packet with holes, placed on flavorizer bars. Replace every 20 min.</p>
      <p><strong>Bonus:</strong> Bay leaves in the marinade double the effect.</p>

      <h3>2. Allspice Berry Smoke Packets</h3>
      <p><strong>Why:</strong> Direct source of the oils. Whole berries smolder and release pure allspice aroma.</p>
      <p><strong>How:</strong> 1/2 cup whole allspice berries + 1 cup water in foil packet. Poke holes. Place on coals/flavorizer bars. Add fresh berries every 30 min.</p>
      <p><strong>Pro tip:</strong> Lightly crush berries first — more surface area = more smoke.</p>

      <h3>3. Fruit Woods: Apple, Cherry, Peach</h3>
      <p><strong>Why:</strong> Clean, sweet smoke that won't fight the marinade. Apple is the most neutral; cherry adds subtle fruit note; peach is delicate.</p>
      <p><strong>How:</strong> Standard chunks/chips. Soak 30 min for chips, no soak needed for chunks.</p>
      <p><strong>Best for:</strong> Long, low cooks (indirect heat phase).</p>

      <h3>4. Hickory — Use With Restraint</h3>
      <p><strong>Why:</strong> Strong, bacon-like smoke. Can overpower jerk's delicate spice balance.</p>
      <p><strong>How:</strong> Mix 1:3 with apple/cherry. Or use only during first 15 min of direct-heat sear.</p>
      <p><strong>Warning:</strong> Pure hickory makes jerk taste like American BBQ. Not the goal.</p>

      <h3>5. Citrus Woods (Orange, Lemon, Lime)</h3>
      <p><strong>Why:</strong> Bright, floral smoke notes that complement the lime/orange in marinade.</p>
      <p><strong>How:</strong> Hard to find as chunks. Use dried citrus peels in foil packet with wood chips.</p>

      <h3>What NOT to Use</h3>
      <ul>
        <li><strong>Mesquite:</strong> Too aggressive, bitter, Western BBQ profile</li>
        <li><strong>Oak:</strong> Too tannic, drying</li>
        <li><strong>Pine/cedar/resinous woods:</strong> Toxic when burned</li>
        <li><strong>Liquid smoke:</strong> One-note, chemical taste — detectable immediately</li>
      </ul>

      <h2>The Two-Zone Method (Works With Any Wood)</h2>
      <ol>
        <li><strong>Direct heat (400–450°F):</strong> Sear 3–4 min/side for char. Wood smoke here is bonus.</li>
        <li><strong>Indirect heat (300–325°F):</strong> Cover, cook to 165°F internal. This is where smoke penetration happens — 25–35 min.</li>
        <li><strong>Baste:</strong> Last 10 min, brush with reserved (boiled) marinade.</li>
      </ol>

      <h2>Equipment Hacks</h2>
      <table>
        <thead>
          <tr><th>Grill Type</th><th>Wood Delivery</th></tr>
        </thead>
        <tbody>
          <tr><td>Charcoal kettle</td><td>Chunks on coals; bay branches on top</td></tr>
          <tr><td>Gas grill</td><td>Foil packet on flavorizer bars / smoker box</td></tr>
          <tr><td>Pellet grill</td><td>Fruit wood pellets + bay foil packet on grate</td></tr>
          <tr><td>Oven + broiler</td><td>Bay leaves on foil on rack below meat; broil finish</td></tr>
          <tr><td>Stovetop grill pan</td><td>Bay leaves in separate pan, tent both with foil</td></tr>
        </tbody>
      </table>

      <h2>The Marinade Does Heavy Lifting</h2>
      <p>Here's the truth: a great jerk marinade (fresh allspice berries, scotch bonnet, thyme, garlic, ginger, scallions, soy, vinegar, brown sugar) gets you 80% of the way. The wood is the final 20% — the difference between "excellent" and "transcendent."</p>

      <p>If you have bay leaves or allspice berries, use them. If you don't, make the marinade anyway. Grill over plain charcoal. You'll still eat better jerk than 99% of restaurants serve.</p>

      <h2>One Final Trick</h2>
      <p>Toast 2 tbsp whole allspice berries in a dry pan until fragrant. Crush lightly. Sprinkle over chicken <em>after</em> grilling, along with fresh thyme leaves and a squeeze of lime. The raw aromatic hit bridges the gap between wood-smoked and not.</p>

      <p>Jerk is adaptable. That's how it survived 300 years. The wood matters — but the cook matters more.</p>
    `,
  },
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = posts[slug]
  if (!post) return { title: 'Post Not Found' }
  return {
    title: `${post.title} | Caribbean Spice & Spirit`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  }
}

export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }))
}

function RelatedPosts({ currentSlug }: { currentSlug: string }) {
  const otherSlugs = Object.keys(posts).filter((s) => s !== currentSlug).slice(0, 3)
  return (
    <aside className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
      <h2 className="font-display text-2xl mb-6">More Stories</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {otherSlugs.map((slug) => {
          const post = posts[slug]
          return (
            <Link key={slug} href={`/blog/${slug}`} className="card group p-0 overflow-hidden">
              <img src={post.image} alt={post.title} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="p-4">
                <span className="tag tag-teal mb-2">{post.category}</span>
                <h3 className="font-display text-lg group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">{post.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">{post.readTime}</p>
              </div>
            </Link>
          )
        })}
      </div>
    </aside>
  )
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = posts[slug]
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: { '@type': 'Person', name: post.author },
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://caribbeanspiceandspirit.com/blog/${slug}` },
    publisher: { '@type': 'Organization', name: 'Caribbean Spice & Spirit' },
  }

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <header className="relative py-20 md:py-32 bg-gray-900" aria-labelledby="post-title">
        <div className="absolute inset-0">
          <img src={post.image} alt="" className="w-full h-full object-cover opacity-30" />
        </div>
        <div className="relative container">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 text-sm font-medium text-white bg-teal-600 rounded-full mb-4">{post.category}</span>
            <h1 id="post-title" className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-4 leading-tight">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-white/80 mb-6">
              <span>{post.author}</span>
              <span className="flex items-center gap-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                {post.readTime}
              </span>
              <span>{format(new Date(post.date), 'MMMM d, yyyy')}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="tag tag-amber">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main id="main-content" className="container py-12">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-lg dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </main>

      <RelatedPosts currentSlug={slug} />
    </article>
  )
}