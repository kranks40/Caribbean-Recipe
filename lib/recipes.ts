import { additionalRecipes } from './recipe-collection'

export interface Recipe {
  slug: string
  title: string
  description: string
  image: string
  heroImage?: string
  time: string
  servings: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  cuisine: string
  tags: string[]
  ingredients: IngredientGroup[]
  steps: Step[]
  notes?: string[]
  nutrition?: NutritionInfo
  author: string
  publishedDate: string
  updatedDate?: string
  sourceUrl?: string
}

export interface IngredientGroup {
  title: string
  items: Ingredient[]
}

export interface Ingredient {
  amount: string
  unit: string
  name: string
  notes?: string
  optional?: boolean
}

export interface Step {
  number: number
  title: string
  description: string
  image?: string
  time?: string
  tips?: string[]
}

export interface NutritionInfo {
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  sodium: number
}

export const recipes: Recipe[] = [
  {
    slug: 'jerk-chicken',
    title: 'Jerk Chicken',
    description: 'The iconic Jamaican dish — smoky, spicy, and deeply flavorful. Marinated overnight in allspice, scotch bonnet, and thyme, then grilled over pimento wood.',
    image: '/images/recipes/generated/jerk-chicken.webp',
    heroImage: '/images/recipes/generated/jerk-chicken.webp',
    time: '2 hrs 30 min',
    servings: '6',
    difficulty: 'Medium',
    cuisine: 'Jamaican',
    tags: ['Jamaican', 'Grill', 'Spicy', 'Dinner', 'Chicken'],
    ingredients: [
      {
        title: 'For the Jerk Marinade',
        items: [
          { amount: '6', unit: '', name: 'scallions', notes: 'roughly chopped' },
          { amount: '1', unit: 'medium', name: 'onion', notes: 'roughly chopped' },
          { amount: '6', unit: 'cloves', name: 'garlic' },
          { amount: '2', unit: '', name: 'scotch bonnet peppers', notes: 'stems removed, adjust for heat preference' },
          { amount: '1/4', unit: 'cup', name: 'fresh thyme leaves' },
          { amount: '2', unit: 'tbsp', name: 'ground allspice (pimento)' },
          { amount: '1', unit: 'tbsp', name: 'fresh ginger', notes: 'grated' },
          { amount: '1', unit: 'tsp', name: 'ground cinnamon' },
          { amount: '1', unit: 'tsp', name: 'ground nutmeg' },
          { amount: '1', unit: 'tsp', name: 'black pepper' },
          { amount: '2', unit: 'tbsp', name: 'brown sugar' },
          { amount: '1/4', unit: 'cup', name: 'soy sauce' },
          { amount: '1/4', unit: 'cup', name: 'vegetable oil' },
          { amount: '2', unit: 'tbsp', name: 'white vinegar' },
          { amount: '1', unit: 'tbsp', name: 'lime juice' },
        ],
      },
      {
        title: 'For the Chicken',
        items: [
          { amount: '3', unit: 'lbs', name: 'chicken leg quarters', notes: 'or 2 whole chickens, cut up' },
          { amount: '1', unit: 'tsp', name: 'salt' },
          { amount: '1/2', unit: 'tsp', name: 'black pepper' },
        ],
      },
    ],
    steps: [
      {
        number: 1,
        title: 'Make the Marinade',
        description: 'Blend all marinade ingredients in a food processor or blender until completely smooth. The mixture should be a vibrant green paste.',
        time: '10 min',
        tips: ['Wear gloves when handling scotch bonnet peppers', 'Remove seeds for less heat, keep them for authentic fire'],
      },
      {
        number: 2,
        title: 'Marinate the Chicken',
        description: 'Pat chicken dry and season with salt and pepper. Place in a large bowl or ziplock bag. Pour marinade over chicken, massaging it into every piece and under the skin. Cover and refrigerate overnight (minimum 4 hours, ideal 24 hours).',
        time: 'Overnight',
        tips: ['Score the chicken lightly to help marinade penetrate', 'Save 1/2 cup marinade for basting (boil first if using as sauce)'],
      },
      {
        number: 3,
        title: 'Prepare the Grill',
        description: 'Set up grill for two-zone cooking: hot direct heat (400-450°F) and cooler indirect heat. If using charcoal, add pimento wood chips or bay leaves for authentic smoke.',
        time: '15 min',
        tips: ['Soak wood chips 30 minutes before grilling', 'Clean and oil grates well'],
      },
      {
        number: 4,
        title: 'Grill the Chicken',
        description: 'Remove excess marinade from chicken. Grill over direct heat 3-4 minutes per side until charred. Move to indirect heat, cover, and cook 25-30 minutes until internal temperature reaches 165°F. Baste with reserved marinade during last 10 minutes.',
        time: '35 min',
        tips: ['Don\'t move chicken too early — let it release naturally', 'Flare-ups = flavor, but watch for burning'],
      },
      {
        number: 5,
        title: 'Rest and Serve',
        description: 'Transfer chicken to a cutting board. Tent with foil and rest 10 minutes. Serve with rice and peas, fried plantains, and festival (sweet fried dumplings).',
        time: '10 min',
        tips: ['Resting keeps juices in the meat', 'Drizzle with any pan juices'],
      },
    ],
    notes: [
      'Traditional jerk uses pimento (allspice) wood for smoking. Bay leaves or hickory work as substitutes.',
      'The marinade freezes well for up to 3 months. Make a double batch!',
      'For oven method: bake at 375°F for 45-50 minutes, then broil 3-4 minutes for char.',
    ],
    nutrition: {
      calories: 485,
      protein: 42,
      carbs: 8,
      fat: 31,
      fiber: 2,
      sodium: 680,
    },
    author: 'Caribbean Spice & Spirit',
    publishedDate: '2024-01-15',
    updatedDate: '2024-11-20',
  },
  {
    slug: 'callaloo',
    title: 'Callaloo',
    description: 'Velvety Caribbean spinach stew with okra, coconut milk, and crab. A Trinidadian staple that\'s both comforting and deeply nutritious.',
    image: '/images/recipes/generated/callaloo.webp',
    heroImage: '/images/recipes/generated/callaloo.webp',
    time: '45 min',
    servings: '4',
    difficulty: 'Easy',
    cuisine: 'Trinidadian',
    tags: ['Trinidadian', 'Vegetarian Option', 'Stew', 'Lunch', 'Coconut'],
    ingredients: [
      {
        title: 'Main Ingredients',
        items: [
          { amount: '2', unit: 'lbs', name: 'callaloo leaves (or spinach)', notes: 'stems removed, washed well' },
          { amount: '1', unit: 'cup', name: 'okra', notes: 'sliced into 1/2-inch rounds' },
          { amount: '1', unit: 'medium', name: 'onion', notes: 'diced' },
          { amount: '4', unit: 'cloves', name: 'garlic', notes: 'minced' },
          { amount: '1', unit: '', name: 'scotch bonnet pepper', notes: 'whole, for flavor (remove before serving)' },
          { amount: '2', unit: 'tbsp', name: 'vegetable oil' },
          { amount: '1', unit: 'can (14 oz)', name: 'coconut milk' },
          { amount: '2', unit: 'cups', name: 'water or vegetable stock' },
          { amount: '1', unit: 'lb', name: 'crab meat', notes: 'or salted beef/pig tail for non-veg version' },
          { amount: '1', unit: 'tbsp', name: 'fresh thyme leaves' },
          { amount: '1', unit: 'tsp', name: 'ground cumin' },
          { amount: '', unit: '', name: 'salt and black pepper', notes: 'to taste' },
        ],
      },
    ],
    steps: [
      {
        number: 1,
        title: 'Prep the Greens',
        description: 'Wash callaloo thoroughly — grit hides in the stems. Roughly chop leaves. If using spinach, just wash and drain.',
        time: '10 min',
      },
      {
        number: 2,
        title: 'Build the Base',
        description: 'Heat oil in a large pot over medium. Sauté onion until translucent (5 min). Add garlic, thyme, cumin — cook 1 minute until fragrant.',
        time: '6 min',
      },
      {
        number: 3,
        title: 'Simmer',
        description: 'Add okra, scotch bonnet (whole), and stock. Bring to boil, then simmer 10 minutes until okra is tender. Add callaloo in batches, letting each wilt before adding more.',
        time: '15 min',
        tips: ['Keep the pepper whole so you can remove it — it flavors without overwhelming heat'],
      },
      {
        number: 4,
        title: 'Finish',
        description: 'Remove scotch bonnet. Add coconut milk and crab. Simmer gently 5 minutes until heated through. Season with salt and pepper. Blend partially with immersion blender for traditional texture, or leave chunky.',
        time: '10 min',
        tips: ['Traditional callaloo is blended smooth — use a swizzle stick (wooden whisk) for authenticity'],
      },
    ],
    notes: [
      'Callaloo is amaranth leaves — substitute spinach + kale mix if unavailable.',
      'Vegetarian: omit crab, add 1 cup cooked black-eyed peas.',
      'Serve with provision (boiled root vegetables) or rice.',
    ],
    nutrition: {
      calories: 320,
      protein: 18,
      carbs: 15,
      fat: 24,
      fiber: 6,
      sodium: 420,
    },
    author: 'Caribbean Spice & Spirit',
    publishedDate: '2024-02-20',
  },
  {
    slug: 'rum-cake',
    title: 'Black Rum Cake',
    description: 'Dense, boozy, and studded with dried fruits soaked for months in dark rum. The centerpiece of every Caribbean Christmas.',
    image: '/images/recipes/generated/rum-cake.webp',
    heroImage: '/images/recipes/generated/rum-cake.webp',
    time: '2 hrs',
    servings: '12',
    difficulty: 'Medium',
    cuisine: 'Pan-Caribbean',
    tags: ['Holiday', 'Dessert', 'Rum', 'Make Ahead', 'Christmas'],
    ingredients: [
      {
        title: 'For the Soaked Fruit (make 1+ months ahead)',
        items: [
          { amount: '2', unit: 'cups', name: 'mixed dried fruit', notes: 'raisins, currants, prunes, cherries, mixed peel' },
          { amount: '1', unit: 'cup', name: 'dark rum', notes: 'plus more for soaking' },
          { amount: '1/2', unit: 'cup', name: 'cherry brandy or port' },
        ],
      },
      {
        title: 'For the Cake',
        items: [
          { amount: '1', unit: 'cup', name: 'unsalted butter', notes: 'room temperature' },
          { amount: '1', unit: 'cup', name: 'brown sugar', notes: 'packed' },
          { amount: '5', unit: 'large', name: 'eggs', notes: 'room temperature' },
          { amount: '2', unit: 'cups', name: 'all-purpose flour' },
          { amount: '1', unit: 'tsp', name: 'baking powder' },
          { amount: '1', unit: 'tsp', name: 'ground cinnamon' },
          { amount: '1/2', unit: 'tsp', name: 'ground nutmeg' },
          { amount: '1/2', unit: 'tsp', name: 'ground allspice' },
          { amount: '1/4', unit: 'tsp', name: 'ground cloves' },
          { amount: '1/2', unit: 'tsp', name: 'salt' },
          { amount: '1/4', unit: 'cup', name: 'browning (burnt sugar syrup)' },
          { amount: '1/4', unit: 'cup', name: 'dark rum' },
          { amount: '2', unit: 'tbsp', name: 'molasses' },
          { amount: '1', unit: 'tsp', name: 'vanilla extract' },
          { amount: '1', unit: 'tsp', name: 'almond extract' },
          { amount: '1/2', unit: 'cup', name: 'chopped nuts', notes: 'walnuts or pecans, optional' },
        ],
      },
      {
        title: 'For Feeding the Cake',
        items: [
          { amount: '1/2', unit: 'cup', name: 'dark rum', notes: 'brush weekly until serving' },
        ],
      },
    ],
    steps: [
      {
        number: 1,
        title: 'Soak the Fruit',
        description: 'Combine dried fruit, rum, and cherry brandy in a jar. Seal and store in a cool dark place for at least 1 month (traditionally 3-12 months), shaking weekly. Fruit should be plump and boozy.',
        time: '1 month+',
        tips: ['Top up with rum if fruit absorbs it all', 'Save soaking liquid for the batter'],
      },
      {
        number: 2,
        title: 'Prepare Pan & Oven',
        description: 'Preheat oven to 300°F. Grease and line a 9-inch springform or tube pan with double parchment. Wrap outside with brown paper tied with string (prevents burning).',
        time: '10 min',
      },
      {
        number: 3,
        title: 'Cream Butter & Sugar',
        description: 'Beat butter and brown sugar until pale and fluffy (5 min). Add eggs one at a time, beating well after each. Stir in rum, molasses, extracts, and 1/4 cup fruit soaking liquid.',
        time: '8 min',
      },
      {
        number: 4,
        title: 'Combine',
        description: 'Sift flour, baking powder, spices, salt. Fold into wet mixture until just combined. Fold in soaked fruit (with any remaining liquid) and nuts. Batter will be thick and dark.',
        time: '5 min',
        tips: ['Don\'t overmix — fold gently to keep air in'],
      },
      {
        number: 5,
        title: 'Bake',
        description: 'Pour into pan, smooth top. Bake 1 hour 45 minutes to 2 hours until skewer comes out clean. Tent with foil if top browns too fast. Cool in pan 30 minutes, then unmold.',
        time: '2 hrs',
        tips: ['Low and slow is key — don\'t rush the bake'],
      },
      {
        number: 6,
        title: 'Feed the Cake',
        description: 'While warm, brush with rum. Wrap in parchment then foil. Store in airtight tin. Brush with rum weekly until Christmas (or serving day).',
        time: 'Ongoing',
        tips: ['More rum = longer keeping, richer flavor'],
      },
    ],
    notes: [
      'Browning (burnt sugar syrup) gives the signature black color. Make it: melt 1/2 cup sugar until dark amber, carefully whisk in 1/4 cup hot water.',
      'Cake improves for months. Some families save a piece from each year to feed the next.',
      'Gluten-free: use 1:1 GF flour blend + 1/2 tsp xanthan gum.',
    ],
    nutrition: {
      calories: 420,
      protein: 4,
      carbs: 52,
      fat: 21,
      fiber: 2,
      sodium: 180,
    },
    author: 'Caribbean Spice & Spirit',
    publishedDate: '2023-11-01',
    updatedDate: '2024-10-15',
  },
  {
    slug: 'sorrel-drink',
    title: 'Traditional Caribbean Christmas Sorrel Drink (A Holiday Favourite)',
    description: 'The deep crimson, spiced, and refreshing centerpiece of a Caribbean Christmas. Infused with ginger, cloves, and cinnamon.',
    image: '/images/recipes/sorrel-drink.webp',
    heroImage: '/images/recipes/sorrel-drink.webp',
    time: '45 min',
    servings: '12',
    difficulty: 'Easy',
    cuisine: 'Pan-Caribbean',
    tags: ['Holiday', 'Drink', 'Christmas', 'Refreshing'],
    ingredients: [
      {
        title: 'Ingredients',
        items: [
          { amount: '2', unit: 'cups', name: 'dried sorrel petals (hibiscus)' },
          { amount: '2', unit: 'inches', name: 'fresh ginger', notes: 'peeled and sliced' },
          { amount: '4', unit: '', name: 'whole cloves' },
          { amount: '1', unit: '', name: 'cinnamon stick' },
          { amount: '1', unit: 'strip', name: 'dried orange peel' },
          { amount: '8', unit: 'cups', name: 'boiling water' },
          { amount: '1.5', unit: 'cups', name: 'brown sugar', notes: 'adjust to taste' },
          { amount: '1', unit: 'tbsp', name: 'rum', notes: 'optional' },
        ],
      },
    ],
    steps: [
      {
        number: 1,
        title: 'Steep',
        description: 'Place sorrel, ginger, cloves, cinnamon, and orange peel in a large heat-proof container. Pour boiling water over ingredients.',
        time: '5 min',
      },
      {
        number: 2,
        title: 'Rest',
        description: 'Cover and let steep for at least 4 hours, ideally overnight, to develop deep color and flavor.',
        time: 'Overnight',
      },
      {
        number: 3,
        title: 'Strain and Sweeten',
        description: 'Strain the mixture through a fine-mesh sieve. Stir in sugar until dissolved. Add rum if desired.',
        time: '10 min',
      },
      {
        number: 4,
        title: 'Serve',
        description: 'Chilled over ice with a slice of lime or orange.',
        time: '5 min',
      },
    ],
    author: 'Caribbean Spice & Spirit',
    publishedDate: '2024-12-01',
  },
  ...additionalRecipes,
]

export function getRecipe(slug: string): Recipe | undefined {
  return recipes.find((r) => r.slug === slug)
}

export function getAllRecipes(): Recipe[] {
  return recipes
}

export function getRecipesByCuisine(cuisine: string): Recipe[] {
  return recipes.filter((r) => r.cuisine.toLowerCase() === cuisine.toLowerCase())
}

export function getRecipeSlugs(): string[] {
  return recipes.map((r) => r.slug)
}