import {equipo} from "./devs" //import all devs

//Recibe una fecha como tupla [día, mes, año] y retorna un string con formato legible.  

let dates = new Date()

const completeDate = [dates.getDate(), dates.getMonth() + 1, dates.getFullYear()]


function date (date:number[] =completeDate ):string{
    return `hola la fecha de hoy es ${date}`
}  


console.log(date()) 
//||||||||||||||||||||||||||||||||||||||||||||||||||||||
// Recibe un Desarrollador y retorna un string con su presentación: 

    // function devs (dev:){
        
    // }

console.log(equipo)