console.log("testing")

//* arrow function abreviation
const sayHelloOld = (username) => { 
  return `Hello ${username}`
}

const sayHello = (username) => `Hello ${username}`
// const sayHello = username => `Hello ${username}`


//1. if the function only has one line of code, put that line in the same one, and remove the curly braces
//2. if that line of code is a return, then remove the return (the return is implicit)
//3. if the function has only a single parameter, you can remove the parenthesis around it.

console.log ( sayHello("Bob") )


//* chaining methods
let namesArr = ["anna", "bob", "john", "alfonse", "albert", "alicia"]

let newArr = namesArr
.filter(name => name[0] === "a")
.map(name => name[0].toUpperCase() + name.slice(1))
// .forEach(/* ... */)

console.log(newArr)

//* Object Property Shorthand

let username = "Bob"
let age = 39

// ...

const userBefore = {
  username: username,
  age: age
}

const user = {
  username,
  age,
  jobTitle: "Web Dev"
}

console.log(user)

//1. if the object has a property with the same name as the variable holding the value. You only add it once.

//* Destructuring

const oneCuteDog = {
  dogName: "Balto",
  breed: "Husky",
  dogAge: 8,
  tagId: "3555345",
}

// extract the properties from the object into individual variables

// let dogName = oneCuteDog.dogName
// let breed = oneCuteDog.breed
// let age = oneCuteDog.age

const oneCuteDog2 = {
  dogName: "Layka",
  dogAge: 10,
  tagId: "3525998"
}


function describeDog( {dogName, breed = "mutt", dogAge } ) {

  // let { dogName, breed = "mutt", dogAge } = oneDog
  //* breed = "mutt" this means, add this value only if the dog doesn't have any. Works as a default value.
  console.log(dogName, breed, dogAge)

  console.log( `This dog is called ${dogName}. ${dogName} is a ${breed} and has ${dogAge} years of age` )

  console.log( `${dogName} is the cutest dog ever. Rating: 11/10` )

}

describeDog(oneCuteDog)
describeDog(oneCuteDog2)

//* destructuring arrays


const myTopThreeFavouriteBooks = ["Discworld", "Dragonlance", "Dresden Files"]

let [ book1, book2, book3 ] = myTopThreeFavouriteBooks

console.log(`My top favourite books ever are: ${book1}, ${book2} and ${book3}`)

// another line of code