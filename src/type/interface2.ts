 // todo :      Module no - 22. 4           topic :  Interfaces vs Type Aliases.
  
 // role need hole type Alias or  union user korbo . 
 type userRole = 'Admin' | 'moderator' | 'Guest' | 'User';
 
 // object er structure need hole interface use korbo. 
 interface User {
    name : string,
    role : userRole,
    email: string
 }

 interface Admin extends User  {
    permissions : string[];
 }


 interface Moderator extends User {
    moderatorSections : string[];

 }

 interface teamExperians extends User {
        timeManege : boolean,
        helpful: boolean,
 }

 const team : teamExperians = {
    name: 'stack mavericks',
    timeManege: true,
    helpful: true,
    role: 'Admin',
    email:'www.ashraful.com'

 }


 const bigBoss : Admin ={
    name: 'bigBoss',
    role: 'Admin',
    email: 'ashraful@gmail.com', 
    permissions :['userRequest', 'UserOprtunity'],


 }



 // todo :    same name akadhik type alias hote parbe na.   but same name akadhik interface hote pare.

 type favorite = {
    color: string,
 }

//  type favorite = {           // kanna kati lagay dise. 
//     size : number,
//  }




interface gift {
    surprise : string,
}

interface gift {
    isHappy : boolean,
}


const birthDay : gift = {
    surprise : 'Happy birth day upokotha',
    isHappy : true
}







