import { connection } from './connection.js';


export async function inserirPermissao(salaId, usuarioId, aprovado = false) {
    const comando = `
        INSERT INTO salaPermissao (sala_id, usuario_id, aprovado) 
        VALUES (?, ?, ?);
    `;

    
    const [resultado] = await connection.query(comando, [
        salaId,
        usuarioId,
        aprovado
    ]);


    return resultado.insertId;
}


export async function aprovarPermissao(salaId, usuarioId) {
    const comando = `
        UPDATE salaPermissao
        SET aprovado = TRUE
        WHERE sala_id = ? AND usuario_id = ?;
    `;

    const resultado = await connection.query(comando, [salaId, usuarioId]);

   
    return resultado;
}

export async function verificarPermissaoSala(salaId, usuarioId) {
  const comando = `
    SELECT *
      FROM sala_permissao
     WHERE sala_id = ? AND usuario_id = ?
     LIMIT 1
  `;

  const [registros] = await con.query(comando, [salaId, usuarioId]);
  return registros;
}