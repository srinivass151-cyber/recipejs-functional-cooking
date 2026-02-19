/**
 * RecipeJS - Part 1: Foundation
 * Objective: Render 8 recipe objects dynamically to the DOM
 */

// 1. Recipe Data Array
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
        category: "pasta"
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        time: 45,
        difficulty: "medium",
        description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
        category: "curry"
    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
        category: "baking"
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
        category: "salad"
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
        category: "meat"
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
        category: "vegetarian"
    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
        category: "noodles"
    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
        category: "pizza"
    }
];

// 2. DOM Selection
const recipeContainer = document.querySelector('#recipe-container');

// 3. Function to create HTML for a single recipe card
const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
            </div>
            <p>${recipe.description}</p>
        </div>
    `;
};

// 4. Function to render all recipes to the DOM
const renderRecipes = (recipesToRender) => {
    // Transform array of objects into array of HTML strings, then join them
    const allCardsHTML = recipesToRender
        .map(recipe => createRecipeCard(recipe))
        .join('');
    
    // Inject into the container
    recipeContainer.innerHTML = allCardsHTML;
};

// 5. Initialize the App
console.log('Total recipes loaded:', recipes.length);
renderRecipes(recipes);
// --- STATE MANAGEMENT ---
let currentFilter = 'all';
let currentSort = 'none';

// --- DOM SELECTION ---
const filterButtons = document.querySelectorAll('.filter-btn');
const sortButtons = document.querySelectorAll('.sort-btn');

// --- PURE FILTER FUNCTIONS ---
const filterByDifficulty = (recipes, level) => recipes.filter(r => r.difficulty === level);
const filterByQuickTime = (recipes) => recipes.filter(r => r.time < 30);

const applyFilter = (recipes, filterType) => {
    switch(filterType) {
        case 'easy': return filterByDifficulty(recipes, 'easy');
        case 'medium': return filterByDifficulty(recipes, 'medium');
        case 'hard': return filterByDifficulty(recipes, 'hard');
        case 'quick': return filterByQuickTime(recipes);
        default: return recipes;
    }
};

// --- PURE SORT FUNCTIONS ---
const applySort = (recipes, sortType) => {
    const recipesCopy = [...recipes]; // Create copy to avoid mutation
    if (sortType === 'name') {
        return recipesCopy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortType === 'time') {
        return recipesCopy.sort((a, b) => a.time - b.time);
    }
    return recipesCopy;
};

// --- UI UPDATE ENGINE ---
const updateDisplay = () => {
    let result = applyFilter(recipes, currentFilter);
    result = applySort(result, currentSort);
    
    renderRecipes(result);
    updateActiveButtons();
    console.log(`Displaying ${result.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`);
};

// --- HELPERS & EVENT LISTENERS ---
const updateActiveButtons = () => {
    filterButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.filter === currentFilter));
    sortButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.sort === currentSort));
};

const setupEventListeners = () => {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            updateDisplay();
        });
    });

    sortButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentSort = btn.dataset.sort;
            updateDisplay();
        });
    });
};

// --- INITIALIZE ---
setupEventListeners();
updateDisplay(); // Replaces the old renderRecipes(recipes)