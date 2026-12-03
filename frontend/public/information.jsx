export default function myinformation ({name,age , major, car}){
//debug
console.log ("==", name , age ,major, car)
return (
<h2> hi from information </h2>
<p>{name}</p>
<p>{age}</p>
<p>{major}</p>
<p>{car}</p>
); 
}