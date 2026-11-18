require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./db");
const Pokemon = require("./models/Pokemon");

async function main(){
    await connectDB();

    const pokemons = await Pokemon.find();

    if (pokemons.length == 0){
        console.log("Nenhum pokemon cadastrado");
    }else{
        console.table(
            pokemons.map((p) => ({
                id: p.id.toString(),
                nome: p.name,
                tipos: p.type.join (", "),
                nivel: p.level,

            }))
        );
    }
    await mongoose.disconnect();
}
main();