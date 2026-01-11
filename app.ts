import { addStudent } from "./dal.ts";
import sequelize, { createDbAndTables } from "./sequelize.ts";

async function app() { 
    await createDbAndTables()
    
}

app()