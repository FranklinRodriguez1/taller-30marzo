//Recibe una fecha como tupla [día, mes, año] y retorna un string con formato legible.
let dates = new Date();
const completeDate = [dates.getDate(), dates.getMonth() + 1, dates.getFullYear()];
export function date(date = completeDate) {
    return `hola la fecha de hoy es ${date}`;
}
//# sourceMappingURL=dateService.js.map