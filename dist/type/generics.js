"use strict";
// interface Response {
// data: any,
//     data:string | number | boolean | object | null,
//     status : number,
// }
Object.defineProperty(exports, "__esModule", { value: true });
const transactionResponse = {
    data: 'Transaction successful',
    status: 200,
};
const transactionStatus = {
    data: true,
    status: 200,
};
const transactionAmount = {
    data: 12,
    status: 401,
};
function getLength(array) {
    return array.length;
}
// getLength<string> ( [ 12, 44, 44, 55, 'hello']);        no work : because amra bolche je < string > hobe. ty number pass korle hobe na . 
console.log(getLength([12, 33, 44, 55]));
console.log(getLength(['my', 'name', 'is', 'ashraful', 'islam']));
//# sourceMappingURL=generics.js.map