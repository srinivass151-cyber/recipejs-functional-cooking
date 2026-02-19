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
const RecipeApp = (() => {
    // --- PRIVATE DATA (Internal) ---
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            time: 25,
            difficulty: "easy",
            description: "A creamy Italian pasta dish.",
            category: "pasta",
            ingredients: ["200g Spaghetti", "100g Pancetta", "2 Large Eggs", "50g Pecorino Cheese"],
            steps: [
                "Boil a large pot of salted water.",
                {
                    text: "Prepare the sauce base",
                    substeps: ["Whisk eggs in a bowl", "Grate cheese into eggs", "Add black pepper"]
                },
                "Fry pancetta until crisp.",
                "Combine pasta with egg mixture and pancetta."
            ]
        },
        {
            id: 2,
            title: "Chicken Tikka Masala",
            time: 45,
            difficulty: "medium",
            description: "Spiced tomato-based chicken curry.",
            category: "curry",
            ingredients: ["500g Chicken", "200ml Yogurt", "1 Onion", "Spices"],
            steps: [
                "Marinate chicken in yogurt and spices for 30 mins.",
                "Sauté chopped onions until golden.",
                {
                    text: "Make the curry gravy",
                    substeps: [
                        "Add tomato puree",
                        {
                            text: "Simmer spices",
                            substeps: ["Add Garam Masala", "Add Turmeric"]
                        }
                    ]
                },
                "Add chicken and cook through."
            ]
        }
        // ... Add ingredients and steps to your other 6 recipes here!
    ];

    let currentFilter = 'all';
    let currentSort = 'none';
    const recipeContainer = document.querySelector('#recipe-container');

    // --- PRIVATE FUNCTIONS ---

    // RECURSION: Handles nested steps
    const renderSteps = (steps) => {
        return `<ul class="steps-list">
            ${steps.map(step => {
                if (typeof step === 'string') {
                    return `<li>${step}</li>`;
                } else {
                    // Recursive call for substeps
                    return `<li>
                        <strong>${step.text}</strong>
                        <div class="substeps-list">${renderSteps(step.substeps)}</div>
                    </li>`;
                }
            }).join('')}
        </ul>`;
    };

    const createRecipeCard = (recipe) => {
        return `
            <div class="recipe-card">
                <h3>${recipe.title}</h3>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time} min</span>
                    <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
                </div>
                <p>${recipe.description}</p>
                
                <div class="toggle-group">
                    <button class="toggle-btn" data-id="${recipe.id}" data-type="ingredients">Ingredients</button>
                    <button class="toggle-btn" data-id="${recipe.id}" data-type="steps">Steps</button>
                </div>

                <div id="ingredients-${recipe.id}" class="details-container">
                    <strong>Ingredients:</strong>
                    <ul>${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}</ul>
                </div>
                <div id="steps-${recipe.id}" class="details-container">
                    <strong>Cooking Instructions:</strong>
                    ${renderSteps(recipe.steps)}
                </div>
            </div>
        `;
    };

    // EVENT DELEGATION: One listener for all buttons
    const handleToggle = (e) => {
        if (!e.target.classList.contains('toggle-btn')) return;

        const id = e.target.dataset.id;
        const type = e.target.dataset.type;
        const container = document.querySelector(`#${type}-${id}`);
        
        container.classList.toggle('visible');
        e.target.innerText = container.classList.contains('visible') ? `Hide ${type}` : `Show ${type}`;
    };

    const updateDisplay = () => {
        // ... (Reuse your applyFilter and applySort logic from Part 2 here)
        const filtered = recipes.filter(r => currentFilter === 'all' || r.difficulty === currentFilter);
        recipeContainer.innerHTML = filtered.map(createRecipeCard).join('');
    };

    // --- PUBLIC API ---
    return {
        init: () => {
            console.log("RecipeApp initializing...");
            recipeContainer.addEventListener('click', handleToggle);
            // Setup filter/sort listeners here (similar to Part 2)
            updateDisplay();
        }
    };
})();

// Start the app
RecipeApp.init();
(function() {
    // --- STATE ---
    const state = {
        recipes: [], // Loaded from your JSON/Array
        currentFilter: 'all',
        currentSort: 'newest',
        searchQuery: '',
        favorites: JSON.parse(localStorage.getItem('recipeFavorites')) || []
    };

    // --- DOM REFERENCES ---
    const container = document.querySelector('#recipe-container');
    const searchInput = document.querySelector('#search-input');
    const clearSearchBtn = document.querySelector('#clear-search');
    const sortSelect = document.querySelector('#sort-select');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const counterDisplay = document.querySelector('#recipe-counter');

    // --- CORE LOGIC ---

    const saveFavorites = () => {
        localStorage.setItem('recipeFavorites', JSON.stringify(state.favorites));
    };

    const toggleFavorite = (id) => {
        const recipeId = parseInt(id);
        const index = state.favorites.indexOf(recipeId);
        
        if (index === -1) {
            state.favorites.push(recipeId);
        } else {
            state.favorites.splice(index, 1);
        }
        
        saveFavorites();
        updateDisplay();
    };

    // Functional Search
    const applySearch = (recipes) => {
        if (!state.searchQuery) return recipes;
        const query = state.searchQuery.toLowerCase().trim();

        return recipes.filter(recipe => {
            const inTitle = recipe.title.toLowerCase().includes(query);
            const inIngredients = recipe.ingredients.some(ing => ing.toLowerCase().includes(query));
            return inTitle || inIngredients;
        });
    };

    const updateDisplay = () => {
        // 1. Search
        let processed = applySearch([...state.recipes]);

        // 2. Filter
        if (state.currentFilter === 'favorites') {
            processed = processed.filter(r => state.favorites.includes(r.id));
        } else if (state.currentFilter !== 'all') {
            processed = processed.filter(r => r.category === state.currentFilter);
        }

        // 3. Sort
        processed.sort((a, b) => {
            if (state.currentSort === 'time-low') return a.time - b.time;
            if (state.currentSort === 'time-high') return b.time - a.time;
            return b.id - a.id; // Newest
        });

        // 4. Update Counter
        counterDisplay.textContent = `Showing ${processed.length} of ${state.recipes.length} recipes`;

        renderRecipes(processed);
    };

    // --- UI RENDERING ---
    const createCard = (recipe) => {
        const isFav = state.favorites.includes(recipe.id);
        return `
            <div class="recipe-card">
                <button class="fav-btn ${isFav ? 'active' : ''}" data-id="${recipe.id}">
                    ${isFav ? '❤️' : '🤍'}
                </button>
                <h3>${recipe.title}</h3>
                <p>${recipe.description}</p>
                <div class="tags">
                    <span>⏱️ ${recipe.time} mins</span>
                </div>
                </div>
        `;
    };

    const renderRecipes = (list) => {
        container.innerHTML = list.map(createCard).join('');
    };

    // --- EVENT HANDLERS ---
    let debounceTimer;
    const handleSearch = (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            state.searchQuery = e.target.value;
            clearSearchBtn.style.display = e.target.value ? 'block' : 'none';
            updateDisplay();
        }, 300);
    };

    const setupEventListeners = () => {
        searchInput.addEventListener('input', handleSearch);

        clearSearchBtn.addEventListener('click', () => {
            searchInput.value = '';
            state.searchQuery = '';
            clearSearchBtn.style.display = 'none';
            updateDisplay();
        });

        container.addEventListener('click', (e) => {
            if (e.target.classList.contains('fav-btn')) {
                toggleFavorite(e.target.dataset.id);
            }
        });

        // Add listeners for Sort and Filter buttons here...
    };

    // --- INIT ---
    const init = async () => {
        // Mock data or fetch() call
        state.recipes = [ /* Your 8 recipe objects here */ ];
        setupEventListeners();
        updateDisplay();
        console.log("RecipeJS Initialized 🚀");
    };

    init();
})();