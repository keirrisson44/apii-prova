import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';
import * as salaRepo from '../repository/salaRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();



endpoints.post('/sala/:sala/entrar', autenticador, async (req, resp) => {
    const usuarioLogadoId = req.user.id;
    const salaId = req.params.sala;

    const permissaoId = await salaPermissaoRepo.inserirPermissao(salaId, usuarioLogadoId, false);

    resp.status(201).send({
        mensagem: 'Solicitação de entrada registrada. Aguarde aprovação do criador da sala.',
        permissaoId
    });
});

    
endpoints.post('/sala/:sala/aprovar/:usuario', autenticador, async (req, resp) => {
    const usuarioLogadoId = req.user.id;   
    const salaId = req.params.sala;
    const usuarioId = req.params.usuario;  

    const sala = await salaRepo.buscarSalaPorId(salaId); 
    if (sala.criador_id !== usuarioLogadoId) {
        return resp.status(403).send({ erro: 'Apenas o criador da sala pode aprovar usuários' });
    }

    await salaPermissaoRepo.aprovarPermissao(salaId, usuarioId);

    resp.status(200).send({
        mensagem: 'Usuário aprovado com sucesso'
    });
});




export default endpoints;