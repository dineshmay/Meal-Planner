// Full recipe details keyed by meal id, used by the Recipe detail page.
// The salmon recipe (id 2) mirrors the Figma "Honey Glazed Salmon" design.

export const recipes = {
  1: {
    category: 'LUNCH · PLANT-BASED',
    description:
      'A bright, protein-packed bowl loaded with fluffy quinoa, garden vegetables, and a zesty herb dressing.',
    ingredients: [
      '1 cup cooked tricolor quinoa',
      '1 ripe tomato, diced',
      '½ red onion, thinly sliced',
      '1 cup fresh baby spinach',
      '2 cloves garlic, minced',
      '¼ cup crumbled feta cheese',
    ],
    steps: [
      {
        title: 'Cook the Quinoa',
        text: 'Rinse the quinoa and simmer in 2 cups of water for 12 minutes until fluffy. Fluff with a fork and let cool slightly.',
      },
      {
        title: 'Prep the Veggies',
        text: 'Dice the tomato, slice the red onion, and mince the garlic. Toss with the baby spinach and a drizzle of olive oil.',
      },
      {
        title: 'Assemble the Bowl',
        text: 'Combine the quinoa and vegetables, top with crumbled feta, and finish with fresh lemon juice, salt, and cracked pepper.',
      },
    ],
    extraIngredients: ['Olive Oil', 'Lemon', 'Feta Cheese', 'Salt', 'Black Pepper'],
    stats: { cookTime: '15 Mins', difficulty: 'Easy', budget: '$ Low', calories: '450 kcal' },
    nutrition: { protein: 18, carbs: 52, fat: 14 },
    tips: [
      'Toast the quinoa in a dry pan before boiling for a deeper, nutty flavor.',
      'Swap the feta for avocado to keep it fully plant-based while adding creaminess.',
    ],
  },
  2: {
    category: 'LUNCH · HIGH PROTEIN',
    description:
      'A vibrant, nutrient-dense powerhouse featuring sustainably caught salmon and quinoa, balanced with farm-fresh seasonal greens.',
    ingredients: [
      '2 fresh Atlantic salmon fillets (6oz each)',
      '1 cup organic tricolor quinoa',
      '2 tbsp local wildflower honey',
      '1 bunch heirloom baby carrots',
      'Extra virgin olive oil',
      'Cracked black pepper & sea salt',
    ],
    steps: [
      {
        title: 'Prep the Salmon',
        text: 'Pat the salmon fillets dry with paper towels. Season both sides generously with sea salt and cracked black pepper. In a small bowl, whisk together honey, 1 tbsp olive oil, and a splash of lemon juice.',
      },
      {
        title: 'Cook Quinoa & Veggies',
        text: 'Bring 2 cups of water to a boil. Add the quinoa, reduce heat, and simmer for 15 minutes. Meanwhile, toss the baby carrots in olive oil and roast in a 400°F oven for 12 minutes until tender-crisp.',
      },
      {
        title: 'Sear the Salmon',
        text: 'Heat a non-stick skillet over medium-high. Place the salmon skin-side down and sear for 4-5 minutes. Flip, brush with the honey glaze, and cook for another 2-3 minutes until caramelized and flaky.',
      },
    ],
    extraIngredients: ['Honey', 'Olive Oil', 'Lemon', 'Sea Salt', 'Black Pepper'],
    stats: { cookTime: '25 Mins', difficulty: 'Easy', budget: '$$ Low', calories: '480 kcal' },
    nutrition: { protein: 38, carbs: 42, fat: 15 },
    tips: [
      'For a perfectly crispy skin, make sure the salmon is completely dry before searing. A touch of cornstarch dusted on the skin-side also helps achieve that restaurant-quality crunch.',
      'Swap the quinoa for cauliflower rice to reduce the carbohydrate count while maintaining the same satisfying texture.',
    ],
  },
  3: {
    category: 'BREAKFAST · QUICK BITE',
    description:
      'Creamy smashed avocado over crusty sourdough, finished with a soft egg and a sprinkle of chili.',
    ingredients: [
      '2 slices crusty sourdough bread',
      '1 ripe avocado',
      '2 eggs',
      '1 tbsp butter',
      '1 small tomato, sliced',
      'Cracked pepper & sea salt',
    ],
    steps: [
      {
        title: 'Toast the Bread',
        text: 'Toast the sourdough until golden and crisp, then spread lightly with butter.',
      },
      {
        title: 'Smash the Avocado',
        text: 'Mash the avocado with a fork and season with salt, pepper, and a squeeze of lemon.',
      },
      {
        title: 'Top & Serve',
        text: 'Spread the avocado over the toast, add sliced tomato and a fried or poached egg, and finish with chili flakes.',
      },
    ],
    extraIngredients: ['Olive Oil', 'Chili Flakes', 'Lemon', 'Salt'],
    stats: { cookTime: '10 Mins', difficulty: 'Easy', budget: '$$ Mid', calories: '450 kcal' },
    nutrition: { protein: 16, carbs: 38, fat: 22 },
    tips: [
      'Use day-old sourdough for a sturdier, crunchier base.',
      'Add a drizzle of olive oil and flaky salt for a café-style finish.',
    ],
  },
  4: {
    category: 'DINNER · PLANT-BASED',
    description:
      'A fiery, colorful stir-fry with crispy tofu and crunchy vegetables tossed in a savory garlic-ginger sauce.',
    ingredients: [
      '1 block firm tofu, cubed',
      '1 red capsicum, sliced',
      '½ onion, sliced',
      '1 cup broccoli florets',
      '½ cup green peas',
      '2 cloves garlic + 1 tsp ginger, minced',
    ],
    steps: [
      {
        title: 'Crisp the Tofu',
        text: 'Pat the tofu dry and pan-fry in a little oil until golden on all sides. Set aside.',
      },
      {
        title: 'Stir-Fry the Veg',
        text: 'Sauté the garlic and ginger, then add capsicum, onion, broccoli, and peas. Stir-fry over high heat for 4-5 minutes.',
      },
      {
        title: 'Combine & Sauce',
        text: 'Return the tofu, add soy sauce and chili, and toss until everything is glossy and evenly coated.',
      },
    ],
    extraIngredients: ['Soy Sauce', 'Sesame Oil', 'Chili Flakes', 'Cornstarch'],
    stats: { cookTime: '20 Mins', difficulty: 'Medium', budget: '$ Low', calories: '450 kcal' },
    nutrition: { protein: 22, carbs: 30, fat: 18 },
    tips: [
      'Press the tofu for 10 minutes before cooking for maximum crispiness.',
      'Keep the heat high and the pan moving so the vegetables stay crisp, not soggy.',
    ],
  },
  5: {
    category: 'DINNER · HIGH PROTEIN',
    description:
      'Tender strips of beef and crisp broccoli in a glossy garlic-ginger sauce over steamed rice.',
    ingredients: [
      '300g beef strips',
      '2 cups broccoli florets',
      '1 cup steamed rice',
      '½ onion, sliced',
      '2 cloves garlic + 1 tsp ginger',
      '2 tbsp soy sauce',
    ],
    steps: [
      {
        title: 'Sear the Beef',
        text: 'Sear the beef strips in a hot pan for 2-3 minutes until browned. Remove and set aside.',
      },
      {
        title: 'Cook the Veg',
        text: 'Sauté garlic, ginger, and onion, then add broccoli with a splash of water to steam until tender-crisp.',
      },
      {
        title: 'Bring it Together',
        text: 'Return the beef, add soy sauce, and simmer for 2 minutes. Serve over steamed rice.',
      },
    ],
    extraIngredients: ['Soy Sauce', 'Sesame Oil', 'Cornstarch', 'Brown Sugar'],
    stats: { cookTime: '30 Mins', difficulty: 'Medium', budget: '$$ Mid', calories: '450 kcal' },
    nutrition: { protein: 34, carbs: 40, fat: 16 },
    tips: [
      'Slice the beef thinly against the grain for maximum tenderness.',
      'Blanch the broccoli briefly to lock in its vibrant green color.',
    ],
  },
  6: {
    category: 'BREAKFAST · QUICK BITE',
    description:
      'A thick, refreshing blend of mixed berries topped with crunchy almonds and a drizzle of honey.',
    ingredients: [
      '1 cup frozen mixed berries',
      '½ cup milk (or plant milk)',
      '1 tbsp honey',
      '2 tbsp sliced almonds',
      '1 tbsp granola',
      'Fresh berries to top',
    ],
    steps: [
      {
        title: 'Blend the Base',
        text: 'Blend the frozen berries with milk and honey until thick and creamy.',
      },
      {
        title: 'Pour & Top',
        text: 'Pour into a chilled bowl and smooth the surface with the back of a spoon.',
      },
      {
        title: 'Add Toppings',
        text: 'Finish with sliced almonds, granola, and a handful of fresh berries.',
      },
    ],
    extraIngredients: ['Granola', 'Chia Seeds', 'Maple Syrup'],
    stats: { cookTime: '5 Mins', difficulty: 'Easy', budget: '$ Low', calories: '450 kcal' },
    nutrition: { protein: 12, carbs: 58, fat: 10 },
    tips: [
      'Use frozen fruit and minimal liquid for a spoonable, thick texture.',
      'Add a scoop of protein powder to turn it into a post-workout meal.',
    ],
  },
  7: {
    category: 'DINNER · HIGH PROTEIN',
    description:
      'Golden, crispy-skinned chicken thighs roasted with garlic, ginger, and buttery potatoes.',
    ingredients: [
      '4 bone-in chicken thighs',
      '3 potatoes, quartered',
      '½ onion, sliced',
      '3 cloves garlic + 1 tsp ginger',
      '2 tbsp butter',
      'Salt & pepper',
    ],
    steps: [
      {
        title: 'Season the Chicken',
        text: 'Pat the thighs dry and season generously with salt, pepper, garlic, and ginger.',
      },
      {
        title: 'Roast',
        text: 'Arrange with the potatoes and onion in a tray, dot with butter, and roast at 200°C for 35-40 minutes.',
      },
      {
        title: 'Rest & Serve',
        text: 'Rest for 5 minutes so the juices settle, then serve with the roasted potatoes.',
      },
    ],
    extraIngredients: ['Olive Oil', 'Rosemary', 'Salt', 'Black Pepper'],
    stats: { cookTime: '45 Mins', difficulty: 'Medium', budget: '$$ Mid', calories: '450 kcal' },
    nutrition: { protein: 36, carbs: 34, fat: 20 },
    tips: [
      'Start skin-side up and finish under the grill for extra-crispy skin.',
      'Let the chicken rest before cutting to keep it juicy.',
    ],
  },
  8: {
    category: 'DINNER · PLANT-BASED',
    description:
      'A warming, spiced red-lentil dahl simmered with tomato and ginger, served with soft naan.',
    ingredients: [
      '1 cup red lentils',
      '1 onion, diced',
      '2 tomatoes, chopped',
      '3 cloves garlic + 1 tsp ginger',
      '2 tbsp butter',
      '1 cup spinach + 2 naan breads',
    ],
    steps: [
      {
        title: 'Sauté Aromatics',
        text: 'Melt the butter and sauté the onion, garlic, and ginger until soft and fragrant.',
      },
      {
        title: 'Simmer the Dahl',
        text: 'Add the lentils, tomatoes, and 3 cups of water. Simmer for 20-25 minutes until thick and creamy.',
      },
      {
        title: 'Finish & Serve',
        text: 'Stir in the spinach until wilted, season to taste, and serve hot with warm naan.',
      },
    ],
    extraIngredients: ['Cumin', 'Turmeric', 'Garam Masala', 'Salt'],
    stats: { cookTime: '35 Mins', difficulty: 'Easy', budget: '$ Low', calories: '450 kcal' },
    nutrition: { protein: 20, carbs: 54, fat: 12 },
    tips: [
      'Bloom the spices in butter first to deepen the overall flavor.',
      'A squeeze of lemon at the end brightens the whole dish.',
    ],
  },
}
