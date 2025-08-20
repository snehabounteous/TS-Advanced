type User={
    firstName: string
    lastName: string
}

function greetUser(user:User): string {
  return `Hello, ${user.firstName} ${user.lastName}!`;
}

const user:User = { firstName: "Sara", lastName: "Ali" };
const greeting: string=greetUser(user)
console.log(greeting)