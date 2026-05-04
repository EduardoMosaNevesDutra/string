//pegando a data do sistema 
let data = new Date() 
console.log(data);


//pegando o dia da semana 
//começa em 0 termina em 6
console.log(data.getDay()+1);

//pegando o dia do mes
console.log(data.getDate());

//pegando o mes
//começa em 0 e termina em 11
console.log(data.getMonth()+1);

//pegar o ano
console.log(data.getFullYear());

//pegando a hora
console.log(data.getHours());

//pegando os minutos
console.log(data.getMinutes());

//pegando os segundos
console.log(data.getSeconds());


const meses = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro"
];

const diasDaSemana = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado", "Domingo"];


//arrumando a exibição do dia do mes 
let diaMes = data.getDate();
if(diaMes < 10){
    diaMes = `0`+diaMes;
}

//exibindo a data no console
console.log(`São paulo, ${diasDaSemana[data.getDay()]}, ${diaMes} de ${meses[data.getMonth()]} de ${data.getFullYear()}`);



const pratosDaSemana = [
  "Virado à Paulista",
  "Picadinho de carne", 
  "Feijoada",
  "Frango assado",
  "Peixe grelhado",
  "Carne assada",
  "Macarrão ao sugo"
];

console.log();
const pratoSorteado = parseInt(Math.random()*pratosDaSemana.length)
console.log(`Olá, pratosDaSemana = ${pratosDaSemana[pratoSorteado]}`);

let numero = Math.random(); 
console.log(numero);

// com pareINT
console.log(parseInt(numero));

//com math.ceil()
console.log(Math.ceil(numero));

//com math.floor()
console.log(Math.floor(numero));

//com math.round()
console.log(Math.round(numero));


