// todo:        Module no - 22.8            topic : as const for Literal & Immutable Values.

let value : unknown = 'ashraful islam';

// data.toUpperCase();      // no work 
// data.toFixed(3);         // no work.

const predict = value as string;
     predict.toUpperCase();              // ✅

const predictNumber = value as number;
// predictNumber.toFixed(3);            //✅


let data : unknown;

interface User {
    name: string,
    email ?: string
}


const userData  = data as User;
 
  userData.name         // আমি access করতে পারতেছি। ✅.


  // এইটার কাছা কাছি আরেকটা জিনিস আছে as const 

  const me : User = {
    name: 'Ashraful islam ',
    email : 'ashraful171790@gmail.com'
  } as const ;

//   console.log(me.name);



  


