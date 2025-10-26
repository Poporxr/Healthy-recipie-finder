const savedRecipie = JSON.parse(localStorage.getItem('viewRecipie'))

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
if (savedRecipie) {
  const recipie = savedRecipie;

let viewRecipiesHTML = '';

 
//viewRecipieArray.forEach((recipie) => {})

    const ingredientsHTML = recipie.ingredients.map(item => `<a class="bullet-points">
      <img src="SVGs/icon-bullet-point.svg">
        ${item} 
    </a>`).join('');

  const instructionsHTML = recipie.instructions.map(step => `<a class="bullet-points">
        <img src="SVGs/icon-bullet-point.svg">
        ${step}
      </a>`).join('');

    viewRecipiesHTML += `
        <hr>
      <div>
      
      <div>
      <a class="view">Recipies <span class="view-span">/ ${recipie.name}</span></a>
    </div>
    
    <div class="view-section">
      <div class="view-left">
        <img src="${recipie.image}">
      </div>
      <div class="view-right">
        <div>
          <h2 >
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
  

const renderViewRecipieHTML = document.querySelector('.js-view-recipie')
  .innerHTML = viewRecipiesHTML;
}
  /*loops through the array and returns the objectof the passsed in id*/
  //const recipie = recipies.find
  //((recipie) => recipie.Id === Id )
