require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./db");
const Pokemon = require("./models/Pokemon");


const pokemons = [
    {name:"Pikachu" , type: ["Eletrico"], level: 12},
];

async function main(){
    await connectDB();

    try{
        const salvos = await Pokemon.insertMany(pokemons);
        console.log(`${salvos.length} Pokemons cadastrados com sucesso!`)
    } catch {error} {
        console.error("Erro ao cadastrar Pokemons:", error.message);
    }
    await mongoose.disconnect();
}
main();