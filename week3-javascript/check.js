
// Prepared with Claude (AI). It loads practice.js and tests each exercise from exercises.md.

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const file = path.join(__dirname, 'practice.js');
const names = [
    'typeName', 'describeCourse', 'ticketPrice', 'displayName', 'retryLimit',
    'max', 'fizzBuzz', 'evenNumbers', 'oddNumbers', 'countdown',
    'createTicket', 'withStatus', 'initials', 'countKeys',
    'openTitles', 'totalMinutes', 'sortByPriority',
    'sum', 'greet', 'parseAge', 'safeAge', 'person',
];

let loaded;
try {
    const source = fs.readFileSync(file, 'utf8');
    new vm.Script(source, { filename: file });   // reports a syntax error against practice.js itself
    const picks = names.map(name => `${name}: typeof ${name} === 'undefined' ? undefined : ${name}`);
    loaded = vm.runInThisContext(`${source}\n;({ ${picks.join(', ')} });`, { filename: file });
} catch (error) {
    if (error.code === 'ENOENT') {
        console.log('practice.js was not found next to check.js.');
    } else {
        console.log('practice.js could not be loaded:');
        const shown = [];
        for (const line of String(error.stack).split('\n')) {
            if (line.trim().startsWith('at ') && !line.includes('practice.js')) break;
            shown.push(line);
        }
        console.log(shown.join('\n'));
    }
    process.exit(1);
}

const {
    typeName, describeCourse, ticketPrice, displayName, retryLimit,
    max, fizzBuzz, evenNumbers, oddNumbers, countdown,
    createTicket, withStatus, initials, countKeys,
    openTitles, totalMinutes, sortByPriority,
    sum, greet, parseAge, safeAge, person,
} = loaded;

let passed = 0;
let total = 0;

function exercise(label, test) {
    total++;
    let problem = '';
    try {
        for (const [actual, expected] of test()) {
            if (JSON.stringify(actual) !== JSON.stringify(expected)) {
                problem = `expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`;
                break;
            }
        }
    } catch (error) {
        problem = `error: ${error.message}`;
    }
    if (problem === '') passed++;
    console.log(`${problem === '' ? 'PASS' : 'FAIL'}  ${label}`);
    if (problem !== '') console.log(`      ${problem}`);
}

exercise(' 1. typeName', () => [
    [typeName(5), 'number'],
    [typeName('five'), 'string'],
    [typeName(true), 'boolean'],
    [typeName(undefined), 'undefined'],
    [typeName(null), 'null'],
    [typeName({}), 'object'],
]);

exercise(' 2. describeCourse', () => [
    [describeCourse({ name: 'HTML', hours: 4 }), 'HTML takes 4 hours'],
    [describeCourse({ name: 'JavaScript', hours: 3.5 }), 'JavaScript takes 3.5 hours'],
]);

exercise(' 3. ticketPrice', () => [
    [ticketPrice(10), 20],
    [ticketPrice(17), 20],
    [ticketPrice(18), 35],
    [ticketPrice(40), 35],
]);

exercise(' 4. displayName', () => [
    [displayName('Andy', 'Andrew Pop'), 'Andy'],
    [displayName('', 'Ana Pop'), 'Ana Pop'],
    [displayName(undefined, 'Ana Pop'), 'Ana Pop'],
]);

exercise(' 5. retryLimit', () => [
    [retryLimit(5), 5],
    [retryLimit(0), 0],
    [retryLimit(null), 3],
    [retryLimit(undefined), 3],
]);

exercise(' 6. max', () => [
    [max(2, 9), 9],
    [max(9, 2), 9],
    [max(-1, -5), -1],
    [max(4, 4), 4],
]);

exercise(' 7. fizzBuzz', () => [
    [fizzBuzz(3), 'Fizz'],
    [fizzBuzz(10), 'Buzz'],
    [fizzBuzz(30), 'FizzBuzz'],
    [fizzBuzz(7), 7],
]);

exercise(' 8. evenNumbers', () => [
    [evenNumbers([1, 2, 3, 4, 5, 6]), [2, 4, 6]],
    [evenNumbers([1, 3]), []],
]);

exercise(' 9. oddNumbers', () => [
    [oddNumbers([1, 2, 3, 4, 5, 6]), [1, 3, 5]],
    [oddNumbers([2, 4]), []],
]);

exercise('10. countdown', () => [
    [countdown(3), [3, 2, 1]],
    [countdown(1), [1]],
    [countdown(0), []],
]);

exercise('11. createTicket', () => {
    const ticket = createTicket(7, 'Login fails');
    const before = [ticket.id, ticket.title, ticket.status];
    ticket.close();
    const other = createTicket(8, 'Reset password');
    return [
        [before, [7, 'Login fails', 'open']],
        [ticket.status, 'closed'],
        [other.status, 'open'],
    ];
});

exercise('12. withStatus', () => {
    const original = { id: 7, status: 'open' };
    const copy = withStatus(original, 'closed');
    return [
        [copy, { id: 7, status: 'closed' }],
        [original, { id: 7, status: 'open' }],
        [copy === original, false],
    ];
});

exercise('13. initials', () => [
    [initials('Ada Lovelace'), 'AL'],
    [initials('  ana pop '), 'AP'],
]);

exercise('14. countKeys', () => [
    [countKeys({ a: 1, b: 2 }), 2],
    [countKeys({}), 0],
    [countKeys({ id: 1, name: 'x', open: true }), 3],
]);

exercise('15. openTitles', () => [
    [openTitles([
        { title: 'Login fails', status: 'open' },
        { title: 'Slow page', status: 'closed' },
        { title: 'Wrong email', status: 'open' },
    ]), ['Login fails', 'Wrong email']],
    [openTitles([]), []],
]);

exercise('16. totalMinutes', () => [
    [totalMinutes([{ minutes: 12 }, { minutes: 30 }, { minutes: 3 }]), 45],
    [totalMinutes([]), 0],
]);

exercise('17. sortByPriority', () => {
    const tickets = [
        { id: 'a', priority: 10 },
        { id: 'b', priority: 1 },
        { id: 'c', priority: 2 },
    ];
    const sorted = sortByPriority(tickets);
    return [
        [sorted.map(t => t.id), ['b', 'c', 'a']],
        [tickets.map(t => t.id), ['a', 'b', 'c']],
    ];
});

exercise('18. sum', () => [
    [sum(1, 2, 3), 6],
    [sum(10), 10],
    [sum(), 0],
]);

exercise('19. greet', () => [
    [greet('Ana'), 'Hello, Ana'],
    [greet(), 'Hello, guest'],
]);

exercise('20. parseAge and safeAge', () => {
    let message = 'nothing was thrown';
    try {
        parseAge('abc');
    } catch (error) {
        message = error.message;
    }
    return [
        [parseAge(30), 30],
        [message, 'Invalid age'],
        [safeAge(30), 30],
        [safeAge('abc'), -1],
        [safeAge(200), -1],
    ];
});

exercise('21. fullName getter and setter', () => {
    const first = person.fullName;
    person.fullName = 'Grace Hopper';
    return [
        [first, 'Ada Lovelace'],
        [[person.firstName, person.lastName], ['Grace', 'Hopper']],
        [person.fullName, 'Grace Hopper'],
    ];
});

console.log(`\n${passed} of ${total} exercises passing`);
