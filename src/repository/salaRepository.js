import { connection } from './connection.js';


export async function inserirSala(nome, usuarioId) {
    const comando = `
    INSERT INTO sala (nome, usuario_id) VALUES (?, ?);
    `

    let [resultado] = await connection.query(comando, [
        nome.nome,
        usuarioId
    ])
    return resultado.insertId
}


export async function buscarSalaPorId(salaId) {
    const comando = `
    select * from sala
    where id = ?
    `

    let [registros] = await connection.query(comando , salaId)
    return registros[0]
   
}

