console.log("testing")

//* Ternary operators
const user = {
  username: "Anna",
  isLoggedIn: true,
  isVipMember: false,
  userPreferedTheme: "dark"
}

let message;

if (user.isLoggedIn === true) {
  message = `Welcome back ${user.username}`
} else {
  message = "Please log in"
}

// message = user.isLoggedIn ? `Welcome back ${user.username}` : "Please log in"

console.log(message)


//* you can even trigger actions
let oranges = 6
oranges === 0 ? console.log("You are out of oranges") : (oranges > 0 && oranges <= 3) ? console.log("You have some oranges!") : console.log("You have a a lot of oranges!!")

// user.isVipMember ? console.log("Thank you for being a value VIP member") : null

//* short circuit operation

user.isVipMember && console.log("Thank you for being a value VIP member")

let theme = user.userPreferedTheme || "light" // for using a default value in case previous doesn't exist

console.log(`using the theme ${theme}`)

//* spread operator (...)

const someNumbers = [4, 8, 25, 26, 23, 42]

console.log(someNumbers)
console.log(...someNumbers)

console.log( Math.max(30, 10, 3, 8) )
console.log( Math.max(...someNumbers) )

const someOtherNumbers = [30, 55, 12, 42, 39]

const allTheNumbers = [...someNumbers, ...someOtherNumbers]
console.log(allTheNumbers)


const userCopy = {...user, cloneNumber: 1, userPreferedTheme: null}

console.log(userCopy)

//* rest operators (...)

const hobbies = ["surfing", "climbing", "reading books", "playing videogames" ]

const [hobby1, ...restOfTheHobbies] = hobbies

console.log(hobby1)
// console.log(hobby2)
console.log(restOfTheHobbies)

