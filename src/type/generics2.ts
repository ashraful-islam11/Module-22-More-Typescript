//  function useState (initialValue) {
//     let value = initialValue;

//     function satValue ( newValue) {
//         return  value = newValue;
//     }

//     return [value, satValue];
//  }

//  const [counter, setCounter ] = useState(1, 3);
//  console.log(counter, setCounter);



// -------- type inject kortechi ----------------.

function useState<T> ( initialValue :T){
      

}

useState <string> ( 'name');
// useState <number> ( 'hello');        // kanna kati suru kore dibe. 
useState<number> ( 20); 
useState<boolean>(false);

interface User {
    email : string,
    isLoggedIn : boolean;
}

useState <User> ( {email:'ashraful@gmail.com', isLoggedIn : false });
useState <User | null > (null);     // union er concept. 




// আমার একটু ভেতরে কাজ করি ঃ 


function userInformation <T> ( userInitialInfo : T) : [T, (newValue : T) => void] {
    let value = userInitialInfo;  

    function setUserInfo ( newValue :T ) {
        value = newValue;
        
    }

    // return [value ]
    return [value, setUserInfo]
}


// const [userInfo  ] = userInformation([3])
const [userInfo  ] = userInformation([3 ])
const [setUserInfo  ] = userInformation([3 ]);

const [usersInfo, setUsersInfo] = userInformation([4, 5])
console.log(usersInfo, setUsersInfo([4]));


// gpt problem : 

// function numberCount () {
//     let willChange = 10;

//     function hello (){
//          willChange += 5;
//          console.log(willChange);
//     }

//     return hello;

// }

// const change = numberCount();
// change()
// change()


// practice problem ; 

// function createCounter ( initial: number) : () => number  {
//     let count = initial;

//     function inner() :number {
//         //   count += 1;
//           count++;

//           return count;
//     }
//     return inner;

// }

// const result = createCounter(5);
// console.log(result());
// console.log(result());
// console.log(result());
