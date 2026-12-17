function typeName(value) {
 if (value === null) {
        return "null";
    }

    return typeof value;
}

function describeCourse(course) {
    return `${course.name} takes ${course.hours} hours`;
}

const course = { name: 'HTML', hours: 4 };

console.log(describeCourse(course));

function ticketPrice(age) {
    return age < 18 ? 20 : 35;
}


function displayName(nickname, fullName) {
return nickname || fullName;
}

function retryLimit(configured) {
return configured ?? 3;
}

function max(a, b) {
return a> b ? a : b;
}

function fizzBuzz(number) {
if(number % 3 === 0 && number % 5 === 0){
    return "Fizzbuzz";
}
if (number % 3 === 0){
    return "Fizz";
}
if(number % 5 === 0){
    return "Buzz";
}
return number
}

function evenNumbers(numbers) {
    let result = [];
for(let x of numbers){
    if(x%2 === 0){
        result.push(x);
    }
}
return result
}

function oddNumbers(numbers) {
let result = [];
for(let y of numbers){
    if(y%2 != 0){
        result.push(y);
    }
}
return result
}

function countdown(from) {
    let result = [];

    while(from >= 1){
        result.push(from);
        from--;
    }
    return result;

}

function createTicket(id, title) {
    return{
        id: id,
        title: title,
        status: "open",

        close(){
            this.status = "closed";
        }
    }

}

function withStatus(ticket, status) {
return{
    ...ticket,
    status: status
};
}

function initials(fullName) {
return fullName
.trim()
.split(/\s+/)
.map(word => word[0])
.join('')
.toUpperCase();

}

function countKeys(object) {
return Object.keys(object).length;
}

function openTitles(tickets) {
return tickets
.filter(ticket => ticket.status === "open")
.map(ticket => ticket.title);
}

function totalMinutes(calls) {
return calls.reduce((total, call) => total + call.minutes, 0);
}

function sortByPriority(tickets) {
return [...tickets].sort((a, b) => a.priority - b.priority);
}

function sum(...numbers) {
    return numbers.reduce((total,number) => total + number,0);

}

function greet(name = 'guest') {
    return `Hello, ${name}`;

}

function parseAge(value) {
 if (typeof value !== "number" || value < 0 || value > 120) {
        throw new Error("Invalid age");
    }

    return value;
}

function safeAge(value) {
try {
        return parseAge(value);
    } catch (error) {
        return -1;
    }
}

const person = {
    firstName: 'Ada',
    lastName: 'Lovelace',

     get fullName() {
        return `${this.firstName} ${this.lastName}`;
    },

    set fullName(value) {
        const [firstName, lastName] = value.split(" ");
        this.firstName = firstName;
        this.lastName = lastName;
    }
};
