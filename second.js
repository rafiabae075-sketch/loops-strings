let item = [250,645,300,900,50];
let i=0
for (let price of item){
    console.log(`price at index ${i} = ${price}` );
    let offer=price/10;
    item[i]=item[i]- offer;
    console.log(`price after offer= ${item[i]}`);
    i++;
}

let studentNames=["rafia" , "hafsa" , "iram" ,"eman" , "fatima"];
console.log(studentNames);
console.log(studentNames.slice(1,3));

let arr =[1 , 2 , 3 , 6 ,4 ,5];
console.log(arr.splice (3 , 4));

let compnyName = ["bloomberg","microsoft","uber","google","netflix"];
console.log(compnyName.shift())
console.log(compnyName.splice(1 ,1 , "Ola"))
console.log(compnyName.push("amazon"))

