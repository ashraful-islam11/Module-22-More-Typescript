// todo :       Module no - 22.7            topic :  Enums for Immutable Patterns.

type Roles = 'Admin' | 'Moderator' | 'Guest' | 'Users';

// এখানে যে প্রব্লেম টা হতো সেটা হলো,  spelling mistake hoto .


interface user {
    name :string;
    roles : Roles
}

 // *union e spelling mistake hole ,  work korbe na. : 

let userInformation : user= {
    name: "Ashraful",
    // roles :'Admin' // ✅
    // roles: 'admin'   // ❌

    // roles : 'Moderator', // ✅
    // roles : 'moderator', // ❌

    //  roles : 'Guest', // ✅,
    // roles : 'guest' , // ❌

     roles : 'Users' // ✅
 

}

console.log(userInformation);


//  ei problem solve korar jonno use korte pari : enums. 

enum Days {
    Monday,         // 0
    Tuesday,        // 1
    Wednesday,      // 2
    Thursday,       // 3
    Friday,         // 4
    Saturday,       // 5
    Sunday          // 6
    
}
// eivabeo akta problem ache : value gulo number e পাওয়া যায়। 
// console.log(Day.Friday);



enum Day {
    Monday = 'Monday',
    Tuesday = 'Tuesday',
    WednesDay ="WednesDay",
    Thursday = 'Thursday',
    Friday = 'Friday',
    Saturday = 'Saturday',
    Sunday = 'Sunday'

}


console.log(Day.Friday);
console.log(Day.Saturday);
console.log(Day.Saturday);
console.log(Day.Sunday);


interface offDay  {
    name : string,
     roles : string,
     
}


let Rakib = {
    name: 'Rakib',
    roles : 'Employee',
    hollyDay : Day.Friday
}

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
