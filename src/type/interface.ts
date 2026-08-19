//todo:           Module no -22.3                     topic: Introduction to interface in TypeScript

interface Employee {
    name : string,
    age: number,
    id: number,
    department : string,
    salary ?: number
}


// interface diye object banao: 
const mark : Employee ={
    name : 'mark',
    age: 20,
    id: 12,
    department : 'cse',
    salary : 15000
}


const jon : Employee = {
    name: 'jon',
    age : 33,
    department: 'bba',
    id:11,
    salary: 20000
}



const elon : Employee = {
     name : 'Elon mask',
     age: 45,
     department: 'Tesla project',
     id: 22,
}


// interface diye array of object  :  age theke baniye rakha, object gulo use korte pari

const employeeInformation : Employee[] =[ elon, mark, {
    name: 'Ashraful islam',
    age: 20,
    department: 'cse',
    id: 187838
}]

console.log(employeeInformation);


const developerEmployee : Employee[] =[
    {name: 'Tanvir', age : 11, department: 'bangla', id:10},
    mark,
    jon,
    elon
]

console.log(developerEmployee);



// function in interface : 

function printEmployeeDetails ( employeeInfo : Employee): void{
    console.log(`Name : ${employeeInfo.name}`);
    console.log(`age : ${employeeInfo.age}`);
    console.log(`department : ${employeeInfo.department}`);
}

printEmployeeDetails({name:'Ashraful islam', age:20, department: 'cse', id: 72});


function printMyDetails (me:Employee) :void {
    console.log(`name:${me.name}`);
    console.log(`Age:${me.age}`);
    console.log(`Department:${me.department}`);
    console.log(`Id:${me.id}`);
    console.log(`salary:${me.salary}`);
}

printMyDetails( {name:'Tanvir', age:11, id: 12, salary:11, department: 'ghumano'});


function teamInfo ( {name, age, id, department,} : Employee) : void{
          console.log(`name: ${name}, age:${age}, department :${department} `);
}

teamInfo( {name: 'stack Mevericks', age : 15, id: 32, department:'full stack'})


