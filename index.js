
// Array 

let a = [1,2,3,4,5,6,7,8,9,10]

console.log(a)




console.log(a[0])
console.log(a[1])
console.log(a[2])


console.log(a.length)   // find length of array



let colors = ['red','green','blue','yellow','black','white','pink','orange',]

for(let i=0;i<colors.length;i++){
    console.log(colors[i])
}



let days = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday']

for(let i=0;i<days.length;i++){
    console.log(days[i])
}




// shift and unshift function


let color = ['red','pink','blue','green','yellow']

color.unshift('pink')   //this function is add data in starting end

console.log(color)

let day = ['mon','tue','wed','thu','fri']

day.shift()      //this function is  remove data in starting end

console.log(day)    



// push and pop function


let animal =['dog','cat','mouse','tiger']


animal.push('horse')    //this function is add data in last

console.log(animal)


let fruit = ['apple','mango', 'banana']

fruit.pop()     //this function is remove data in last

console.log(fruit)

// splice function 

// syntax :  month.splice(index , count , item1 , item2 .....)

let month = ['jan','feb','march','april','may']

month.splice(2,0,'dec')

console.log(month)



let days2= ['sun','mon','tue','wed','thu','fri','sat']

month.splice(2,2)



// Objects in javascript 

// Object is collection of key value pair enclosed in {} brakets


let userName = {
    name : "ajinath",
    surname : "game",
    age : 22,


}

console.log(userName);
console.log(userName.name);
console.log(userName.surname);
console.log(userName.age);




let userinfo = {
    name : "ajinath",
    surname : "game",
    age : 22,
}


console.log(userinfo);
console.log(userinfo.name);
console.log(userinfo.surname);
console.log(userinfo.age);





let instaUser = {
    name : "ajinath",
    surname : "game",
    following :[{
        name : "ajinath",
        surname : "game",
        age : 22,
    },
    {
        name : "ajinath",
        surname : "game",
        age : 22,
        },
    {
        name : "ajinath",
        surname : "game",
        age : 22,
    }],

    follwers :[{
        name : "ajinath",
        surname : "game",
        age : 22,
    },  
    {
        name : "ajinath",
        surname : "game",
        age : 22,
    
    },
    {
        name : "ajinath",
        surname : "game",
        age : 22,
    }]


}


console.log(instaUser);
console.log(instaUser.name);
console.log(instaUser.surname);
console.log(instaUser.following);
console.log(instaUser.follwers);


for(let i = 0 ; i< instaUser.following.length ; i++)
{
    console.log(instaUser.following[i].name);
    console.log(instaUser.following[i].surname);
    console.log(instaUser.following[i].age);

}





// Objects methods


let person = {
    user_name :'ajinath',
    age : 20,
    education : 'bcs' 

}


// 1


console.log(Object.keys(person))    // this is used to print only keys in object


// 2


console.log(Object.values(person))  // this is used to print only values in object


// 3


console.log(Object.entries(person))  // this is used to print both keys and values in object



// 4


Object.freeze(person)  // this is used to freeze the object we canot change in object


console.log(person);


//  for of


// for of is work only on array


let color1 = ['red','green','blue','yellow','pink']

for(let i of color1)
{
    console.log(i);
}


// for in 


// for in is work only on object


let person1 = {
    user_name :'ajinath',
    age : 20,
    education : 'bcs' 

}

for(let i in person1)
{
    console.log(i);      // this line print only keys on console
    console.log(person1[i]);    //this line print only values on console

}


