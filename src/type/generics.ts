
// interface Response {
    // data: any,
//     data:string | number | boolean | object | null,
//     status : number,
// }


interface Response <T> {
    data: T,
    status : number,
}

const  transactionResponse : Response<string> = {
    data: 'Transaction successful',
    status: 200,
}


const transactionStatus : Response<boolean> = {
    data : true,
    status : 200,
}


const transactionAmount  : Response<number> = {
    data: 12,
    status: 401,
}


function getLength <T>( array: T[] ) : number {
    return array.length;
}

// getLength<string> ( [ 12, 44, 44, 55, 'hello']);        no work : because amra bolche je < string > hobe. ty number pass korle hobe na . 

console.log (getLength<number>([12, 33, 44, 55]));

console.log(getLength<string> (['my', 'name', 'is', 'ashraful', 'islam']));


