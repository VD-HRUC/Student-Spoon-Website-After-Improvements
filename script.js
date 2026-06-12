// ================= mobile menu ===================
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });
}


// ================= SEARCH BAR =================

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("keyup", function () {
        let filter = searchInput.value.toLowerCase();
        let recipes = document.querySelectorAll(".recipe-card");

        recipes.forEach(function (recipe) {
            let titleElement = recipe.querySelector("h3");

            if (titleElement) {
                let title = titleElement.textContent.toLowerCase();

                recipe.style.display = title.includes(filter)
                    ? "block"
                    : "none";
            }
        });
    });
}


// ================= FAVOURITES FEATURE =================

let savedRecipes =
JSON.parse(localStorage.getItem("savedRecipes")) || [];

function setupHeartButtons() {
    const heartButtons = document.querySelectorAll(".heart-btn");

    heartButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const recipeCard = button.parentElement;
            const recipeTitle = recipeCard.querySelector("h3").textContent;

            if (savedRecipes.includes(recipeTitle)) {
                savedRecipes = savedRecipes.filter(function (recipe) {
                    return recipe !== recipeTitle;
                });

                button.textContent = "♡";
                alert(recipeTitle + " removed from favourites");
            } else {
                savedRecipes.push(recipeTitle);
                button.textContent = "❤️";
                alert(recipeTitle + " added to favourites");
            }

            localStorage.setItem(
                "savedRecipes",
                JSON.stringify(savedRecipes)
            );
        });
    });
}


// ================= UPLOAD RECIPE FUNCTION =================

const uploadForm = document.getElementById("uploadForm");

if (uploadForm) {
    uploadForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const title = document.getElementById("recipeTitle").value;
        const time = document.getElementById("recipeTime").value;
        const budget = document.getElementById("recipeBudget").value;
        const ingredients = document.getElementById("recipeIngredients").value;
        const instructions = document.getElementById("recipeInstructions").value;
        const imageInput = document.getElementById("recipeImage");

        if (
            title === "" ||
            time === "" ||
            budget === "" ||
            ingredients === "" ||
            instructions === ""
        ) {
            alert("Please complete all fields");
            return;
        }

        if (!imageInput.files[0]) {
            alert("Please upload an image");
            return;
        }

        const reader = new FileReader();

        reader.onload = function () {
            const newRecipe = {
                title: title,
                time: time,
                budget: budget,
                ingredients: ingredients,
                instructions: instructions,
                image: reader.result
            };

            let uploadedRecipes =
            JSON.parse(localStorage.getItem("uploadedRecipes")) || [];

            uploadedRecipes.push(newRecipe);

            localStorage.setItem(
                "uploadedRecipes",
                JSON.stringify(uploadedRecipes)
            );

            alert("Recipe uploaded successfully!");
            window.location.href = "recipes.html";
        };

        reader.readAsDataURL(imageInput.files[0]);
    });
}


// ================= DISPLAY UPLOADED RECIPES =================

const uploadedRecipesContainer =
document.getElementById("uploadedRecipesContainer");

if (uploadedRecipesContainer) {
    let uploadedRecipes =
    JSON.parse(localStorage.getItem("uploadedRecipes")) || [];

    uploadedRecipes.forEach(function (recipe, index) {
        uploadedRecipesContainer.innerHTML += `
            <article class="recipe-card">

                <button class="heart-btn">♡</button>

                <img src="${recipe.image}"
                     alt="${recipe.title}"
                     loading="lazy">

                <h3>${recipe.title}</h3>

                <p>${recipe.time} - Easy</p>

                <p>${recipe.budget}</p>

                <a href="recipe-view.html?id=${index}"
                   class="recipe-link">
                    View Recipe
                </a>

            </article>
        `;
    });
}


// ================= VIEW UPLOADED RECIPE PAGE =================

const recipeView = document.getElementById("recipeView");

if (recipeView) {
    const params = new URLSearchParams(window.location.search);
    const recipeId = params.get("id");

    let uploadedRecipes =
    JSON.parse(localStorage.getItem("uploadedRecipes")) || [];

    let recipe = uploadedRecipes[recipeId];

    if (recipe) {
        recipeView.innerHTML = `
            <a href="recipes.html">← Back to recipes</a>

            <img src="${recipe.image}"
                 alt="${recipe.title}"
                 loading="lazy">

            <h2>${recipe.title}</h2>

            <h3>${recipe.time} - ${recipe.budget}</h3>

            <h3>Ingredients:</h3>
            <p>${recipe.ingredients}</p>

            <h3>Step by Step Instructions:</h3>
            <p>${recipe.instructions}</p>
        `;
    } else {
        recipeView.innerHTML = "<p>Recipe not found.</p>";
    }
}


// Runs favourites after all recipe cards are loaded
setupHeartButtons();