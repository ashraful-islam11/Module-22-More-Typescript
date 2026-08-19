"use strict";
//  function useState (initialValue) {
//     let value = initialValue;
Object.defineProperty(exports, "__esModule", { value: true });
//     function satValue ( newValue) {
//         return  value = newValue;
//     }
//     return [value, satValue];
//  }
//  const [counter, setCounter ] = useState(1, 3);
//  console.log(counter, setCounter);
// -------- type inject kortechi ----------------.
function useState(initialValue) {
}
useState('name');
// useState <number> ( 'hello');        // kanna kati suru kore dibe. 
useState(20);
useState(false);
useState({ email: 'ashraful@gmail.com', isLoggedIn: false });
useState(null); // union er concept. 
// আমার একটু ভেতরে কাজ করি ঃ 
function userInformation(userInitialInfo) {
    let value = userInitialInfo;
    function setUserInfo(newValue) {
        value = newValue;
    }
    // return [value ]
    return [value, setUserInfo];
}
// const [userInfo  ] = userInformation([3])
const [userInfo] = userInformation([3]);
const [setUserInfo] = userInformation([3]);
const [usersInfo, setUsersInfo] = userInformation([4, 5]);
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
//# sourceMappingURL=generics2.js.map