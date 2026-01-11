
import sequelize from "./sequelize.ts"
import { DataTypes } from "sequelize"

const student  = sequelize.define("students", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    fullName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING,
        defaultValue: true
    }
} , {
    timestamps: true
})

export { 
    student 
}

