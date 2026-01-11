import { Sequelize } from "sequelize"
import { createConnection } from "mysql2/promise"

const sequelize = new Sequelize("students_db", "appuser", "apppass", {
    dialect: "mysql",
    host: "localhost",
    port: 3306,
})

async function syncDB() {
    try {
        const connection = await createConnection({
            host: "localhost",
            user: "appuser",
            password: "apppass"
        });
        const [data] = await connection.query('CREATE DATABASE IF NOT EXISTs students_db')
        console.log("db connected");
    } catch (error) {
        console.log(error);
    }
}

export async function createDbAndTables() {
    await syncDB()
    sequelize.authenticate().then(async () => {
        console.log("connect to db");
        await sequelize.sync()
        console.log("tables are reddy");   
    }).catch(err => {
        console.log("err connect to db: " + err);
    })
}

export default sequelize
