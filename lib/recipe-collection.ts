import type { Recipe } from './recipes'

// Home-kitchen adaptations. Regional links provide culinary background.
const sources: Record<string, string> = {
  "Grenadian": "https://grenadanationaltrust.org/wp-content/uploads/2023/06/ICH-Resource-Guide_Reader-Spreads.pdf",
  "Jamaican": "https://www.visitjamaica.com/discover-jamaica/cuisine/jamaican-food/",
  "Trinidadian": "https://visittrinidad.tt/blog/10-places-to-eat-for-a-unique-local-experience/",
  "Barbadian": "https://www.visitbarbados.org/top-ten-things-to-taste-in-barbados",
  "Haitian": "https://www.caribbeangreenliving.com/haitian-cuisine-bold-flavors-unique-dishes/",
  "Puerto Rican": "https://www.discoverpuertorico.com/article/guide-to-traditional-puerto-rican-food",
  "Cuban": "https://www.cuba.travel/destinos/la-habana/restaurantes-de-la-habana",
  "Dominican": "https://legacy.discoverdominica.com/en/posts/42/a-taste-of-the-island-dominicas-delicious-culinary-experiences",
  "Pan-Caribbean": ""
}
const illustrated = new Set(["jerk-chicken","callaloo","rum-cake","roti","rice-and-peas","doubles","ackee-saltfish","brown-stew-oxtail","curry-goat","mofongo","soup-joumou","macaroni-pie"])
const entries: string[][] = [
  ...[
  [
    "grenadian-oil-down",
    "Grenadian Oil Down",
    "Grenadian",
    "1 hr 30 min",
    "6",
    "Dinner,Stew",
    "Breadfruit, vegetables and seasoned chicken simmered in coconut milk.",
    "1|each|small breadfruit, peeled and cubed;2|each|green bananas, peeled;1|lb|boneless chicken thighs;1|each|carrot, sliced;2|cups|spinach;2|cups|coconut milk;1|each|onion, chopped;3|cloves|garlic;0.5|tsp|turmeric;2|sprigs|thyme;1|cup|flour;0.5|cup|water for dumplings",
    "Season the chicken with salt, garlic and thyme. Mix flour with enough water to form a firm dough and roll into small dumplings.|Layer breadfruit, chicken, bananas, carrot and onion in a heavy pot. Add coconut milk and turmeric, then top with spinach and dumplings.|Cover and simmer gently until breadfruit is tender, dumplings are cooked and chicken reaches 165 F. Add a little water if the pot dries before the vegetables soften."
  ],
  [
    "grenadian-callaloo-soup",
    "Grenadian Callaloo Soup",
    "Grenadian",
    "45 min",
    "4",
    "Lunch,Soup,Vegetarian",
    "A smooth coconut and leafy-green soup with okra and a little nutmeg.",
    "4|cups|spinach;1|cup|sliced okra;1|each|potato, diced;1|each|onion;2|cloves|garlic;1|cup|coconut milk;3|cups|vegetable stock;0.125|tsp|ground nutmeg;1|tbsp|oil",
    "Soften chopped onion and garlic in oil. Add potato, okra and stock and simmer until the potato is tender.|Add spinach and simmer until wilted. Blend carefully, stir in coconut milk and nutmeg, and warm gently. Season to taste."
  ],
  [
    "grenadian-cocoa-tea",
    "Grenadian Cocoa Tea",
    "Grenadian",
    "15 min",
    "2",
    "Drink,Breakfast,Vegetarian",
    "Warm cocoa steeped with cinnamon and nutmeg.",
    "1.5|cups|milk;0.5|cup|water;2|tbsp|unsweetened cocoa powder;1|each|cinnamon stick;0.125|tsp|ground nutmeg;2|tsp|sugar",
    "Simmer water with cinnamon and nutmeg for 5 minutes. Whisk cocoa with a little warm liquid to make a smooth paste.|Add milk and cocoa paste. Simmer gently for 3 minutes, sweeten to taste and strain into cups."
  ],
  [
    "grenadian-bakes-saltfish",
    "Grenadian Coconut Bake and Saltfish",
    "Grenadian",
    "1 hr",
    "4",
    "Breakfast,Lunch,Fish",
    "Coconut-enriched bread served with a savory saltfish and pepper saut\u00e9.",
    "1.5|cups|flour;1|tsp|baking powder;0.5|cup|coconut milk;0.5|tsp|salt;0.5|lb|salt cod;1|each|onion;1|each|bell pepper;2|tbsp|oil",
    "Soak cod overnight in the refrigerator, changing the water. Simmer in fresh water until flaky, drain and remove bones.|Mix flour, baking powder, salt and coconut milk into a soft dough, adding water as needed. Shape into a round and bake at 375 F for 25 to 35 minutes until cooked through.|Saut\u00e9 sliced onion and pepper in oil. Fold in flaked cod and heat through. Serve with wedges of warm bake."
  ],
  [
    "grenadian-sweet-potato-pudding",
    "Grenadian Sweet Potato Pudding",
    "Grenadian",
    "1 hr 30 min",
    "8",
    "Dessert,Vegetarian",
    "A warmly spiced baked sweet potato pudding enriched with coconut milk.",
    "2|lb|sweet potatoes, peeled and grated;1|cup|coconut milk;0.5|cup|brown sugar;0.5|cup|flour;1|tsp|grated ginger;0.25|tsp|nutmeg;0.5|tsp|cinnamon;2|tbsp|butter",
    "Heat oven to 350 F and grease a baking dish. Mix grated sweet potato with coconut milk, sugar, flour and spices.|Spread in the dish and dot with butter. Bake for 60 to 75 minutes until set and the center is tender. Cool before slicing."
  ]
],
  [
    "ackee-saltfish",
    "Ackee and Saltfish",
    "Jamaican",
    "40 min",
    "4",
    "Breakfast,Dinner",
    "Tender ackee folded into flaky salted cod with sweet peppers.",
    "0.75|lb|salt cod;1|can|cooked ackee, drained;1|each|onion, sliced;1|each|red bell pepper, sliced;2|tbsp|oil;2|sprigs|thyme",
    "Soak the cod in the refrigerator overnight, changing the water. Simmer in fresh water until flaky, then drain and remove bones.|Sauté onion, pepper and thyme in oil until soft. Fold in the cod and canned cooked ackee gently, heating through."
  ],
  [
    "brown-stew-oxtail",
    "Brown Stew Oxtail",
    "Jamaican",
    "3 hrs 30 min",
    "6",
    "Dinner,Stew",
    "Slow-braised oxtail in a rich gravy with butter beans.",
    "3|lb|oxtail;1|each|onion, chopped;4|cloves|garlic;2|tbsp|oil;2|cups|beef stock;1|can|butter beans;1|tsp|ground allspice;3|sprigs|thyme",
    "Season oxtail with garlic, allspice and thyme. Brown in oil in batches, then soften the onion in the pot.|Add stock, return meat and simmer covered for 2 to 3 hours until very tender. Add beans for the final 15 minutes and reduce the gravy if needed."
  ],
  [
    "curry-goat",
    "Island Curry Goat",
    "Jamaican",
    "2 hrs 45 min",
    "6",
    "Dinner,Curry,Spicy",
    "A long-simmered goat curry with potatoes and warming spices.",
    "3|lb|goat stew meat;3|tbsp|Jamaican curry powder;1|each|onion;4|cloves|garlic;2|each|potatoes;3|cups|stock;2|tbsp|oil;2|sprigs|thyme",
    "Season goat with curry powder, chopped garlic and thyme. Heat oil and brown the meat with sliced onion.|Add stock and simmer covered until the goat is tender, about 2 hours. Add cubed potatoes for the last 25 minutes and season to taste."
  ],
  [
    "mofongo",
    "Garlic Mofongo",
    "Puerto Rican",
    "45 min",
    "4",
    "Dinner,Side Dish",
    "Mashed fried green plantains scented with garlic and crisp pork.",
    "4|each|green plantains;4|cloves|garlic;0.5|cup|crisp cooked pork cracklings;0.75|cup|warm chicken stock;2|tbsp|oil;1|tsp|salt",
    "Peel and slice the plantains. Fry in batches in oil over medium heat until tender and lightly golden, then drain.|Mash with garlic, cracklings, salt and enough warm stock to bind. Shape into mounds and serve with the remaining stock."
  ],
  [
    "soup-joumou",
    "Haitian Soup Joumou",
    "Haitian",
    "2 hrs 15 min",
    "6",
    "Lunch,Dinner,Soup",
    "A hearty squash and beef soup with vegetables and pasta.",
    "1.5|lb|beef chuck, cubed;4|cups|cubed winter squash;6|cups|beef stock;2|each|carrots;2|each|potatoes;1|cup|cabbage;0.75|cup|small pasta;2|tbsp|oil;2|cloves|garlic",
    "Brown beef in oil with garlic. Add stock and simmer until nearly tender, about 90 minutes.|Cook squash separately until soft and blend with some broth. Add to the pot with chopped carrots, potatoes and cabbage. Simmer until tender, then cook pasta in the soup until done."
  ],
  [
    "macaroni-pie",
    "Bajan Macaroni Pie",
    "Barbadian",
    "1 hr",
    "6",
    "Dinner,Side Dish,Vegetarian",
    "A sliceable baked macaroni pie with a golden cheese crust.",
    "8|oz|elbow macaroni;2|cups|grated sharp cheddar;1|cup|evaporated milk;2|each|eggs;1|tsp|mustard;0.5|tsp|black pepper;1|tbsp|butter",
    "Boil macaroni until just tender and drain. Whisk milk, eggs, mustard and pepper, then stir in macaroni and most of the cheese.|Spread in a buttered baking dish and top with remaining cheese. Bake at 375 F for 25 to 35 minutes until set and golden."
  ],
  [
    "escovitch-fish",
    "Escovitch Fish",
    "Jamaican",
    "45 min",
    "4",
    "Dinner,Fish",
    "Crisp fish finished with a bright, vinegary pepper and carrot pickle.",
    "4|each|whole cleaned small fish;1|each|carrot;1|each|bell pepper;1|each|onion;0.75|cup|white vinegar;3|tbsp|oil;4|each|allspice berries",
    "Season fish with salt. Pan-fry in oil until crisp and the flesh reaches 145 F, then set aside.|Simmer thinly sliced vegetables and allspice in vinegar with a splash of water for 5 minutes. Spoon over the fish."
  ],
  [
    "jamaican-curry-chicken",
    "Jamaican Curry Chicken",
    "Jamaican",
    "1 hr 15 min",
    "4",
    "Dinner,Curry",
    "Golden chicken and potatoes simmered with thyme and curry spices.",
    "2|lb|chicken thighs;2|tbsp|curry powder;2|each|potatoes;1|each|onion;3|cloves|garlic;2|tbsp|oil;1.5|cups|stock",
    "Toss chicken with curry powder and chopped garlic. Heat oil and soften sliced onion, then brown the chicken.|Add stock and cubed potatoes. Cover and simmer until potatoes are tender and chicken reaches 165 F."
  ],
  [
    "jamaican-festival",
    "Jamaican Festival",
    "Jamaican",
    "35 min",
    "6",
    "Side Dish,Vegetarian",
    "Lightly sweet fried cornmeal dumplings with a crisp shell.",
    "1|cup|all-purpose flour;0.5|cup|cornmeal;2|tbsp|sugar;1|tsp|baking powder;0.5|cup|water;1|cup|oil for frying",
    "Mix flour, cornmeal, sugar and baking powder. Add water gradually to make a soft dough and rest for 10 minutes.|Shape into short finger-size rolls. Fry in batches in 350 F oil, turning until golden and cooked through. Drain on paper."
  ],
  [
    "bammy",
    "Jamaican Bammy",
    "Jamaican",
    "45 min",
    "4",
    "Side Dish,Vegetarian",
    "Cassava flatbreads with a tender center and golden pan-toasted edges.",
    "2|cups|commercially prepared, detoxified grated cassava;0.5|tsp|salt;0.75|cup|coconut milk;1|tbsp|oil",
    "Squeeze grated cassava firmly in a clean cloth to remove liquid. Mix with salt and press into four thin rounds.|Cook in a lightly oiled skillet over medium heat until firm and cooked through, about 6 to 8 minutes per side. Dip briefly in coconut milk and toast again."
  ],
  [
    "pumpkin-soup",
    "Caribbean Pumpkin Soup",
    "Pan-Caribbean",
    "45 min",
    "4",
    "Lunch,Soup,Vegetarian",
    "A silky pumpkin soup with ginger and coconut milk.",
    "4|cups|cubed pumpkin;1|each|onion;1|tbsp|grated ginger;3|cups|vegetable stock;1|cup|coconut milk;1|tbsp|oil",
    "Soften chopped onion and ginger in oil. Add pumpkin and stock and simmer for 20 minutes until tender.|Blend until smooth, stir in coconut milk and warm gently. Season with salt and pepper."
  ],
  [
    "stewed-peas",
    "Jamaican Stewed Peas",
    "Jamaican",
    "1 hr 15 min",
    "4",
    "Dinner,Stew",
    "Red kidney beans in a creamy coconut gravy with thyme and scallion.",
    "2|cans|kidney beans, drained;1|can|coconut milk;1|each|onion;2|each|scallions;2|sprigs|thyme;1|cup|vegetable stock;0.5|cup|flour",
    "Simmer beans, coconut milk, onion, thyme and stock for 25 minutes. Mix flour with enough water to make a firm dough and roll into small tapered dumplings.|Add dumplings to the simmering pot and cook for 15 minutes until cooked through. Finish with sliced scallions and salt."
  ],
  [
    "plantain-chips",
    "Crisp Plantain Chips",
    "Pan-Caribbean",
    "25 min",
    "4",
    "Side Dish,Vegan,Gluten-Free",
    "Thin golden green plantain chips sprinkled with sea salt.",
    "2|each|green plantains;2|cups|oil for frying;0.5|tsp|salt",
    "Peel plantains and slice very thinly with a mandoline. Pat dry.|Fry small batches in 350 F oil until crisp and pale golden. Drain and salt while warm."
  ],
  [
    "pelau",
    "Trinidadian Pelau",
    "Trinidadian",
    "1 hr 15 min",
    "6",
    "Dinner",
    "A one-pot rice dish with browned chicken, pigeon peas and coconut.",
    "2|lb|chicken pieces;2|tbsp|brown sugar;1|tbsp|oil;1.5|cups|long-grain rice;1|can|pigeon peas;1|cup|coconut milk;1.5|cups|water;1|each|carrot",
    "Heat oil and sugar until the sugar turns dark amber. Carefully add seasoned chicken and brown on all sides.|Stir in rice, peas, diced carrot, coconut milk and water. Cover and simmer gently until rice is tender and chicken reaches 165 F."
  ],
  [
    "trini-corn-soup",
    "Trinidadian Corn Soup",
    "Trinidadian",
    "50 min",
    "4",
    "Lunch,Soup,Vegetarian",
    "Sweet corn and split peas make a thick, satisfying soup.",
    "3|cups|corn kernels;0.75|cup|yellow split peas;5|cups|vegetable stock;1|each|potato;1|each|onion;2|sprigs|thyme",
    "Simmer rinsed split peas with stock, onion and thyme until soft, about 35 minutes.|Add diced potato and corn. Simmer until tender, then blend a portion to thicken and season."
  ],
  [
    "bake-and-fish",
    "Trini Bake and Fish",
    "Trinidadian",
    "50 min",
    "4",
    "Lunch,Fish,Street Food",
    "Puffy fried bakes split open around seasoned fish and crunchy slaw.",
    "1.5|cups|flour;1|tsp|baking powder;0.75|cup|water;1|lb|firm fish fillets;1|tsp|paprika;1|cup|shredded cabbage;1|cup|oil for frying",
    "Mix flour, baking powder, a pinch of salt and water into a soft dough. Rest 15 minutes, divide, flatten and fry in 350 F oil until puffed and cooked through.|Season fish with paprika and salt and pan-cook to 145 F. Split bakes and fill with fish and cabbage."
  ],
  [
    "aloo-pie",
    "Trini Aloo Pie",
    "Trinidadian",
    "1 hr",
    "6",
    "Street Food,Vegetarian",
    "Golden fried pastries filled with spiced mashed potato.",
    "2|each|potatoes;1.5|cups|flour;0.75|cup|water;1|tsp|baking powder;2|cloves|garlic;0.5|tsp|cumin;1|cup|oil for frying",
    "Boil peeled potatoes until tender and mash with garlic, cumin and salt. Mix flour, baking powder and water into a dough; rest 15 minutes.|Divide dough into six, flatten, fill with potato and seal. Fry in 350 F oil until golden and cooked through."
  ],
  [
    "tomato-choka",
    "Tomato Choka",
    "Trinidadian",
    "30 min",
    "4",
    "Side Dish,Vegan,Gluten-Free",
    "Charred tomatoes mashed with garlic and fresh herbs.",
    "5|each|tomatoes;3|cloves|garlic;2|each|scallions;1|tbsp|oil;1|tbsp|chopped cilantro",
    "Broil whole tomatoes and garlic until the skins blister and the flesh softens. Peel off loose skin.|Mash tomatoes and garlic with chopped scallions, cilantro and salt. Warm the oil and stir it through."
  ],
  [
    "coconut-bake",
    "Trini Coconut Bake",
    "Trinidadian",
    "45 min",
    "6",
    "Breakfast,Side Dish,Vegetarian",
    "A soft coconut-enriched bread baked in a round and cut into wedges.",
    "2|cups|flour;1.5|tsp|baking powder;0.75|cup|coconut milk;2|tbsp|butter;1|tbsp|sugar;0.5|tsp|salt",
    "Rub butter into flour, baking powder, sugar and salt. Mix in coconut milk to form a soft dough.|Pat into a thick round on a lined tray. Bake at 375 F for 25 to 35 minutes until golden and cooked through."
  ],
  [
    "cou-cou-fish",
    "Cou-Cou with Fish",
    "Barbadian",
    "50 min",
    "4",
    "Dinner,Fish",
    "Smooth cornmeal and okra served beside tomato-braised fish.",
    "0.75|cup|cornmeal;1|cup|sliced okra;3|cups|water;1|lb|fish fillets;1|can|chopped tomatoes;1|each|onion;2|tbsp|oil",
    "Simmer okra in water until tender. Whisk in cornmeal gradually and stir over low heat until thick and cooked.|Soften onion in oil, add tomatoes and simmer 10 minutes. Add fish and cook gently until it reaches 145 F. Serve over cou-cou."
  ],
  [
    "bajan-fishcakes",
    "Bajan Fish Cakes",
    "Barbadian",
    "40 min",
    "4",
    "Breakfast,Street Food,Fish",
    "Savory golden saltfish fritters with a soft, herby center.",
    "0.5|lb|salt cod;1|cup|flour;1|tsp|baking powder;1|each|egg;0.75|cup|water;2|each|scallions;1|cup|oil for frying",
    "Soak cod in the refrigerator overnight, changing water. Simmer until flaky, drain and remove bones.|Mix flour, baking powder, egg, water, chopped scallions and flaked cod. Drop spoonfuls into 350 F oil and fry until golden and cooked through."
  ],
  [
    "coconut-sugar-cakes",
    "Bajan Coconut Sugar Cakes",
    "Barbadian",
    "35 min",
    "12",
    "Dessert,Vegetarian",
    "Chewy coconut sweets scented with vanilla and spice.",
    "2|cups|grated coconut;1|cup|sugar;0.5|cup|water;0.5|tsp|vanilla;0.25|tsp|nutmeg",
    "Simmer sugar and water until syrupy. Stir in coconut, vanilla and nutmeg.|Cook over medium-low heat, stirring until the mixture thickens and pulls from the pan. Spoon small mounds onto parchment and cool."
  ],
  [
    "bajan-baked-chicken",
    "Bajan Baked Chicken",
    "Barbadian",
    "1 hr",
    "4",
    "Dinner",
    "Oven-roasted chicken brightened with lime, thyme and pepper.",
    "2|lb|chicken thighs;2|tbsp|lime juice;3|cloves|garlic;1|tbsp|oil;1|tsp|dried thyme;1|tsp|paprika",
    "Toss chicken with lime, minced garlic, oil, thyme, paprika and salt. Arrange in a roasting dish.|Bake at 400 F for 35 to 45 minutes until the thickest pieces reach 165 F."
  ],
  [
    "griot",
    "Haitian Griot",
    "Haitian",
    "2 hrs 15 min",
    "6",
    "Dinner",
    "Citrus-marinated pork cooked until tender and browned at the edges.",
    "3|lb|pork shoulder;0.5|cup|sour orange juice;4|cloves|garlic;1|each|onion;3|sprigs|thyme;2|tbsp|oil",
    "Cut pork into cubes and toss with sour orange, garlic, onion, thyme and salt. Refrigerate for at least 1 hour.|Simmer pork with its marinade and enough water to cover until tender, about 90 minutes. Drain and brown in oil until crisp at the edges."
  ],
  [
    "pikliz",
    "Haitian Pikliz",
    "Haitian",
    "20 min plus chilling",
    "8",
    "Side Dish,Vegan,Gluten-Free",
    "A sharp, crunchy cabbage and carrot pickle served alongside rich dishes.",
    "3|cups|shredded cabbage;1|each|carrot;1|each|scotch bonnet pepper;1.5|cups|white vinegar;1|tsp|salt;4|each|allspice berries",
    "Shred cabbage and carrot. Wearing gloves, slice the pepper and combine with vegetables, salt and allspice in a clean jar.|Cover completely with vinegar, seal and refrigerate for at least overnight. Keep refrigerated and use a clean utensil."
  ],
  [
    "diri-djon-djon",
    "Diri Djon Djon",
    "Haitian",
    "1 hr",
    "4",
    "Side Dish,Vegan",
    "Fragrant rice darkened with the strained broth of dried Haitian mushrooms.",
    "1.5|cups|rice;0.5|oz|dried djon djon mushrooms;2.5|cups|water;1|each|shallot;1|tbsp|oil;2|sprigs|thyme",
    "Simmer dried culinary djon djon mushrooms in water for 15 minutes. Strain the dark liquid through a fine filter and discard solids.|Soften chopped shallot in oil, add rinsed rice and thyme, then pour in mushroom broth. Cover and simmer until rice is tender."
  ],
  [
    "diri-kole",
    "Haitian Rice and Beans",
    "Haitian",
    "45 min",
    "4",
    "Side Dish,Vegan",
    "A fragrant everyday pot of rice and red beans.",
    "1.5|cups|rice;1|can|red kidney beans;2|cups|water;1|each|onion;2|cloves|garlic;1|tbsp|oil;2|sprigs|thyme",
    "Soften chopped onion and garlic in oil. Add drained beans, water and thyme and simmer for 5 minutes.|Stir in rinsed rice, cover and cook over low heat until the liquid is absorbed. Rest covered for 10 minutes."
  ],
  [
    "haitian-legume",
    "Haitian Legume",
    "Haitian",
    "1 hr 15 min",
    "4",
    "Dinner,Vegetarian",
    "A slow-cooked vegetable medley with eggplant, cabbage and tomato.",
    "1|each|eggplant;2|cups|shredded cabbage;2|each|carrots;1|each|onion;2|each|tomatoes;0.5|cup|vegetable stock;2|tbsp|oil;3|cloves|garlic",
    "Chop vegetables. Soften onion and garlic in oil, then add tomatoes, carrots and stock.|Add eggplant and cabbage, cover and simmer until soft, stirring occasionally. Crush some vegetables with a spoon and season."
  ],
  [
    "arroz-con-gandules",
    "Arroz con Gandules",
    "Puerto Rican",
    "50 min",
    "6",
    "Side Dish,Dinner",
    "Rice with pigeon peas, sofrito and a touch of annatto.",
    "2|cups|long-grain rice;1|can|pigeon peas;0.5|cup|sofrito;2.5|cups|stock;2|tbsp|annatto oil;6|each|olives",
    "Warm annatto oil and sauté sofrito and olives. Stir in rinsed rice and drained pigeon peas.|Add stock, bring to a simmer and cover. Cook on low until rice is tender, then rest covered for 10 minutes."
  ],
  [
    "tostones",
    "Puerto Rican Tostones",
    "Puerto Rican",
    "35 min",
    "4",
    "Side Dish,Vegan,Gluten-Free",
    "Twice-fried green plantains with crisp edges and a tender middle.",
    "3|each|green plantains;2|cups|oil for frying;0.5|tsp|salt",
    "Peel plantains and cut into thick rounds. Fry in 325 F oil until softened and pale gold, then drain.|Flatten each piece between sheets of parchment. Fry again in 350 F oil until crisp, drain and salt."
  ],
  [
    "tembleque",
    "Coconut Tembleque",
    "Puerto Rican",
    "20 min plus chilling",
    "6",
    "Dessert,Vegan,Gluten-Free",
    "A delicate coconut pudding dusted with cinnamon.",
    "2|cups|coconut milk;0.25|cup|cornstarch;0.33|cup|sugar;0.25|tsp|salt;0.5|tsp|cinnamon",
    "Whisk coconut milk, cornstarch, sugar and salt in a saucepan while cold. Cook over medium heat, stirring until thick and bubbling.|Pour into small molds and refrigerate for at least 4 hours. Unmold and dust with cinnamon."
  ],
  [
    "arroz-con-dulce",
    "Arroz con Dulce",
    "Puerto Rican",
    "1 hr 15 min",
    "6",
    "Dessert,Vegetarian",
    "Creamy coconut rice pudding with ginger, cinnamon and raisins.",
    "1|cup|short-grain rice;1|can|coconut milk;2|cups|water;0.5|cup|sugar;0.25|cup|raisins;1|each|cinnamon stick;1|tsp|grated ginger",
    "Simmer water with cinnamon and ginger for 10 minutes. Add rinsed rice and cook until partly tender.|Stir in coconut milk, sugar and raisins. Simmer gently, stirring until creamy and rice is tender. Cool before serving."
  ],
  [
    "yuca-mojo",
    "Yuca with Mojo",
    "Cuban",
    "45 min",
    "4",
    "Side Dish,Vegan,Gluten-Free",
    "Tender boiled cassava dressed with warm garlic and citrus oil.",
    "2|lb|peeled sweet cassava;4|cloves|garlic;0.25|cup|lime juice;0.25|cup|olive oil;0.5|tsp|cumin",
    "Boil peeled sweet cassava in plenty of water until completely tender, about 25 to 35 minutes. Drain and discard the fibrous core.|Warm oil and sliced garlic gently. Remove from heat, stir in lime juice, cumin and salt, then spoon over cassava."
  ],
  [
    "bacalaitos",
    "Puerto Rican Bacalaitos",
    "Puerto Rican",
    "40 min",
    "4",
    "Street Food,Fish",
    "Thin, crisp salt cod fritters with garlic and herbs.",
    "0.5|lb|salt cod;1|cup|flour;0.75|cup|water;2|cloves|garlic;2|tbsp|chopped parsley;1|cup|oil for frying",
    "Soak cod overnight in the refrigerator, changing water. Simmer until flaky, drain and remove bones.|Mix flour, water, minced garlic, parsley and cod into a thin batter. Fry small flat spoonfuls in hot oil until crisp and cooked through."
  ],
  [
    "ropa-vieja",
    "Cuban Ropa Vieja",
    "Cuban",
    "3 hrs",
    "6",
    "Dinner",
    "Shredded beef simmered in a savory tomato and pepper sauce.",
    "2|lb|flank steak;1|each|onion;2|each|bell peppers;1|can|crushed tomatoes;3|cloves|garlic;1|cup|stock;2|tbsp|olive oil",
    "Simmer beef in stock and enough water to cover until tender, about 2 hours. Shred with two forks.|Sauté sliced onion, peppers and garlic in oil. Add tomatoes and beef, then simmer 25 minutes until the sauce thickens."
  ],
  [
    "congri",
    "Cuban Congri",
    "Cuban",
    "50 min",
    "4",
    "Side Dish,Vegan",
    "Black beans and rice cooked together with cumin and garlic.",
    "1|cup|rice;1|can|black beans with liquid;1|each|onion;2|cloves|garlic;1|tsp|cumin;1|tbsp|oil;1|cup|water",
    "Sauté chopped onion and garlic in oil with cumin. Add rinsed rice, beans with their liquid and water.|Cover and simmer on low until rice is tender, adding a little water if needed. Rest covered for 10 minutes."
  ],
  [
    "picadillo",
    "Cuban Picadillo",
    "Cuban",
    "35 min",
    "4",
    "Dinner",
    "A quick ground beef skillet with tomato, olives and raisins.",
    "1|lb|ground beef;1|each|onion;1|each|bell pepper;1|cup|crushed tomatoes;0.25|cup|green olives;2|tbsp|raisins;2|cloves|garlic;1|tbsp|oil",
    "Sauté chopped onion, pepper and garlic in oil. Add beef and cook, breaking it up, until browned and 160 F.|Stir in tomatoes, olives and raisins. Simmer for 15 minutes and season to taste."
  ],
  [
    "cuban-lechon",
    "Cuban Citrus Roast Pork",
    "Cuban",
    "3 hrs 30 min",
    "6",
    "Dinner",
    "Roast pork seasoned with garlic, oregano and bright citrus.",
    "3|lb|pork shoulder;0.75|cup|sour orange juice;6|cloves|garlic;1|tsp|dried oregano;1|tsp|cumin;2|tbsp|olive oil",
    "Rub pork with citrus, crushed garlic, oregano, cumin and oil. Refrigerate for at least 2 hours.|Roast covered at 325 F until very tender, about 3 hours. Uncover and brown for 20 minutes. Rest before shredding."
  ],
  [
    "ajiaco",
    "Cuban Ajiaco",
    "Cuban",
    "2 hrs",
    "6",
    "Dinner,Soup",
    "A rustic stew of root vegetables, corn and pork.",
    "1.5|lb|pork shoulder;2|each|corn cobs;1|lb|peeled sweet cassava;2|each|sweet potatoes;2|each|plantains;1|each|onion;6|cups|stock",
    "Brown cubed pork and chopped onion in a heavy pot. Add stock and simmer until pork is nearly tender.|Add chopped cassava, sweet potato, plantain and pieces of corn. Simmer until all roots are fully tender and the pork is cooked."
  ],
  [
    "codfish-sancoche",
    "Dominica Codfish Sancoche",
    "Dominican",
    "50 min",
    "4",
    "Dinner,Fish",
    "Salt cod with tender root vegetables and a light coconut broth.",
    "0.75|lb|salt cod;1|lb|peeled sweet cassava;2|each|green bananas;1|cup|coconut milk;2|cups|water;1|each|onion;2|sprigs|thyme",
    "Soak cod overnight in the refrigerator, changing water. Simmer until flaky, drain and remove bones.|Boil peeled sweet cassava and green bananas until fully tender. Simmer onion, coconut milk, water and thyme for 10 minutes, then add cod and roots to warm through."
  ],
  [
    "goat-water",
    "Dominica Goat Water",
    "Dominican",
    "2 hrs 30 min",
    "6",
    "Dinner,Soup",
    "A deeply seasoned goat stew served in its own rich broth.",
    "2|lb|goat stew meat;1|each|onion;2|each|tomatoes;4|cups|stock;2|each|potatoes;3|sprigs|thyme;2|tbsp|oil",
    "Brown goat in oil with chopped onion. Add tomatoes, stock and thyme, then simmer covered until meat is tender, about 2 hours.|Add cubed potatoes and simmer until soft. Adjust salt and serve hot with the broth."
  ],
  [
    "cassava-flatbread",
    "Kalinago Cassava Bread",
    "Dominican",
    "40 min",
    "4",
    "Side Dish,Vegetarian",
    "Thin pan-toasted cassava rounds, served warm with a savory topping.",
    "2|cups|commercially prepared, detoxified grated cassava;0.5|tsp|salt;1|tbsp|oil",
    "Squeeze grated cassava in a clean cloth to remove liquid, then mix with salt. Divide into four thin rounds.|Toast in a lightly oiled skillet over medium-low heat for 6 to 8 minutes per side until fully cooked and firm."
  ],
  [
    "roti",
    "Trinidadian Dhalpuri Roti",
    "Trinidadian",
    "1 hr 30 min",
    "6",
    "Bread,Vegetarian",
    "Soft layered flatbread filled with seasoned ground split peas.",
    "2|cups|flour;1.5|tsp|baking powder;0.75|cup|water;0.75|cup|yellow split peas;2|cloves|garlic;1|tsp|cumin;3|tbsp|oil",
    "Simmer split peas in water until tender but still firm. Drain well and grind with garlic and cumin.|Mix flour, baking powder, salt and water into a soft dough. Rest 20 minutes, divide and enclose a spoonful of pea filling in each ball.|Roll gently into thin rounds. Cook in a hot lightly oiled skillet for 1 to 2 minutes per side."
  ],
  [
    "rice-and-peas",
    "Jamaican Rice and Peas",
    "Jamaican",
    "45 min",
    "6",
    "Side Dish,Vegan,Gluten-Free",
    "Fragrant coconut rice with kidney beans, thyme and scallion.",
    "2|cups|long-grain rice;1|can|kidney beans;1|can|coconut milk;1|cup|water;2|each|scallions;3|sprigs|thyme;0.5|tsp|allspice",
    "Rinse rice. Simmer drained beans with coconut milk, water, chopped scallions, thyme and allspice for 5 minutes.|Stir in rice and salt, cover and cook on low until tender and liquid is absorbed. Rest covered for 10 minutes and fluff."
  ],
  [
    "doubles",
    "Trinidadian Doubles",
    "Trinidadian",
    "1 hr 15 min",
    "6",
    "Breakfast,Street Food,Vegan",
    "Soft turmeric bara wrapped around curried chickpeas.",
    "1.5|cups|flour;1|tsp|instant yeast;0.5|tsp|turmeric;0.75|cup|warm water;2|cans|chickpeas;2|tbsp|curry powder;2|cloves|garlic;2|tbsp|oil",
    "Mix flour, yeast, turmeric, a pinch of salt and water into a soft dough. Cover and rise for 45 minutes.|Sauté garlic and curry powder in oil, add drained chickpeas and a little water, and simmer 15 minutes. Divide dough into 12 flat rounds and fry briefly in 350 F oil until puffed. Sandwich chickpeas between pairs."
  ]
]

const oilDownPhoto = true

export const additionalRecipes: Recipe[] = entries.map(([slug, title, region, time, servings, tags, description, ingredients, method]) => ({
  slug, title, description, time, servings,
  cuisine: region === 'Dominican' ? 'Dominica' : region,
  image: slug === 'grenadian-oil-down' && oilDownPhoto ? '/images/recipes/grenadian-oil-down.webp' : illustrated.has(slug) ? '/images/recipes/generated/' + slug + '.webp' : '',
  difficulty: /2 hrs|3 hrs/.test(time) ? 'Medium' : 'Easy',
  tags: [region === 'Dominican' ? 'Dominica' : region, ...tags.split(',')],
  ingredients: [{ title: 'Ingredients', items: ingredients.split(';').map((entry) => {
    const [amount, unit, name] = entry.split('|')
    return { amount, unit, name }
  }) }],
  steps: method.split('|').map((description, i) => ({ number: i + 1, title: 'Step ' + (i + 1), description })),
  sourceUrl: slug === 'soup-joumou' ? 'https://ich.unesco.org/en/RL/joumou-soup-01853' : sources[region] || undefined,
  author: 'Caribbean Spice & Spirit', publishedDate: '2026-12-27',
}))
