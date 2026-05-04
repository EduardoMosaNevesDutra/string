let texto = `JavaScript é uma linguagem de programação`;
console.log(texto);

//tamanho do texto
console.log(texto.length);

//string é um arreiy de caracter
console.log(texto[3]);

//Letras maiusculas
console.log(texto.toUpperCase());

//letras minusculas
console.log(texto.toLowerCase());

//charAt - retorna o conteudo que está no ímdice 
console.log(texto.charAt(19));

//index - retorna o índece na primeira 
// ocorrencia encontrada 
console.log(texto.indexOf(`P`));

//lastIndexOF - faz o mesmo do index
//só que inicia no fim
console.log(texto.lastIndexOf(`a`));

//concatenando(juntando) string
let string1 = `abc`
let string2 = `zxx`

console.log(string1.concat(string2));

//replace - substitui a primeira 
// ocorrencia encontrada
console.log(texto.replace(`a`, `@`));

//replaceALL - substitui todas
console.log(texto.replaceAll(`a`, `@`));

//substring - pega uma parte da string
console.log(texto.substring(3));

//pegando uma parte da string e passando para outra variavel 
let parteString = texto.slice(2,20);
console.log(parteString);

//pesquisa se algo existe na string, retorna true se encontrar
console.log(texto.includes(`linguagem`));

//

