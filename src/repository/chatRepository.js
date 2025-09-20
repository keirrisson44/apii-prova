import { connection } from './connection.js';


export async function inserirMensagem(usuarioId, salaId, mensagem) {
    const comando = `
    INSERT INTO chat (usuario_id, sala_id, mensagem, criacao) VALUES (?, ?, ?, NOW());
    `
    const [registros] = await connection.query(comando, [usuarioId, salaId, mensagem]);
  return registros.insertId;
}


export async function listarMensagensPorSala(salaId) {
    const comando = `
    select * from chat
    where sala_id = ?
    `

    let [registros] = await connection.query(comando , salaId)
    return registros[0]
    
}