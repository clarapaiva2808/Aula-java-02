
// // Template String
// console.log( `${nome2}, faltou $ {soma} dias . `); 

// // Objetos 

// let selecaoCampea = {
//     nome: "Brasil",
//     continente: "América do Sul",
//     idioma: ["Português","Espanhol"],
//     principaljogador: "We pinko"
// }
// comsole.log(`${selecaoCampea.principaljogador}, tem 4 gols na copa do mundo.
// `);

// let usuarios = [
//     {
//         id:1,
//         nome: "clara", 
//         email: "clara@gmail.com", 
//         cpf: "063.521.943-38"
//     },
//     {
//         id:2,
//         nome: "ana",
//         email: "ana@gmail.com",
//         cpf: "123.123.123-12"
//     }
// ]
// console.log(`O usuário de nome ${usuarios[0].nome} de cpf ${usuarios[0].cpf} está convocada para copa.`); 


const carro = {
  marca: "Toyota",
  modelo: "Corolla",
  ano: 2022
};
console.log(`${carro.marca} ${carro.modelo} ${carro.ano}`)

const pessoa = {
  nome: "Elias",
  idade: 25
};
console.log(`${pessoa.nome} ${pessoa.idade}`)
console.log(`${pessoa.nome} é o professor de ${pessoa.idade} anos`)

const produto = {
  nome: "Notebook",
  preco: 3500
}
console.log(`O ${produto.nome} é de valor ${produto.preco}`)


console.log(produto.preco);
produto.preco = 3000
console.log(produto.preco);

let carros = [
  ["Toyota", "Corolla", 2022, "Gasolina"],
  ["Honda", "Civic", 2021, "Flex"],
  ["Ford", "Mustang", 2020, "Gasolina"],
  ["Chevrolet", "Onix", 2023, "Flex"],
  ["Volkswagen", "Golf", 2019, "Diesel"],
  ["Fiat", "Argo", 2022, "Flex"],
  ["Hyundai", "HB20", 2021, "Flex"],
  ["Renault", "Kwid", 2023, "Gasolina"],
  ["BMW", "320i", 2022, "Gasolina"],
  ["Jeep", "Compass", 2024, "Diesel"]
];
console.log(`O carro ${carros[9] [0]} ${carros[9] [1]} ano ${carros [9] [2]} é uma bomba` );

// O carro Jeep Compass ano 2022 é uma bomba
console.log(`O carro ${carros[9] [0]} ${carros[9] [1]} ano ${carros [9] [2]} é movido a gasolina` );



// A BMW 320i é um carro movido a gasolina

// O fiat Argo está de promoção, 2 salgado e uma coca tu leva

// Toyota corolla é um carro de jovem nascidos em 1978

