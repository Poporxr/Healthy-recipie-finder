const recipies = [
  {
    Id: "e43638ce",
    image: "../Images/mediterranean-chickpea-salad-large.webp",
    name: "Mediterranean Chickpea Salad",
    description: "A refreshing, protein-packed salad tossed in a lemon-olive oil dressing",
    servings: "2",
    prep: "10",
    cook:"0"
  },
    {
    Id: "15b6fc6f",
    image: "../Images/avocado-tomato-wholegrain-toast-large.webp",
    name: "Avocado & Tomato Wholegrain Toast",
    description: "A refreshing, protein-packed salad tossed in a lemon-olive oil dressing",
    servings: "1",
    prep: "5",
    cook:"5"
  },
    {
    Id: "83d4ca15",  
    image: "../Images/salmon-asparagus-large.webp",
    name: "One-Pan Lemon Garlic Salmon with As",
    description: "A 15-minute weeknight dinner of flaky salmon and tender asparagus.",
    servings: "2",
    prep: "5",
    cook:"12"
  },
    {
    Id: "54e0eccd",
    image: "../Images/quinoa-veggie-bowl-large.webp",
    name: "Quinoa Veggie Power Bowl",
    description: "A balanced bowl of fluffy quinoa, roasted veggies and healthy fats",
    servings: "2",
    prep: "10",
    cook:"15"
  },
    {
    Id: "3ebe75dc",
    image: "../Images/sweet-potato-tacos-large.webp",
    name: "Sweet Potato Black Bean Tacos",
    description: "Smoky roasted sweet potatoes and black beans tucked into warm tortillas.",
    servings: "3",
    prep: "10",
    cook:"15"
  },
    {
    Id: "8c9c52b5",
    image: "../Images/greek-yogurt-large.webp",
    name: "Greek Yogurt Berry Parfait",
    description: "Layers of creamy yogurt, fresh berries and crunchy oats for a high-protein snack.",
    servings: "1",
    prep: "5",
    cook:"0"
  },
    {
    Id: "dd82ca78",
    image: "../Images/lentil-soup-large.webp",
    name: "Lentil & Spinach Soup",
    description: "A hearty 30-minute soup rich in plant protein and iron.",
    servings: "4",
    prep: "10",
    cook:"20"
  },
    {
    Id: "77919bbe",
    image: "../Images/banana-pancakes-large.webp",
    name: "Banana Oat Pancakes",
    description: "Flour-free pancakes sweetened naturally with ripe bananas",
    servings: "2",
    prep: "5",
    cook:"10"
  },
]

/*Generating the recipies with js*/
let recipiesHTML = '';

recipies.forEach((recipie) => {
  recipiesHTML = recipiesHTML + `
    <div class="card">
        <div>
          <img class="card-image" src="${recipie.image}">
        </div>
        <div > 
          <h3 class="card-title">${recipie.name}</h3>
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
          <a class="View-btn js-view-recipie">View Recipie</a>
        </div>
    </div>
  `;
  console.log(recipie.Id)
});
//console.log(recipiesHTML)


const renderRecipiesHTML = document.querySelector ('.js-recipies').innerHTML = recipiesHTML;