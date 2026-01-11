import { student } from "./students.ts"

interface IStudent {
    id?: number,
    fullName: string,
    email: string,
    phone?: string
}

async function addStudent( fullName: string, email: string, phone: string , id?:number ) {
    const data: IStudent = {id, fullName, email, phone}
    const res = await student.create({...data})
    console.log(`Added course with id ${res.dataValues.id}`)
}

async function getAllStudents() {
    const students:IStudent[] = []
    const res = await student.findAll()
    res.forEach(student => students.push(student.dataValues))
    return students
}

async function getStudentsById(id: number) {
    const res = await student.findByPk(id)
    return res.dataValues
}

export {
    addStudent,
    getAllStudents
}
