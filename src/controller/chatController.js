import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';
import * as chatRepo from '../repository/chatRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();


endpoints.post('/chat/:sala', autenticador, async (req, resp) => {
    const usuarioId = req.usuario.id;         
    const salaId = req.params.sala;           
    const { mensagem } = req.body;

    const permitido = await salaPermissaoRepo.verificarPermissaoSala(usuarioId, salaId);
    if (!permitido) {
      return resp.status(403).send({ erro: 'Você não tem permissão nesta sala.' });
    }

    
    const idMensagem = await chatRepo.inserirMensagem(usuarioId, salaId, mensagem);

    resp.status(201).send({
      id: idMensagem,
      usuarioId,
      salaId,
      mensagem,
      criacao: new Date()
    });
});


endpoints.get('/chat/:sala', autenticador, async (req, resp) => {
    let salaId = req.params.id
    let registros = await salaRepo.listarMensagensPorSala(salaId)
    resp.send(registros)
  
});


export default endpoints;