// Code Mario Programming Quiz - 300 Questions (75 per language)
// Educational coding game for learning programming

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 1000;
canvas.height = 600;

let gameState = {
    lives: 5,
    bugs: 0,
    score: 0,
    level: 1,
    character: null,
    language: null,
    isPaused: false,
    gameStarted: false
};

// 300 PROGRAMMING QUESTIONS (75 per language)
const quizzes = {
    python: [
        // PYTHON QUESTIONS (75)
        {q:"What does len('Python') return?",o:["4","5","6","7"],c:2,e:"len('Python') returns 6 - counts all characters!"},
        {q:"Which keyword defines a function in Python?",o:["func","def","function","define"],c:1,e:"'def' is used to define functions in Python!"},
        {q:"What is the output of 5 // 2?",o:["2","2.5","3","Error"],c:0,e:"// is floor division, returns 2 (integer division)!"},
        {q:"How do you start a comment in Python?",o:["//","#","/*","--"],c:1,e:"# starts a single-line comment in Python!"},
        {q:"What does 5 % 2 return?",o:["0","1","2","2.5"],c:1,e:"% is modulo operator, 5 % 2 = 1 (remainder)!"},
        {q:"Which is mutable in Python?",o:["tuple","string","list","int"],c:2,e:"Lists are mutable - can be changed after creation!"},
        {q:"What does range(5) generate?",o:["1-5","0-4","0-5","1-4"],c:1,e:"range(5) generates 0,1,2,3,4 (starts at 0)!"},
        {q:"How to create an empty list?",o:["list()","[]","Both A & B","{}"],c:2,e:"Both list() and [] create empty lists!"},
        {q:"What is print(type(5))?",o:["int","float","str","number"],c:0,e:"type(5) returns <class 'int'>!"},
        {q:"Which creates a dictionary?",o:["[]","()","{}","<>"],c:2,e:"{} creates dictionaries in Python!"},
        {q:"What does 'Python'[0] return?",o:["P","y","Python","Error"],c:0,e:"Indexing starts at 0, returns 'P'!"},
        {q:"How to convert string to int?",o:["str()","int()","float()","num()"],c:1,e:"int() converts strings to integers!"},
        {q:"What is 2 ** 3 in Python?",o:["6","8","9","23"],c:1,e:"** is power operator, 2**3 = 8!"},
        {q:"Which loop iterates over sequences?",o:["while","for","do","loop"],c:1,e:"'for' loops iterate over sequences!"},
        {q:"What does True and False return?",o:["True","False","1","0"],c:1,e:"True and False = False (logical AND)!"},
        {q:"How to import random module?",o:["include random","import random","use random","require random"],c:1,e:"'import random' imports the random module!"},
        {q:"What is the output of bool(0)?",o:["True","False","0","Error"],c:1,e:"0 is falsy in Python, bool(0) = False!"},
        {q:"Which method adds to list?",o:["add()","append()","push()","insert()"],c:1,e:"append() adds items to end of list!"},
        {q:"What does 'ab' * 3 return?",o:["ababab","ab3","abbb","Error"],c:0,e:"String multiplication: 'ab' * 3 = 'ababab'!"},
        {q:"How to get last item of list L?",o:["L[end]","L[-1]","L[last]","L.last()"],c:1,e:"L[-1] gets last item (negative indexing)!"},
        {q:"What is None in Python?",o:["0","False","null value","empty string"],c:2,e:"None represents absence of value (null)!"},
        {q:"Which is immutable?",o:["list","dict","tuple","set"],c:2,e:"Tuples are immutable - cannot be changed!"},
        {q:"What does elif stand for?",o:["else if","elif","error if","end if"],c:0,e:"elif means 'else if' in Python!"},
        {q:"How to define a class?",o:["class Name:","def Name:","function Name:","object Name:"],c:0,e:"'class Name:' defines a class!"},
        {q:"What is self in classes?",o:["this","instance reference","class name","parent"],c:1,e:"self refers to current instance!"},
        {q:"Which opens a file for reading?",o:["open('f','r')","read('f')","file('f')","get('f')"],c:0,e:"open('file', 'r') opens for reading!"},
        {q:"What does list.pop() do?",o:["Add item","Remove last item","Clear list","Copy list"],c:1,e:"pop() removes and returns last item!"},
        {q:"How to create string with quotes?",o:["'It\\'s'","It's","\"It's\"","Both A & C"],c:3,e:"Escape quote or use double quotes!"},
        {q:"What is lambda in Python?",o:["loop","anonymous function","variable","class"],c:1,e:"lambda creates anonymous functions!"},
        {q:"Which is not a data type?",o:["int","float","character","bool"],c:2,e:"Python doesn't have 'character' type!"},
        {q:"What does break do?",o:["End program","Exit loop","Skip iteration","Pause"],c:1,e:"break exits the current loop!"},
        {q:"What is continue in loops?",o:["End loop","Skip to next iteration","Restart","Exit"],c:1,e:"continue skips rest of current iteration!"},
        {q:"How to handle exceptions?",o:["try-catch","try-except","if-error","handle-error"],c:1,e:"try-except handles exceptions in Python!"},
        {q:"What is __init__ method?",o:["Constructor","Destructor","Getter","Setter"],c:0,e:"__init__ is the constructor method!"},
        {q:"Which is correct loop?",o:["for i in range(5):","for(i=0;i<5;i++)","for i to 5:","loop 5:"],c:0,e:"Python uses 'for i in range(5):'!"},
        {q:"What does return do?",o:["Print value","Exit function with value","Loop back","Store value"],c:1,e:"return exits function and returns value!"},
        {q:"How to check if key in dict?",o:["key in dict","dict.has(key)","dict[key]?","key.in(dict)"],c:0,e:"'key in dict' checks if key exists!"},
        {q:"What is list comprehension?",o:["Compress list","Create list in one line","Sort list","Copy list"],c:1,e:"List comprehension creates lists concisely!"},
        {q:"What does sorted() return?",o:["Nothing","New sorted list","Modifies original","Index"],c:1,e:"sorted() returns new sorted list!"},
        {q:"Which creates a set?",o:["[]","{}","set()","Both B & C"],c:3,e:"{} or set() creates sets (unique items)!"},
        {q:"What is pip?",o:["Python command","Package installer","IDE","Debugger"],c:1,e:"pip installs Python packages!"},
        {q:"How to create multiline string?",o:["'''text'''","\\ntext","\"\"\"text\"\"\"","Both A & C"],c:3,e:"Triple quotes create multiline strings!"},
        {q:"What does with statement do?",o:["Loop","Context manager","Conditional","Import"],c:1,e:"'with' manages resources (context manager)!"},
        {q:"Which is correct?",o:["if x=5:","if x==5:","if x===5:","if(x==5)"],c:1,e:"Use == for comparison, = is assignment!"},
        {q:"What is enumerate() for?",o:["Count items","Get index & value","Sort list","Filter list"],c:1,e:"enumerate() gives index and value!"},
        {q:"How to concatenate strings?",o:["str1 + str2","str1.add(str2)","concat(str1,str2)","str1 & str2"],c:0,e:"+ operator concatenates strings!"},
        {q:"What is *args in functions?",o:["Required args","Variable args","Keyword args","Default args"],c:1,e:"*args accepts variable number of arguments!"},
        {q:"What does ** do in dicts?",o:["Power","Unpack dict","Multiply","Comment"],c:1,e:"** unpacks dictionaries!"},
        {q:"Which is not a loop?",o:["for","while","do-while","All are loops"],c:2,e:"Python doesn't have do-while loops!"},
        {q:"What is zip() function?",o:["Compress","Combine iterables","Extract","Archive"],c:1,e:"zip() combines multiple iterables!"},
        {q:"How to check type?",o:["typeof()","type()","gettype()","checktype()"],c:1,e:"type() returns object's type!"},
        {q:"What is pass keyword?",o:["Skip","Null operation","Exit","Error"],c:1,e:"pass is null operation (placeholder)!"},
        {q:"Which is global keyword?",o:["Makes var global","Imports global","Deletes var","None"],c:0,e:"global declares variable as global!"},
        {q:"What does map() do?",o:["Create map","Apply function to items","Filter items","Sort items"],c:1,e:"map() applies function to each item!"},
        {q:"How to reverse a list?",o:["list.reverse()","reverse(list)","list[::-1]","Both A & C"],c:3,e:"Both reverse() and [::-1] work!"},
        {q:"What is generator?",o:["Function that yields","Creates lists","Randomizer","Iterator"],c:0,e:"Generators yield values one at a time!"},
        {q:"Which is decorator?",o:["@function","#function","*function","%function"],c:0,e:"@ denotes decorators in Python!"},
        {q:"What does is operator do?",o:["Equality","Identity check","Type check","Assignment"],c:1,e:"'is' checks if same object (identity)!"},
        {q:"How to remove from list?",o:["delete","remove()","pop()","Both B & C"],c:3,e:"Both remove() and pop() work!"},
        {q:"What is __str__ method?",o:["String conversion","Constructor","Comparator","Iterator"],c:0,e:"__str__ returns string representation!"},
        {q:"Which is falsy?",o:["[]","0","''","All of these"],c:3,e:"Empty list, 0, empty string all falsy!"},
        {q:"What is slice notation?",o:["list[start:end]","list(start,end)","list{start:end}","list<start:end>"],c:0,e:"list[start:end] is slice notation!"},
        {q:"How to copy a list?",o:["list2=list1","list2=list1.copy()","list2=list1[:]","B or C"],c:3,e:"copy() or [:] creates new list!"},
        {q:"What does any() return?",o:["Any item","True if any true","Count","First item"],c:1,e:"any() returns True if any element is true!"},
        {q:"What is all() function?",o:["All items","True if all true","Count","Last item"],c:1,e:"all() returns True if all elements true!"},
        {q:"Which imports everything?",o:["import *","from module import *","import all","get *"],c:1,e:"'from module import *' imports everything!"},
        {q:"What is __name__?",o:["Function name","Module name","Variable","Class name"],c:1,e:"__name__ contains module name!"},
        {q:"How to format strings?",o:["f'text {var}'","\"{}\".format(var)","% formatting","All of these"],c:3,e:"f-strings, format(), and % all work!"},
        {q:"What is assert?",o:["Assignment","Test condition","Loop","Import"],c:1,e:"assert tests if condition is true!"},
        {q:"Which is not built-in?",o:["len","print","count","type"],c:2,e:"count is not a built-in function!"},
        {q:"What does yield do?",o:["Return value","Generate value","Stop","Loop"],c:1,e:"yield produces values in generator!"},
        {q:"How to raise exception?",o:["throw","raise","error","exception"],c:1,e:"'raise' raises exceptions in Python!"},
        {q:"What is property decorator?",o:["Getter method","Setter method","Managed attribute","All"],c:3,e:"@property creates managed attributes!"},
        {q:"Which is object-oriented?",o:["Python","All languages","C","Assembly"],c:0,e:"Python supports OOP!"},
        {q:"What is staticmethod?",o:["Class method","No self param","Static variable","Constant"],c:1,e:"@staticmethod doesn't need self!"}
    ],
    
    javascript: [
        // JAVASCRIPT QUESTIONS (75)
        {q:"What does === check?",o:["Equality","Strict equality","Assignment","Comparison"],c:1,e:"=== checks value AND type (strict equality)!"},
        {q:"How to declare variable?",o:["var x","let x","const x","All of these"],c:3,e:"var, let, and const all declare variables!"},
        {q:"What is null in JavaScript?",o:["0","undefined","absence of value","empty"],c:2,e:"null represents intentional absence of value!"},
        {q:"Which is falsy?",o:["0","''","false","All of these"],c:3,e:"0, empty string, and false are all falsy!"},
        {q:"What does typeof 'text' return?",o:["text","string","String","str"],c:1,e:"typeof returns 'string' (lowercase)!"},
        {q:"How to create array?",o:["[]","new Array()","Array()","All of these"],c:3,e:"[], new Array(), Array() all create arrays!"},
        {q:"What is arr.length for [1,2,3]?",o:["2","3","4","undefined"],c:1,e:"length property returns 3 (number of elements)!"},
        {q:"Which is function declaration?",o:["function f(){}","let f=()=>{}","const f=function(){}","All"],c:3,e:"All are valid function declarations!"},
        {q:"What does '5' + 3 return?",o:["8","53","'53'","Error"],c:2,e:"String concatenation: '5' + 3 = '53'!"},
        {q:"What is NaN?",o:["Not a Number","Null","Zero","Error"],c:0,e:"NaN means 'Not a Number' (failed numeric operation)!"},
        {q:"How to add to array end?",o:["push()","add()","append()","insert()"],c:0,e:"push() adds elements to array end!"},
        {q:"What does parseInt('10') return?",o:["'10'","10","10.0","Error"],c:1,e:"parseInt() converts string to integer 10!"},
        {q:"Which creates object?",o:["{}","new Object()","Object.create()","All"],c:3,e:"All three methods create objects!"},
        {q:"What is this keyword?",o:["Current object","Window","Parent","Class"],c:0,e:"'this' refers to current object context!"},
        {q:"How to check if array?",o:["typeof arr","Array.isArray(arr)","arr.isArray()","is_array(arr)"],c:1,e:"Array.isArray() checks if variable is array!"},
        {q:"What does '5' == 5 return?",o:["true","false","Error","undefined"],c:0,e:"== does type coercion, returns true!"},
        {q:"Which loop iterates array?",o:["for","forEach","for...of","All"],c:3,e:"All can iterate arrays!"},
        {q:"What is arrow function?",o:["->","=>","::","~>"],c:1,e:"=> creates arrow functions (short syntax)!"},
        {q:"How to get array length?",o:[".length",".size()",".count()","len()"],c:0,e:".length property gives array size!"},
        {q:"What does Boolean(0) return?",o:["true","false","0","null"],c:1,e:"0 is falsy, Boolean(0) returns false!"},
        {q:"Which is undefined?",o:["Undeclared var","null","0","false"],c:0,e:"Undeclared/uninitialized variables are undefined!"},
        {q:"What is console.log()?",o:["Print to console","Error log","Debug","All"],c:0,e:"console.log() outputs to console!"},
        {q:"How to remove last array item?",o:["pop()","shift()","remove()","delete()"],c:0,e:"pop() removes and returns last item!"},
        {q:"What is let vs var?",o:["Same","Block scope vs function","Type","Speed"],c:1,e:"let is block-scoped, var is function-scoped!"},
        {q:"Which is comparison operator?",o:["=","==","===","Both B & C"],c:3,e:"== and === are comparison operators!"},
        {q:"What does JSON.stringify do?",o:["Parse JSON","Convert to JSON string","Format","Validate"],c:1,e:"JSON.stringify() converts object to JSON string!"},
        {q:"How to convert to number?",o:["Number()","parseInt()","parseFloat()","All"],c:3,e:"All three convert to numbers!"},
        {q:"What is template literal?",o:["`text ${var}`","'text'","\"text\"","'text'+var"],c:0,e:"Backticks create template literals with ${} !"},
        {q:"Which is NOT primitive?",o:["string","number","object","boolean"],c:2,e:"Objects are not primitive types!"},
        {q:"What does ++ do?",o:["Add","Increment by 1","Multiply","Concatenate"],c:1,e:"++ increments variable by 1!"},
        {q:"How to define constant?",o:["const","let","var","final"],c:0,e:"const declares constants (can't reassign)!"},
        {q:"What is callback function?",o:["Function passed as arg","Return function","Async function","Error handler"],c:0,e:"Callback is function passed to another function!"},
        {q:"Which creates promise?",o:["new Promise()","Promise()","async()","await"],c:0,e:"new Promise() creates promises!"},
        {q:"What does await do?",o:["Wait for promise","Sleep","Stop","Pause"],c:0,e:"await pauses until promise resolves!"},
        {q:"How to handle errors?",o:["try-catch","if-else","error()","check()"],c:0,e:"try-catch handles exceptions!"},
        {q:"What is spread operator?",o:["...","::","**","++"],c:0,e:"... spreads array/object elements!"},
        {q:"Which is array method?",o:["map()","filter()","reduce()","All"],c:3,e:"map, filter, reduce are array methods!"},
        {q:"What does String() do?",o:["Create string","Convert to string","Check string","Split string"],c:1,e:"String() converts values to strings!"},
        {q:"How to check undefined?",o:["x===undefined","typeof x==='undefined'","x==null","Both A & B"],c:3,e:"Both x===undefined and typeof work!"},
        {q:"What is DOM?",o:["Data Object","Document Object Model","Database","Debug"],c:1,e:"DOM represents HTML document structure!"},
        {q:"How to get element by ID?",o:["getElementById()","getElement()","findById()","#id"],c:0,e:"document.getElementById() gets element by ID!"},
        {q:"What is event listener?",o:["Watches events","Creates events","Logs events","Stops events"],c:0,e:"Event listeners watch and respond to events!"},
        {q:"Which is logical operator?",o:["&&","||","!","All"],c:3,e:"&&, ||, and ! are logical operators!"},
        {q:"What does Math.random() return?",o:["0-1","1-10","Random int","0-100"],c:0,e:"Math.random() returns number between 0 and 1!"},
        {q:"How to round number down?",o:["Math.floor()","Math.round()","Math.ceil()","Math.down()"],c:0,e:"Math.floor() rounds down!"},
        {q:"What is closure?",o:["Function inside function","Closed function","End function","Loop"],c:0,e:"Closure is function accessing outer scope!"},
        {q:"Which is string method?",o:["split()","slice()","toUpperCase()","All"],c:3,e:"All are string methods!"},
        {q:"What does arr.join() do?",o:["Merge arrays","Convert to string","Add item","Sort"],c:1,e:"join() converts array to string!"},
        {q:"How to check if number?",o:["isNaN()","typeof","Number.isNaN()","Both B & C"],c:3,e:"typeof and Number.isNaN() check numbers!"},
        {q:"What is destructuring?",o:["Break code","Unpack values","Delete","Create"],c:1,e:"Destructuring unpacks array/object values!"},
        {q:"Which is ternary operator?",o:["?:","if-else","switch","&&"],c:0,e:"?: is ternary operator (condition ? true : false)!"},
        {q:"What does slice() do?",o:["Extract portion","Delete","Add","Sort"],c:0,e:"slice() extracts portion of array/string!"},
        {q:"How to create function?",o:["function f(){}","let f=()=>{}","const f=function(){}","All"],c:3,e:"All are valid function declarations!"},
        {q:"What is hoisting?",o:["Moving declarations up","Lifting","Optimization","Error"],c:0,e:"Hoisting moves declarations to top of scope!"},
        {q:"Which is NOT loop?",o:["for","while","do-while","if"],c:3,e:"if is conditional, not a loop!"},
        {q:"What does trim() do?",o:["Remove spaces","Shorten","Delete","Format"],c:0,e:"trim() removes whitespace from string ends!"},
        {q:"How to convert to boolean?",o:["Boolean()","!!value","Both A & B","toBool()"],c:2,e:"Boolean() or !! converts to boolean!"},
        {q:"What is prototype?",o:["First version","Object template","Parent","Class"],c:1,e:"Prototype is object's template/blueprint!"},
        {q:"Which is async keyword?",o:["async","await","promise","callback"],c:0,e:"async declares asynchronous function!"},
        {q:"What does Object.keys() return?",o:["Values","Keys array","Entries","Length"],c:1,e:"Object.keys() returns array of keys!"},
        {q:"How to check if key exists?",o:["key in obj","obj.has(key)","obj[key]?","hasKey()"],c:0,e:"'key in obj' checks if key exists!"},
        {q:"What is Set in JavaScript?",o:["Array","Unique values","Object","List"],c:1,e:"Set stores unique values only!"},
        {q:"Which is comparison?",o:["=","==","===","Both B & C"],c:3,e:"== and === compare values!"},
        {q:"What does forEach do?",o:["Loop array","Find item","Sort","Filter"],c:0,e:"forEach() iterates array executing callback!"},
        {q:"How to get first array item?",o:["arr[0]","arr.first()","arr.get(0)","first(arr)"],c:0,e:"arr[0] gets first element (zero-indexed)!"},
        {q:"What is scope?",o:["Variable visibility","Function range","Block","All"],c:3,e:"Scope determines variable accessibility!"},
        {q:"Which is ES6 feature?",o:["Arrow functions","let/const","Template literals","All"],c:3,e:"All are ES6 (ES2015) features!"},
        {q:"What does indexOf return?",o:["Index or -1","Index or 0","Boolean","Item"],c:0,e:"indexOf() returns index or -1 if not found!"},
        {q:"How to create class?",o:["class Name{}","function Name(){}","new Class()","object Name"],c:0,e:"class Name {} creates classes!"},
        {q:"What is super keyword?",o:["Parent class","Top level","Global","Admin"],c:0,e:"super calls parent class methods!"},
        {q:"Which is module import?",o:["import","require","include","use"],c:0,e:"import (ES6) or require (CommonJS) load modules!"},
        {q:"What does export do?",o:["Send data","Make available","Save","Print"],c:1,e:"export makes functions/variables available to other modules!"},
        {q:"How to check array empty?",o:["arr.length===0","isEmpty(arr)","arr==[]","arr===[]"],c:0,e:"Check arr.length===0 for empty array!"}
    ],
    
    java: [
        // JAVA QUESTIONS (75)
        {q:"What does public static void main() do?",o:["Entry point","Exit point","Constructor","Method"],c:0,e:"main() is program entry point!"},
        {q:"How to print in Java?",o:["print()","console.log()","System.out.println()","echo"],c:2,e:"System.out.println() prints to console!"},
        {q:"Which is primitive type?",o:["String","int","Integer","Array"],c:1,e:"int is primitive, Integer is wrapper class!"},
        {q:"What is class keyword?",o:["Define class","Import","Package","Method"],c:0,e:"class keyword defines a class!"},
        {q:"How to create object?",o:["new ClassName()","ClassName()","create ClassName","make ClassName"],c:0,e:"new ClassName() creates object instance!"},
        {q:"What does void mean?",o:["Empty","Returns nothing","Zero","Null"],c:1,e:"void means method returns no value!"},
        {q:"Which is access modifier?",o:["public","private","protected","All"],c:3,e:"public, private, protected are access modifiers!"},
        {q:"What is String in Java?",o:["Primitive","Object","Both","Neither"],c:1,e:"String is an object (reference type)!"},
        {q:"How to get String length?",o:[".length",".length()",".size()","len()"],c:1,e:".length() method returns string length!"},
        {q:"What is == vs .equals()?",o:["Same","Reference vs value","Type vs value","No difference"],c:1,e:"== checks reference, .equals() checks value!"},
        {q:"Which is loop?",o:["for","while","do-while","All"],c:3,e:"All are loop types in Java!"},
        {q:"What is ArrayList?",o:["Array","Dynamic array","List","Collection"],c:1,e:"ArrayList is resizable array implementation!"},
        {q:"How to declare array?",o:["int[] arr","int arr[]","Both A & B","array int"],c:2,e:"Both int[] arr and int arr[] work!"},
        {q:"What is constructor?",o:["Initializes object","Destroys object","Method","Variable"],c:0,e:"Constructor initializes new objects!"},
        {q:"Which is wrapper class?",o:["int","Integer","both","neither"],c:1,e:"Integer wraps primitive int!"},
        {q:"What does static mean?",o:["Constant","Class level","Cannot change","Final"],c:1,e:"static belongs to class, not instance!"},
        {q:"How to import class?",o:["import package.Class;","include Class","using Class","require Class"],c:0,e:"import package.Class; imports classes!"},
        {q:"What is inheritance?",o:["Copy class","Extend class","Include class","Merge class"],c:1,e:"Inheritance extends parent class!"},
        {q:"Which keyword extends class?",o:["extends","implements","inherits","from"],c:0,e:"extends keyword for class inheritance!"},
        {q:"What is interface?",o:["Class","Contract","Abstract","All"],c:1,e:"Interface is contract of methods!"},
        {q:"How to implement interface?",o:["extends","implements","uses","inherits"],c:1,e:"implements keyword for interfaces!"},
        {q:"What is abstract class?",o:["Cannot instantiate","Template","Partial implementation","All"],c:3,e:"Abstract classes are templates with partial implementation!"},
        {q:"Which is final variable?",o:["Constant","Mutable","Static","Public"],c:0,e:"final makes variable constant!"},
        {q:"What does this refer to?",o:["Current object","Parent","Class","Method"],c:0,e:"this refers to current object instance!"},
        {q:"How to handle exception?",o:["try-catch","if-error","handle","catch-all"],c:0,e:"try-catch blocks handle exceptions!"},
        {q:"What is throw keyword?",o:["Handle error","Throw exception","Catch error","Log error"],c:1,e:"throw raises an exception!"},
        {q:"Which is checked exception?",o:["NullPointer","IOException","ArrayIndex","All"],c:1,e:"IOException is checked at compile time!"},
        {q:"What is finally block?",o:["Last catch","Always executes","Optional","Error handler"],c:1,e:"finally always executes after try-catch!"},
        {q:"How to create thread?",o:["extends Thread","implements Runnable","Both A & B","new Thread()"],c:2,e:"Both extending Thread and implementing Runnable work!"},
        {q:"What is super keyword?",o:["Parent class","Top class","Super user","Admin"],c:0,e:"super refers to parent class!"},
        {q:"Which is polymorphism?",o:["Many forms","Inheritance","Encapsulation","Abstraction"],c:0,e:"Polymorphism means many forms!"},
        {q:"What is method overloading?",o:["Same name, diff params","Override method","Extend method","Implement"],c:0,e:"Overloading: same name, different parameters!"},
        {q:"What is method overriding?",o:["Redefine parent method","Add method","Remove method","Hide method"],c:0,e:"Overriding redefines parent class method!"},
        {q:"Which is encapsulation?",o:["Hide data","Show data","Delete data","Copy data"],c:0,e:"Encapsulation hides internal data!"},
        {q:"What are getters/setters?",o:["Access methods","Constructors","Destructors","Utilities"],c:0,e:"Getters and setters access private fields!"},
        {q:"How to make variable private?",o:["private int x;","int private x;","x private;","private(x)"],c:0,e:"private modifier makes variable private!"},
        {q:"What is package?",o:["Group of classes","Folder","Library","All"],c:3,e:"Package groups related classes!"},
        {q:"Which is default access?",o:["public","private","protected","package-private"],c:3,e:"Default is package-private (no modifier)!"},
        {q:"What is main() signature?",o:["public static void main(String[] args)","void main()","static main()","public main()"],c:0,e:"public static void main(String[] args) is correct!"},
        {q:"How to convert String to int?",o:["Integer.parseInt()","int()","toInt()","convert()"],c:0,e:"Integer.parseInt() converts String to int!"},
        {q:"What is null in Java?",o:["0","Empty","No reference","False"],c:2,e:"null means no object reference!"},
        {q:"Which is comparison?",o:["=","==","===","eq"],c:1,e:"== compares values (or references for objects)!"},
        {q:"What does break do?",o:["Exit loop","Skip iteration","End program","Pause"],c:0,e:"break exits current loop!"},
        {q:"What is continue?",o:["Next iteration","Exit loop","Restart","Pause"],c:0,e:"continue skips to next iteration!"},
        {q:"How to get array length?",o:[".length",".length()",".size()","len()"],c:0,e:".length property gives array size!"},
        {q:"What is Scanner class?",o:["Read input","Scan files","Search","Print"],c:0,e:"Scanner reads user input!"},
        {q:"Which reads line?",o:["nextLine()","readLine()","getLine()","scanLine()"],c:0,e:"nextLine() reads full line of input!"},
        {q:"What is StringBuilder?",o:["String builder","Mutable string","Formatter","Array"],c:1,e:"StringBuilder creates mutable strings!"},
        {q:"Which is immutable?",o:["ArrayList","String","Array","HashMap"],c:1,e:"Strings are immutable in Java!"},
        {q:"What does final method mean?",o:["Last method","Cannot override","Constant","Static"],c:1,e:"final methods cannot be overridden!"},
        {q:"How to create constant?",o:["final","const","static","readonly"],c:0,e:"final keyword creates constants!"},
        {q:"What is HashMap?",o:["Array","Key-value pairs","List","Set"],c:1,e:"HashMap stores key-value pairs!"},
        {q:"Which is Set?",o:["Ordered list","Unique elements","Array","Queue"],c:1,e:"Set stores unique elements only!"},
        {q:"What does instanceof check?",o:["Type","Value","Reference","Size"],c:0,e:"instanceof checks if object is instance of class!"},
        {q:"How to cast object?",o:["(Type)object","object as Type","cast(object)","Type.cast()"],c:0,e:"(Type)object casts to Type!"},
        {q:"What is generic type?",o:["<T>","Any type","Template","Variable"],c:0,e:"<T> denotes generic type parameter!"},
        {q:"Which is collection?",o:["List","Set","Map","All"],c:3,e:"List, Set, Map are all collections!"},
        {q:"What does equals() do?",o:["Compare objects","Assign","Copy","Check null"],c:0,e:"equals() compares object content!"},
        {q:"How to create enum?",o:["enum Name{}","class Name{}","interface Name{}","type Name{}"],c:0,e:"enum Name {} defines enumeration!"},
        {q:"What is lambda expression?",o:["->","Anonymous function","Arrow","Shortcut"],c:1,e:"Lambda -> creates anonymous function!"},
        {q:"Which is stream operation?",o:["map()","filter()","reduce()","All"],c:3,e:"map, filter, reduce are stream operations!"},
        {q:"What does synchronized do?",o:["Thread-safe","Fast","Ordered","Public"],c:0,e:"synchronized makes method thread-safe!"},
        {q:"How to compare strings?",o:[".equals()","==","compare()","is()"],c:0,e:".equals() compares string content!"},
        {q:"What is autoboxing?",o:["Auto convert","Auto import","Auto cast","Auto box"],c:0,e:"Autoboxing converts primitive to wrapper!"},
        {q:"Which is annotation?",o:["@Override","#Override","%Override","*Override"],c:0,e:"@ denotes annotations like @Override!"},
        {q:"What does @Override do?",o:["Marks override","Creates method","Imports","Extends"],c:0,e:"@Override marks overridden method!"},
        {q:"How to create package?",o:["package name;","import package;","create package;","new package"],c:0,e:"package name; declares package!"},
        {q:"What is default value of int?",o:["null","0","1","undefined"],c:1,e:"Default int value is 0!"},
        {q:"Which is boolean value?",o:["true","True","1","yes"],c:0,e:"true (lowercase) is boolean value!"},
        {q:"What does && do?",o:["Logical AND","Bitwise AND","Concatenate","Compare"],c:0,e:"&& is logical AND operator!"},
        {q:"How to create 2D array?",o:["int[][] arr","int arr[][]","Both A & B","array[2]"],c:2,e:"Both int[][] and int arr[][] work!"},
        {q:"What is varargs?",o:["Variable arguments","Variable array","Variable list","Array args"],c:0,e:"Varargs (Type...) accepts variable arguments!"},
        {q:"Which is ternary operator?",o:["?:","if-else","switch","&&"],c:0,e:"?: is ternary (condition ? true : false)!"},
        {q:"What does % operator do?",o:["Divide","Modulo","Percentage","Multiply"],c:1,e:"% returns remainder (modulo)!"},
        {q:"How to comment in Java?",o:["//","#","/**/","Both A & C"],c:3,e:"// single-line, /**/ multi-line comments!"}
    ],
    
    cpp: [
        // C++ QUESTIONS (75)
        {q:"What is cout used for?",o:["Input","Output","Comment","Include"],c:1,e:"cout outputs to console!"},
        {q:"How to include library?",o:["#include <lib>","import lib","using lib","require lib"],c:0,e:"#include <library> includes headers!"},
        {q:"What does cin do?",o:["Output","Input","Count","Clear"],c:1,e:"cin reads user input!"},
        {q:"Which is correct?",o:["cout<<x;","print(x)","System.out(x)","console.log(x)"],c:0,e:"cout << x outputs variable x!"},
        {q:"What is namespace std?",o:["Standard library","String","System","Storage"],c:0,e:"std is standard library namespace!"},
        {q:"How to use namespace?",o:["using namespace std;","import std","include std","require std"],c:0,e:"using namespace std; imports std!"},
        {q:"What is int main()?",o:["Integer method","Entry point","Main class","Constructor"],c:1,e:"int main() is program entry point!"},
        {q:"Which is return type?",o:["int","void","double","All"],c:3,e:"int, void, double are return types!"},
        {q:"What does & mean in params?",o:["AND","Address","Reference","Pointer"],c:2,e:"& creates reference parameter!"},
        {q:"What is pointer?",o:["Variable","Memory address","Function","Array"],c:1,e:"Pointer stores memory address!"},
        {q:"How to declare pointer?",o:["int* p","int p*","pointer p","*int p"],c:0,e:"int* p declares integer pointer!"},
        {q:"What does * do with pointers?",o:["Multiply","Dereference","Declare","Address"],c:1,e:"* dereferences pointer (gets value)!"},
        {q:"What is new keyword?",o:["Create variable","Allocate memory","Delete","Initialize"],c:1,e:"new allocates dynamic memory!"},
        {q:"What does delete do?",o:["Remove","Free memory","Erase","Clear"],c:1,e:"delete frees allocated memory!"},
        {q:"Which is array declaration?",o:["int arr[5]","int[5] arr","array<int,5>","Both A & C"],c:3,e:"Both int arr[5] and array<int,5> work!"},
        {q:"What is endl?",o:["End line","End loop","End if","End file"],c:0,e:"endl ends line and flushes buffer!"},
        {q:"How to create class?",o:["class Name{}","struct Name{}","Both A & B","object Name"],c:2,e:"Both class and struct create types!"},
        {q:"What is public vs private?",o:["Access levels","Types","Modifiers","All"],c:0,e:"public/private control access!"},
        {q:"Which is constructor?",o:["ClassName()","~ClassName()","main()","init()"],c:0,e:"ClassName() is constructor!"},
        {q:"What is destructor?",o:["~ClassName()","delete()","destroy()","end()"],c:0,e:"~ClassName() is destructor!"},
        {q:"How to access member?",o:[".","->","::","Both A & B"],c:3,e:". for objects, -> for pointers!"},
        {q:"What is :: operator?",o:["Scope resolution","Assignment","Comparison","Address"],c:0,e:":: is scope resolution operator!"},
        {q:"Which is inheritance?",o:[": public Base","extends Base","inherits Base","from Base"],c:0,e:": public Base inherits from Base!"},
        {q:"What is virtual function?",o:["Can override","Private","Static","Abstract"],c:0,e:"virtual allows function override!"},
        {q:"What is pure virtual?",o:["= 0","virtual","abstract","interface"],c:0,e:"= 0 makes function pure virtual!"},
        {q:"How to make constant?",o:["const","final","static","readonly"],c:0,e:"const creates constants!"},
        {q:"What is static variable?",o:["Class variable","Constant","Local","Global"],c:0,e:"static persists across calls!"},
        {q:"Which is loop?",o:["for","while","do-while","All"],c:3,e:"for, while, do-while are loops!"},
        {q:"What does break do?",o:["Exit loop","Skip iteration","End program","Pause"],c:0,e:"break exits current loop!"},
        {q:"What is continue?",o:["Next iteration","Exit","Restart","Stop"],c:0,e:"continue skips to next iteration!"},
        {q:"How to get array size?",o:["sizeof(arr)/sizeof(arr[0])","arr.length","arr.size()","len(arr)"],c:0,e:"sizeof(arr)/sizeof(arr[0]) gets size!"},
        {q:"What is vector?",o:["Array","Dynamic array","List","Container"],c:1,e:"vector is dynamic array!"},
        {q:"How to add to vector?",o:["push_back()","add()","append()","insert()"],c:0,e:"push_back() adds to vector end!"},
        {q:"What is string in C++?",o:["char array","std::string","Both","Neither"],c:2,e:"Both char[] and std::string exist!"},
        {q:"How to get string length?",o:[".length()",".size()","Both A & B","len()"],c:2,e:"Both .length() and .size() work!"},
        {q:"What is nullptr?",o:["Null pointer","Zero","Empty","False"],c:0,e:"nullptr is null pointer constant!"},
        {q:"Which is comparison?",o:["=","==","===","eq"],c:1,e:"== compares values!"},
        {q:"What does && mean?",o:["AND","Reference","Address","Pointer"],c:0,e:"&& is logical AND (also rvalue ref)!"},
        {q:"What is || operator?",o:["OR","Divide","Concatenate","Compare"],c:0,e:"|| is logical OR operator!"},
        {q:"How to include iostream?",o:["#include <iostream>","import iostream","using iostream","include iostream"],c:0,e:"#include <iostream> includes I/O!"},
        {q:"What does % do?",o:["Divide","Modulo","Percentage","Multiply"],c:1,e:"% returns remainder!"},
        {q:"Which is increment?",o:["++","--","+=","+1"],c:0,e:"++ increments by 1!"},
        {q:"What is --?",o:["Decrement","Comment","Subtract","Divide"],c:0,e:"-- decrements by 1!"},
        {q:"What is template?",o:["Generic programming","Class","Function","Variable"],c:0,e:"template creates generic code!"},
        {q:"How to create template?",o:["template<typename T>","<T>","generic T","type T"],c:0,e:"template<typename T> defines template!"},
        {q:"What is STL?",o:["Standard Template Library","String Library","Static Library","System Library"],c:0,e:"STL is Standard Template Library!"},
        {q:"Which is container?",o:["vector","list","map","All"],c:3,e:"vector, list, map are STL containers!"},
        {q:"What is iterator?",o:["Pointer-like object","Loop","Counter","Index"],c:0,e:"Iterator traverses containers!"},
        {q:"How to declare iterator?",o:["vector<int>::iterator","iterator<int>","int iterator","iter int"],c:0,e:"Type::iterator declares iterator!"},
        {q:"What is auto keyword?",o:["Automatic type","Auto variable","Auto increment","Auto pointer"],c:0,e:"auto deduces type automatically!"},
        {q:"Which is casting?",o:["static_cast","dynamic_cast","reinterpret_cast","All"],c:3,e:"All are C++ casting operators!"},
        {q:"What is friend function?",o:["Access private","Helper","External","Public"],c:0,e:"friend can access private members!"},
        {q:"What is operator overloading?",o:["Redefine operator","Add operator","Remove operator","Override"],c:0,e:"Operator overloading customizes operators!"},
        {q:"How to overload +?",o:["operator+()","+()","+operator","overload+"],c:0,e:"operator+() overloads + operator!"},
        {q:"What is exception?",o:["Error","Runtime error","Object","All"],c:2,e:"Exception is thrown error object!"},
        {q:"How to throw exception?",o:["throw","error","exception","raise"],c:0,e:"throw raises exception!"},
        {q:"What is try-catch?",o:["Error handling","Loop","Conditional","Function"],c:0,e:"try-catch handles exceptions!"},
        {q:"Which is access specifier?",o:["public","private","protected","All"],c:3,e:"public, private, protected control access!"},
        {q:"What is struct vs class?",o:["Same","Default public vs private","Type","Struct simpler"],c:1,e:"struct default public, class private!"},
        {q:"What does return 0 mean?",o:["Success","Error","Zero","Exit"],c:0,e:"return 0 indicates successful execution!"},
        {q:"How to comment?",o:["//","#","/**/","Both A & C"],c:3,e:"// single-line, /**/ multi-line!"},
        {q:"What is #define?",o:["Macro","Function","Variable","Include"],c:0,e:"#define creates preprocessor macro!"},
        {q:"What is inline function?",o:["Expanded at call","Fast","Small","Suggested"],c:0,e:"inline suggests expansion at call site!"},
        {q:"Which is boolean?",o:["bool","boolean","Boolean","BOOL"],c:0,e:"bool is boolean type (true/false)!"},
        {q:"What does sizeof return?",o:["Size in bytes","Elements","Length","Index"],c:0,e:"sizeof returns size in bytes!"},
        {q:"What is typedef?",o:["Type alias","Type definition","New type","Type check"],c:0,e:"typedef creates type alias!"},
        {q:"How to create array?",o:["int arr[5]","int[5] arr","array arr[5]","[5]int arr"],c:0,e:"int arr[5] creates array of 5!"},
        {q:"What is multidimensional array?",o:["Array of arrays","2D array","Matrix","All"],c:3,e:"Multidimensional = array of arrays!"},
        {q:"How to pass array to function?",o:["void f(int arr[])","void f(int[] arr)","void f(array arr)","void f(*arr)"],c:0,e:"void f(int arr[]) passes array!"},
        {q:"What is reference variable?",o:["Alias","Pointer","Copy","New variable"],c:0,e:"Reference is alias to variable!"},
        {q:"Which is logical NOT?",o:["!","not","~","NOT"],c:0,e:"! is logical NOT operator!"},
        {q:"What does ++ do before var?",o:["Pre-increment","Post-increment","Add 1","Increment"],c:0,e:"++x increments before using value!"},
        {q:"What is post-increment?",o:["x++","++x","x+=1","x=x+1"],c:0,e:"x++ increments after using value!"},
        {q:"What is ternary operator?",o:["?:","if-else","switch","&&"],c:0,e:"?: is ternary (cond ? true : false)!"},
        {q:"How to exit program?",o:["return 0","exit(0)","Both A & B","quit()"],c:2,e:"return 0 or exit(0) exits program!"}
    ]
};

// Game variables
const player = {x:100,y:400,width:40,height:48,velocityX:0,velocityY:0,speed:5,jumpPower:15,isJumping:false,direction:'right',invincible:false,invincibleTimer:0};
let platforms=[],codeBlocks=[],bugs=[],viruses=[],servers=[],matrixRain=[],particles=[],currentQuiz=null,quizCallback=null,usedQuestions=[];
const keys={left:false,right:false,up:false};

// Select Character
function selectCharacter(character) {
    gameState.character = character;
    document.getElementById('characterSelect').style.display = 'none';
    document.getElementById('languageSelect').style.display = 'block';
}

// Select Language
function selectLanguage(lang) {
    gameState.language = lang;
    document.getElementById('languageSelect').style.display = 'none';
    document.getElementById('langDisplay').textContent = lang.toUpperCase();
    gameState.gameStarted = true;
    initLevel();
    showLevelAnnouncement();
    gameLoop();
}

// Initialize Level
function initLevel() {
    platforms = [];
    codeBlocks = [];
    bugs = [];
    viruses = [];
    servers = [];
    particles = [];
    const level = gameState.level;
    
    // Ground
    for(let i = 0; i < 50; i++) {
        platforms.push({x: i * 40, y: 550, width: 40, height: 50, type: 'ground'});
    }
    
    // Level-specific layouts
    if(level === 1) {
        createPlatform(200,450,4);
        createPlatform(400,350,3);
        createPlatform(600,300,4);
        createPlatform(850,400,3);
        codeBlocks.push({x:250,y:350,active:true,hasQuiz:true});
        codeBlocks.push({x:450,y:250,active:true,hasQuiz:true});
        codeBlocks.push({x:700,y:200,active:true,hasQuiz:true});
        for(let i = 0; i < 10; i++) bugs.push({x:150 + i * 80,y:300 - Math.sin(i) * 50,collected:false,frame:0});
        viruses.push({x:300,y:510,width:40,height:40,direction:1,speed:1.5});
        viruses.push({x:500,y:510,width:40,height:40,direction:-1,speed:1.5});
        servers.push({x:900,y:470,width:60,height:80,isGoal:true});
    } else if(level === 2) {
        createPlatform(150,500,3);
        createPlatform(250,450,3);
        createPlatform(350,400,3);
        createPlatform(450,350,3);
        createPlatform(550,300,3);
        createPlatform(700,250,4);
        codeBlocks.push({x:300,y:400,active:true,hasQuiz:true});
        codeBlocks.push({x:500,y:250,active:true,hasQuiz:true});
        codeBlocks.push({x:750,y:200,active:true,hasQuiz:true});
        codeBlocks.push({x:650,y:500,active:true,hasQuiz:true});
        for(let i = 0; i < 12; i++) bugs.push({x:100 + i * 70,y:250 - Math.cos(i) * 40,collected:false,frame:0});
        viruses.push({x:200,y:510,width:40,height:40,direction:1,speed:2});
        viruses.push({x:400,y:510,width:40,height:40,direction:-1,speed:2});
        viruses.push({x:600,y:510,width:40,height:40,direction:1,speed:2.5});
        servers.push({x:850,y:470,width:60,height:80,isGoal:true});
    } else {
        // Dynamic generation
        const numPlatforms = Math.min(10 + level, 20);
        const numViruses = Math.min(3 + level, 8);
        const numQuestions = Math.min(3 + level, 10);
        const numBugs = Math.min(10 + level * 2, 30);
        
        for(let i = 0; i < numPlatforms; i++) {
            const x = 100 + Math.random() * 700;
            const y = 200 + Math.random() * 300;
            const w = 2 + Math.floor(Math.random() * 3);
            createPlatform(x, y, w);
        }
        
        for(let i = 0; i < numQuestions; i++) {
            codeBlocks.push({x:150 + Math.random() * 700,y:150 + Math.random() * 300,active:true,hasQuiz:true});
        }
        
        for(let i = 0; i < numBugs; i++) {
            bugs.push({x:100 + i * (800 / numBugs),y:200 + Math.sin(i * 0.5) * 100,collected:false,frame:0});
        }
        
        for(let i = 0; i < numViruses; i++) {
            viruses.push({x:150 + i * 120,y:510,width:40,height:40,direction:i % 2 === 0 ? 1 : -1,speed:2.5 + level * 0.3});
        }
        
        servers.push({x:900,y:470,width:60,height:80,isGoal:true});
    }
    
    // Matrix rain
    if(matrixRain.length === 0) {
        for(let i = 0; i < 20; i++) {
            matrixRain.push({x:Math.random() * 1000,y:Math.random() * 600,speed:1 + Math.random() * 2,chars:'01',opacity:0.3 + Math.random() * 0.4});
        }
    }
    
    player.x = 100;
    player.y = 400;
    player.velocityX = 0;
    player.velocityY = 0;
}

function createPlatform(startX, y, count) {
    for(let i = 0; i < count; i++) {
        platforms.push({x: startX + i * 40, y: y, width: 40, height: 20, type: 'code'});
    }
}

// Show Quiz
function showQuiz(callback) {
    gameState.isPaused = true;
    const langQuizzes = quizzes[gameState.language];
    let availableQuizzes = langQuizzes.filter(q => !usedQuestions.includes(q));
    if(availableQuizzes.length === 0) {
        usedQuestions = [];
        availableQuizzes = langQuizzes;
    }
    const quiz = availableQuizzes[Math.floor(Math.random() * availableQuizzes.length)];
    usedQuestions.push(quiz);
    currentQuiz = quiz;
    quizCallback = callback;
    
    document.getElementById('quizQuestion').textContent = quiz.q;
    const optionsDiv = document.getElementById('quizOptions');
    optionsDiv.innerHTML = '';
    
    quiz.o.forEach((option, index) => {
        const div = document.createElement('div');
        div.className = 'quiz-option';
        div.textContent = option;
        div.onclick = () => answerQuiz(index);
        optionsDiv.appendChild(div);
    });
    
    document.getElementById('quizOverlay').style.display = 'block';
    document.getElementById('quiz').style.display = 'block';
}

function answerQuiz(answerIndex) {
    const correct = answerIndex === currentQuiz.c;
    const explanationDiv = document.getElementById('explanation');
    const explanationTitle = document.getElementById('explanationTitle');
    const explanationText = document.getElementById('explanationText');
    const optionsDiv = document.getElementById('quizOptions');
    
    optionsDiv.style.pointerEvents = 'none';
    explanationDiv.style.display = 'block';
    explanationText.textContent = currentQuiz.e;
    
    if(correct) {
        explanationDiv.className = 'correct';
        explanationTitle.textContent = '✅ CORRECT! Nice Coding!';
    } else {
        explanationDiv.className = 'wrong';
        explanationTitle.textContent = '❌ Wrong - Learn This!';
    }
}

function closeQuiz() {
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('quizOverlay').style.display = 'none';
    document.getElementById('explanation').style.display = 'none';
    document.getElementById('quizOptions').style.pointerEvents = 'auto';
    gameState.isPaused = false;
    const correct = document.getElementById('explanation').className.includes('correct');
    if(quizCallback) quizCallback(correct);
}

// Update Game
function update() {
    if(gameState.isPaused || !gameState.gameStarted) return;
    
    // Player movement
    if(keys.left) {
        player.velocityX = -player.speed;
        player.direction = 'left';
    } else if(keys.right) {
        player.velocityX = player.speed;
        player.direction = 'right';
    } else {
        player.velocityX = 0;
    }
    
    if(keys.up && !player.isJumping) {
        player.velocityY = -player.jumpPower;
        player.isJumping = true;
    }
    
    // Physics
    player.velocityY += 0.8;
    player.y += player.velocityY;
    player.x += player.velocityX;
    
    // Boundaries
    if(player.x < 0) player.x = 0;
    if(player.x > canvas.width - player.width) player.x = canvas.width - player.width;
    
    // Platform collisions
    platforms.forEach(platform => {
        if(checkCollision(player, platform)) {
            if(player.velocityY > 0) {
                player.y = platform.y - player.height;
                player.velocityY = 0;
                player.isJumping = false;
            }
        }
    });
    
    // Code block collisions
    codeBlocks.forEach(block => {
        if(block.active) {
            const blockBox = {x: block.x, y: block.y, width: 40, height: 40};
            const playerHead = {x: player.x, y: player.y, width: player.width, height: 10};
            if(checkCollision(playerHead, blockBox) && player.velocityY < 0) {
                if(block.hasQuiz) {
                    showQuiz((correct) => {
                        if(correct) {
                            block.active = false;
                            gameState.bugs += 5;
                            gameState.score += 100;
                            createParticles(block.x + 20, block.y, '#00ff00');
                        } else {
                            gameState.score = Math.max(0, gameState.score - 20);
                        }
                        updateHUD();
                    });
                }
            }
        }
    });
    
    // Bug collisions
    bugs.forEach(bug => {
        if(!bug.collected && checkCollision(player, {...bug, width: 30, height: 30})) {
            bug.collected = true;
            gameState.bugs++;
            gameState.score += 10;
            createParticles(bug.x, bug.y, '#00ff00');
            updateHUD();
        }
        bug.frame = (bug.frame + 0.1) % 360;
    });
    
    // Virus collisions
    viruses.forEach(virus => {
        virus.x += virus.direction * virus.speed;
        if(virus.x < 50 || virus.x > 900) {
            virus.direction *= -1;
        }
        if(!player.invincible && checkCollision(player, virus)) {
            if(player.velocityY > 0 && player.y < virus.y - 20) {
                showQuiz((correct) => {
                    if(correct) {
                        virus.x = -100;
                        gameState.score += 50;
                        player.velocityY = -10;
                        createParticles(virus.x, virus.y, '#ff0000');
                    } else {
                        loseLife();
                    }
                    updateHUD();
                });
            } else {
                loseLife();
            }
        }
    });
    
    // Server collision
    servers.forEach(server => {
        if(server.isGoal && checkCollision(player, server)) {
            levelComplete();
        }
    });
    
    // Matrix rain
    matrixRain.forEach(drop => {
        drop.y += drop.speed;
        if(drop.y > canvas.height) {
            drop.y = -20;
            drop.x = Math.random() * 1000;
        }
    });
    
    // Particles
    particles = particles.filter(p => {
        p.y -= p.speedY;
        p.x += p.speedX;
        p.life--;
        p.speedY -= 0.2;
        return p.life > 0;
    });
    
    // Invincibility
    if(player.invincible) {
        player.invincibleTimer--;
        if(player.invincibleTimer <= 0) {
            player.invincible = false;
        }
    }
    
    // Fall off
    if(player.y > canvas.height) {
        loseLife();
    }
}

// Render Game
function render() {
    // Dark cyber background
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#0a0e27');
    gradient.addColorStop(0.7, '#1a1f3a');
    gradient.addColorStop(1, '#2a2f4a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Matrix rain
    matrixRain.forEach(drop => {
        ctx.fillStyle = `rgba(0, 255, 0, ${drop.opacity})`;
        ctx.font = '14px monospace';
        ctx.fillText(Math.random() > 0.5 ? '1' : '0', drop.x, drop.y);
    });
    
    // Platforms
    platforms.forEach(platform => {
        if(platform.type === 'ground') {
            ctx.fillStyle = '#1a1f3a';
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            ctx.strokeStyle = '#00ff00';
            ctx.lineWidth = 2;
            ctx.strokeRect(platform.x, platform.y, platform.width, platform.height);
        } else {
            ctx.fillStyle = '#2a2f4a';
            ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            ctx.strokeStyle = '#00ff00';
            ctx.lineWidth = 2;
            ctx.strokeRect(platform.x, platform.y, platform.width, platform.height);
        }
    });
    
    // Code blocks
    codeBlocks.forEach(block => {
        if(block.active) {
            ctx.fillStyle = '#4a0f4a';
            ctx.fillRect(block.x, block.y, 40, 40);
            ctx.strokeStyle = '#ff00ff';
            ctx.lineWidth = 3;
            ctx.strokeRect(block.x, block.y, 40, 40);
            ctx.fillStyle = '#00ff00';
            ctx.font = '24px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('{}', block.x + 20, block.y + 28);
        } else {
            ctx.fillStyle = '#1a1f3a';
            ctx.fillRect(block.x, block.y, 40, 40);
        }
    });
    
    // Bugs
    bugs.forEach(bug => {
        if(!bug.collected) {
            const scale = Math.abs(Math.sin(bug.frame));
            ctx.save();
            ctx.translate(bug.x + 15, bug.y + 15);
            ctx.scale(scale, 1);
            ctx.fillStyle = '#00ff00';
            ctx.font = '24px monospace';
            ctx.fillText('🐛', -12, 8);
            ctx.restore();
        }
    });
    
    // Viruses
    viruses.forEach(virus => {
        if(virus.x > -50 && virus.x < canvas.width) {
            ctx.fillStyle = '#ff0000';
            ctx.font = '36px monospace';
            ctx.fillText('❌', virus.x, virus.y + 30);
        }
    });
    
    // Servers
    servers.forEach(server => {
        ctx.fillStyle = '#0a0e27';
        ctx.fillRect(server.x, server.y, server.width, server.height);
        ctx.strokeStyle = '#00ff00';
        ctx.lineWidth = 3;
        ctx.strokeRect(server.x, server.y, server.width, server.height);
        ctx.fillStyle = '#00ff00';
        for(let i = 0; i < 3; i++) {
            ctx.fillRect(server.x + 10, server.y + 15 + i * 20, server.width - 20, 10);
        }
    });
    
    // Player
    if(!player.invincible || Math.floor(Date.now() / 100) % 2 === 0) {
        const emoji = gameState.character === 'boy' ? '👦' : '👧';
        ctx.font = '48px Arial';
        ctx.textAlign = 'center';
        if(player.direction === 'right') {
            ctx.fillText(emoji, player.x + player.width / 2, player.y + player.height - 5);
        } else {
            ctx.save();
            ctx.translate(player.x + player.width / 2, player.y + player.height / 2);
            ctx.scale(-1, 1);
            ctx.fillText(emoji, 0, player.height / 2 - 5);
            ctx.restore();
        }
    }
    
    // Particles
    particles.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life / 30;
        ctx.fillRect(p.x, p.y, 5, 5);
        ctx.globalAlpha = 1;
    });
}

// Helper functions
function checkCollision(obj1, obj2) {
    return obj1.x < obj2.x + obj2.width &&
           obj1.x + obj1.width > obj2.x &&
           obj1.y < obj2.y + obj2.height &&
           obj1.y + obj1.height > obj2.y;
}

function createParticles(x, y, color) {
    for(let i = 0; i < 10; i++) {
        particles.push({
            x: x,
            y: y,
            speedX: (Math.random() - 0.5) * 5,
            speedY: Math.random() * 5,
            life: 30,
            color: color
        });
    }
}

function loseLife() {
    gameState.lives--;
    updateHUD();
    player.invincible = true;
    player.invincibleTimer = 120;
    player.x = 100;
    player.y = 400;
    player.velocityX = 0;
    player.velocityY = 0;
    if(gameState.lives <= 0) {
        gameOver();
    }
}

function levelComplete() {
    gameState.isPaused = true;
    const levelNames = ["Tutorial Complete!", "Code Stairs Mastered!", "Digital Islands Conquered!", "Cyber Cave Explorer!", "Server Castle Champion!", "Master Level " + (gameState.level - 5) + " Complete!"];
    const nextLevelNames = ["Next: Code Stairs", "Next: Digital Islands", "Next: Cyber Cave", "Next: Server Castle", "Next: Advanced Level " + (gameState.level - 4), "Next: Master Level " + (gameState.level - 4)];
    const msgIndex = Math.min(gameState.level - 1, 5);
    document.getElementById('levelMessage').textContent = levelNames[msgIndex];
    document.getElementById('levelStats').textContent = nextLevelNames[msgIndex] + " | Score: " + gameState.score;
    document.getElementById('levelComplete').style.display = 'block';
}

function nextLevel() {
    document.getElementById('levelComplete').style.display = 'none';
    gameState.level++;
    gameState.isPaused = false;
    showLevelAnnouncement();
    updateHUD();
    initLevel();
}

function showLevelAnnouncement() {
    const levelTitles = ["LEVEL 1 - Tutorial", "LEVEL 2 - Code Stairs", "LEVEL 3 - Digital Islands", "LEVEL 4 - Cyber Cave", "LEVEL 5 - Server Castle", "LEVEL " + gameState.level + " - Master Challenge"];
    const levelDescriptions = ["Learn the basics!", "Climb the code!", "Jump between servers!", "Debug the depths!", "Reach the mainframe!", "Ultimate coding test!"];
    const index = Math.min(gameState.level - 1, 5);
    document.getElementById('announceTitle').textContent = levelTitles[index];
    document.getElementById('announceSubtitle').textContent = levelDescriptions[index];
    const announceDiv = document.getElementById('levelAnnounce');
    announceDiv.style.display = 'block';
    setTimeout(() => {
        announceDiv.style.display = 'none';
    }, 3000);
}

function gameOver() {
    gameState.isPaused = true;
    document.getElementById('finalScore').textContent = gameState.score;
    document.getElementById('finalBugs').textContent = gameState.bugs;
    document.getElementById('gameOver').style.display = 'block';
}

function restartGame() {
    gameState.lives = 5;
    gameState.bugs = 0;
    gameState.score = 0;
    gameState.level = 1;
    gameState.isPaused = false;
    usedQuestions = [];
    document.getElementById('gameOver').style.display = 'none';
    updateHUD();
    initLevel();
}

function updateHUD() {
    const livesDisplay = document.getElementById('livesDisplay');
    livesDisplay.innerHTML = '';
    for(let i = 0; i < gameState.lives; i++) {
        livesDisplay.innerHTML += '<span class="heart">❤️</span>';
    }
    document.getElementById('bugs').textContent = gameState.bugs;
    document.getElementById('score').textContent = gameState.score;
    document.getElementById('level').textContent = gameState.level;
}

function gameLoop() {
    update();
    render();
    requestAnimationFrame(gameLoop);
}

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft') keys.left = true;
    if(e.key === 'ArrowRight') keys.right = true;
    if(e.key === 'ArrowUp' || e.key === ' ') keys.up = true;
});

document.addEventListener('keyup', (e) => {
    if(e.key === 'ArrowLeft') keys.left = false;
    if(e.key === 'ArrowRight') keys.right = false;
    if(e.key === 'ArrowUp' || e.key === ' ') keys.up = false;
});

// Initialize HUD
updateHUD();
