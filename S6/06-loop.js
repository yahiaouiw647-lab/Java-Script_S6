
const fruits = ["Orange","watermellon","Apple","Kiwi"];

for(i=0;i<=3;i++){
     console.log(fruits[i])
}

for(item of fruits){
    console.log(item)
}

for(i in fruits){
    console.log(fruits[i])
}

let n = 0;
while(n < 20){
    n = n + 1
    if (n == 6){
        continue;
      //break;
    }
  //n = n + 1
    console.log(n);
}

let m = 10;
do{
    //m ++
    console.log("m",m);
    m ++

} while(m < 20);

fruits.forEach(function(item, index){
    console.log(item, index);
})

let newFruits;

newFruits = fruits.map(function(item){
    return item
})

console.log(newFruits);


const stagiaires = [
    {id:1,nom:"Yahiaoui",prenom:"Walid",filiére:"DD",age:20,note1:19,coff1:3,note2:18,coff2:7},
    {id:2,nom:"Haddar",prenom:"Toufik",filiére:"DD",age:21,note1:18,coff1:7,note2:19,coff2:3},
    {id:3,nom:"ait said",prenom:"kawtar",filiére:"ID",age:19,note1:16,coff1:5,note2:20,coff2:2,}
]

const newStagiares = stagiaires.map(function(item){
    return {nom_complet:item.nom + " " + item.prenom, age:item.age}
})

console.log(newStagiares)


const noteStagiares = stagiaires.map(function(item){
    return {
        nom_complet:item.nom + " " + item.prenom,
        note_globale:((item.note1*item.coff1+item.note2*item.coff2)/(item.coff1+item.coff2)).toFixed(2)
    }
})

console.log(noteStagiares)