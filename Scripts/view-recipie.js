import  {recipies } from './recipie.js';


/* LOADS savedRecipie FROM LOCAL STORAGE */ 
const savedRecipie = JSON.parse(localStorage.getItem('viewRecipie'));

/*GENERATES RANDOM RECIPIES */
function getRandomRecipies (allRecipies, excludeId, count = 3) {
  const filtered = allRecipies.filter(recipie => recipie.Id !== excludeId);
  const shuffled = filtered.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count)
 
}

/*const viewRecipieArray = [
  {
    Id: "e43638ce",
    image: "../Images/mediterranean-chickpea-salad-large.webp",
    name: "Mediterranean Chickpea Salad",
    description: "A refreshing, protein-packed salad tossed in a lemon-olive oil dressing",
    servings: "2",
    prep: "10",
    cook:"0",
    ingredients: [
      "1 can (400 g) chickpeas, drained & rinsed",
      "1 small cucumber, diced",
      "1 cup cherry tomatoes, halved",
      "1/2 red bell pepper, diced",
      "1/4 red onion, finely chopped",
      "2 Tbsp fresh parsley, chopped",
      "2 Tbsp extra-virgin olive oil",
      "1 Tbsp fresh lemon juice",
      "Sea salt & black pepper to taste"
    ],
    instructions: [
      "In a large bowl combine chickpeas, cucumber, tomatoes, bell pepper, red onion and parsley.",
      "Drizzle with olive oil and lemon juice.",
      "Season with salt and pepper; toss to coat.",
      "Serve immediately or chill up to 2 days."
    ]
  },
];*/

/* checks if savedRecipie exists and the runs the code below */

 let viewRecipiesHTML = '';
if (savedRecipie) {
  const recipie = savedRecipie;

   

    /* LOOPS THROUGH THE INGREDIENTS ARRAY AND GENERATES AND JOINS THE HTML */
    const ingredientsHTML = recipie.ingredients.map(item => `<a class="bullet-points">
      <img src="SVGs/icon-bullet-point.svg">
        ${item} 
    </a>`).join('');


    /* LOOPS THROUGH THE INSTRUCTIONS ARRAY AND GENERATES AND JOINS THE HTML */
    const instructionsHTML = recipie.instructions.map(step => `<a class="bullet-points">
        <img src="SVGs/icon-bullet-point.svg">
        ${step}
      </a>`).join('');

    viewRecipiesHTML += `
        <hr>
      <div>
      
      <div>
      <a class="view">Recipies <span class="view-span">/ ${recipie.name}.</span></a>
    </div>
    
    <div class="view-section">
      <div class="view-left">
        <img src="${recipie.image}">
      </div>
      <div class="view-right">
        <div>
          <h2 class="card-title">
            ${recipie.name}
          </h2>
          <p class="card-textt">
            ${recipie.description}
          </p>
        </div>
        <div class="servings-ctn">
          <a class="servings">
            <img src="SVGs/icon-servings.svg">
            Servings: ${recipie.servings}
          </a>
          <a class="servings">
            <img src="SVGs/icon-prep-time.svg">
            Prep: ${recipie.prep} mins
          </a>
          <a class="servings">
            <img src="SVGs/icon-cook-time.svg">
            Cook: ${recipie.cook} min
          </a>
        </div>
        <h3 class="bullet-tittle"> Ingredients:</h3>
        ${ingredientsHTML}
        
        <h3 class="bullet-tittle">Instructions:</h3>
        ${instructionsHTML}
         
      </div>
    </div>
    <hr class="mid-hr">
    </div>
    `;
  
    
    const renderViewRecipieHTML = document.querySelector('.js-view-recipie');
    renderViewRecipieHTML.innerHTML = viewRecipiesHTML;
}
  const randomRecipies = getRandomRecipies(recipies, savedRecipie?.Id) 
 
  let randomHTML = '';
  randomRecipies.forEach(recipie => {
    randomHTML  += `
    <div class="card">
      <div>
        <img class="card-image" src="${recipie.image}">
      </div>
      <div > 
        <h3 class="card-title">
        ${recipie.name}
        </h3>
        <p class="card-text">${recipie.description}</p>
      </div>
      <div class="servings-ctn">
        <a class="servings">
          <img src="SVGs/icon-servings.svg">Servings: ${recipie.servings}</a>
        <a class="servings">
          <img src="SVGs/icon-prep-time.svg">Prep: ${recipie.prep} mins</a>
        <a class="servings">
          <img src="SVGs/icon-cook-time.svg">Cook: ${recipie.cook} min
        </a>
      </div>
      <div >
        <a class="View-btn js-view-recipie-btn" data-recipie-id= "${recipie.Id}">View Recipie</a>
      </div>
    </div>
    `;
  });
  const renderRandomHTML = document.querySelector('.js-random-recipies');
  renderRandomHTML.innerHTML = randomHTML
  
  const viewRecipie = document.querySelectorAll('.js-view-recipie-btn')
  viewRecipie.forEach((button) => {
  button.addEventListener('click', () => {
    const recipieId = button.dataset.recipieId;
      const selectedRecipie = recipies.find(recipie => recipie.Id === recipieId);
      localStorage.setItem('viewRecipie', JSON.stringify(selectedRecipie))
      window.location.href = `view-recipie.html?id=${recipieId}`
  })
});
