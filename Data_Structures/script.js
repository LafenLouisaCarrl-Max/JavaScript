'use strict';

// Data needed for a later exercise
const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

const italianFoods = new Set([
  'pasta',
  'gnocchi',
  'tomatoes',
  'olive oil',
  'garlic',
  'basil',
]);

const mexicanFoods = new Set([
  'tortillas',
  'beans',
  'rice',
  'tomatoes',
  'avocado',
  'garlic',
]);

// Data needed for first part of the section
const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],
  order: function(starter, mainCourse){
    return [this.starterMenu[starter], this.mainMenu[mainCourse]]
  },

  openingHours: {
    thu: {
      open: 12,
      close: 22,
    },
    fri: {
      open: 11,
      close: 23,
    },
    sat: {
      open: 0, // Open 24 hours
      close: 24,
    },
  },

  orderDelivery: function({Myname, starter, maincourse, time, address}){
    console.log(`Order received! From ${Myname} for ${this.starterMenu[starter]} and ${this.mainMenu[maincourse]} will be delivered to ${address} at ${time}`)
  },

  orderPasta: function(ing1, ing2, ing3){
    console.log(`Here is your delicios pasta with ${ing1}, ${ing2} and ${ing3}`)
  }
};
// destructuring objects
const mainChoice = prompt('Enter the number of the main meal you want')
restaurant.orderDelivery({
  Myname: prompt('Enter your name'),
  starter: prompt('Enter the number of the starter meal you want'),
  maincourse : mainChoice,
  time: prompt('Enter the time'),
  address: prompt('Enter your location')
})



const myOrder = restaurant.order(1, 1)
console.log(myOrder)


// // Destructuring Arrays
// const arr = [2, 4, 6]
// let ([x, y, z]) = arr // it assigns each element in the array to each letter respectively
// ([x, y]) = arr  // gets only the first two elements in the array 
// //([x, , z] = arr); // skips the second element

// const [start, mainer] = restaurant.order(2, 0) // this destructures the 3rd and 1st elemets of the starterMenu and mainMenu respectively into start and mainer
// console.log(start, mainer)
// // Nested destructuring 
// const ar = [2, 4, [1, 5]]
// let [i, , [j, k]] = ar
// console.log(i, j, k)




// Destructuring objects

// use curly brackets instead
const {name, openingHours, categories} = restaurant
console.log(name,openingHours, categories)
// to rename the content of the object
const{name: restaurantName, openingHours: hours, categories: tag} = restaurant
console.log(restaurantName, hours, tag)
// destructuring an object 
// this is useful when data is being collected from a database
// you can easily assign empty objects


// spread operator
// used to join arrays together

const arr = [7, 8, 9, 10]
const badArr = [1, 2, arr[0], arr[1], arr[2], arr[3]]
console.log(badArr)
const goodArr = [1, 2, ...arr]
console.log(goodArr)

const menu = [...restaurant.starterMenu, ...restaurant.mainMenu]
console.log(menu)

// spread operators work on iterables: arrars, strings, maps, sets. Not objects
const str = 'jonas'
const letters = [...str, ' ', 'S']
console.log(letters)
console.log(...str)
// They cannot be included in liberals

const ingredients = [
  prompt('enter the fisrt ingredient'),
  prompt('enter the next ingredient'),
  prompt('enter the last ingredient')
]
if(mainChoice === '1'){
  restaurant.orderPasta(...ingredients)
}

//  continuation