"use strict";
// todo :       Module no - 22.7            topic :  Enums for Immutable Patterns.
Object.defineProperty(exports, "__esModule", { value: true });
// *union e spelling mistake hole ,  work korbe na. : 
let userInformation = {
    name: "Ashraful",
    // roles :'Admin' // ✅
    // roles: 'admin'   // ❌
    // roles : 'Moderator', // ✅
    // roles : 'moderator', // ❌
    //  roles : 'Guest', // ✅,
    // roles : 'guest' , // ❌
    roles: 'Users' // ✅
};
console.log(userInformation);
//  ei problem solve korar jonno use korte pari : enums. 
var Days;
(function (Days) {
    Days[Days["Monday"] = 0] = "Monday";
    Days[Days["Tuesday"] = 1] = "Tuesday";
    Days[Days["Wednesday"] = 2] = "Wednesday";
    Days[Days["Thursday"] = 3] = "Thursday";
    Days[Days["Friday"] = 4] = "Friday";
    Days[Days["Saturday"] = 5] = "Saturday";
    Days[Days["Sunday"] = 6] = "Sunday"; // 6
})(Days || (Days = {}));
// eivabeo akta problem ache : value gulo number e পাওয়া যায়। 
// console.log(Day.Friday);
var Day;
(function (Day) {
    Day["Monday"] = "Monday";
    Day["Tuesday"] = "Tuesday";
    Day["WednesDay"] = "WednesDay";
    Day["Thursday"] = "Thursday";
    Day["Friday"] = "Friday";
    Day["Saturday"] = "Saturday";
    Day["Sunday"] = "Sunday";
})(Day || (Day = {}));
console.log(Day.Friday);
console.log(Day.Saturday);
console.log(Day.Saturday);
console.log(Day.Sunday);
let Rakib = {
    name: 'Rakib',
    roles: 'Employee',
    hollyDay: Day.Friday
};
console.log(Rakib);
// * gpt problem : 
// type UserRole = 'admin' | 'user'| 'guest';
// function checkrole(role: UserRole) {
//       if( role === 'admin'){
//         console.log('admin');
//       }else{
//         console.log('error');
//       }
//     }
//     checkrole('admin'); 
//     // checkrole('hello'); 
//     enum userRole {
//         Admin = 'admin',
//         Moderator = 'moderator'
//     }
//     function checkRolle ( role : userRole) : void{
//         // 1st way hote pare 
//             if ( role === userRole.Admin){
//                 console.log(userRole.Admin);
//             }else{
//                 console.log('error');
//             }
//     }
// checkRolle( userRole.Admin)
//# sourceMappingURL=enum.js.map