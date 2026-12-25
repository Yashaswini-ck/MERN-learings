let arr = [1, 2, 3];
arr.sayHello = () => {
  console.log("Hi");
};
console.log("Original Protoype is accesd useing keyword Array.prototype : ",Array.prototype);
console.log("Copy Protoype is accesd useing keyword arryname.__proto__ : ",arr.__protp__);
console.log("With .__proto__ we can also change defination of array methods like push, pop, indexOf etc")