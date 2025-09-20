import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaRepo from '../repository/salaRepository.js';
import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();


endpoints.post('/sala', autenticador, async (req, resp) => {
    let usuarioLogadoId = req.user.id
    let nome = req.body

      if (!nome) {
            return resp.status(400).send({ erro: 'Nome da sala é obrigatório' });
        }

        let novaSalaId = await salaRepo.inserirSala(nome, usuarioLogadoId);

        resp.status(201).send({
            mensagem: 'Sala criada com sucesso',
            salaId: novaSalaId
        });
    
});

endpoints.get('/sala/:id' , async (req , resp) =>{
    let salaId = req.params.id
    let registros = await salaRepo.buscarSalaPorId(salaId)
    resp.send(registros)
})


export default endpoints;