"use strict";
// todo:        Module no - 22.8            topic : as const for Literal & Immutable Values.
Object.defineProperty(exports, "__esModule", { value: true });
let value = 'ashraful islam';
// data.toUpperCase();      // no work 
// data.toFixed(3);         // no work.
const predict = value;
predict.toUpperCase(); // ✅
const predictNumber = value;
// predictNumber.toFixed(3);            //✅
let data;
const userData = data;
userData.name; // আমি access করতে পারতেছি। ✅.
// এইটার কাছা কাছি আরেকটা জিনিস আছে as const 
const me = {
    name: 'Ashraful islam ',
    email: 'ashraful171790@gmail.com'
};
console.log(me.name);
//# sourceMappingURL=assersion.js.map