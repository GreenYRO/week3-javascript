# Week 3: JavaScript exercises

> The exercise text here and the checker in `check.js` were prepared with Claude (AI). The solutions in `practice.js` are written by hand.

Each exercise is an empty function in `practice.js`. Write the body, then run `node check.js`, which prints PASS or FAIL for each exercise. The reference for each section is `week3-javascript-notes.md`.

## Section 2: Variables

1. `typeName(value)`: return the type of a value as text, the way `typeof` does, except that `null` must give `'null'` (plain `typeof null` gives `'object'`). `typeName(5)` gives `'number'`.
2. `describeCourse(course)`: take a course object like `{ name: 'HTML', hours: 4 }` and return the text `'HTML takes 4 hours'`.

## Section 3: Operators

3. `ticketPrice(age)`: return 20 for anyone under 18, otherwise 35. Use the ternary operator.
4. `displayName(nickname, fullName)`: return the nickname if there is one, otherwise the full name. An empty string counts as no nickname. Use `||`.
5. `retryLimit(configured)`: return the configured number of retries, or 3 when it is `null` or `undefined`. 0 is a valid setting and must stay 0. Use `??`.

## Section 4: Control flow

6. `max(a, b)`: exercise from the video. Return the larger of two numbers.
7. `fizzBuzz(number)`: exercise from the video. Return `'FizzBuzz'` when the number is divisible by 3 and 5, `'Fizz'` for 3 only, `'Buzz'` for 5 only, and the number itself otherwise.
8. `evenNumbers(numbers)`: exercise from the video. Return a new array with only the even numbers. Use a loop and an `if`. `result.push(x)` adds `x` to the end of an array. `evenNumbers([1, 2, 3, 4])` gives `[2, 4]`.
9. `oddNumbers(numbers)`: the same for the odd numbers.
10. `countdown(from)`: return an array that counts down to 1. Use a `while` loop. `countdown(3)` gives `[3, 2, 1]` and `countdown(0)` gives `[]`.

## Section 5: Objects

11. `createTicket(id, title)`: a factory function. Return a ticket object with the given `id` and `title`, a `status` of `'open'`, and a method `close()` that sets the status to `'closed'`.
12. `withStatus(ticket, status)`: return a copy of the ticket with a different status. The original ticket must not change.
13. `initials(fullName)`: return the initials of a full name, in capitals, ignoring spaces at the start and at the end. `initials('  ana pop ')` gives `'AP'`.
14. `countKeys(object)`: return how many properties an object has. `countKeys({ a: 1, b: 2 })` gives 2.

## Section 6: Arrays

15. `openTitles(tickets)`: from an array of tickets like `{ title: 'Login fails', status: 'open' }`, return the titles of the open ones. Use `filter` and `map`.
16. `totalMinutes(calls)`: from an array of calls like `{ minutes: 12 }`, return the total minutes. Use `reduce`.
17. `sortByPriority(tickets)`: return a new array of tickets sorted by `priority`, lowest number first. The array that was passed in must keep its order.

## Section 7: Functions

18. `sum()`: return the sum of any number of arguments, and 0 with no arguments. Use a rest parameter. `sum(1, 2, 3)` gives 6.
19. `greet()`: return `'Hello, '` followed by the name. With no argument, use the name `'guest'`. Use a default parameter. `greet('Ana')` gives `'Hello, Ana'`.
20. `parseAge(value)` and `safeAge(value)`: `parseAge` returns the value if it is a number from 0 to 120, and otherwise throws `new Error('Invalid age')`. `safeAge` calls `parseAge` inside `try` and `catch` and returns -1 when it throws.
21. `person`: add a getter and a setter named `fullName` to the object. Reading `person.fullName` gives `'Ada Lovelace'`. Assigning `person.fullName = 'Grace Hopper'` updates `firstName` and `lastName`.
