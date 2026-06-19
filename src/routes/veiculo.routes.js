import { Router } from "express";
import {
  listarVeiculos,
  criarVeiculo,
  atualizarVeiculo
} from "../controllers/veiculo.controller.js";

const router = Router();

/**
 * @swagger
 * /veiculos:
 *   get:
 *     summary: Lista todos os veículos
 *     responses:
 *       200:
 *         description: Lista de veículos
 */
router.get("/", listarVeiculos);

/**
 * @swagger
 * /veiculos:
 *   post:
 *     summary: Cadastra um veículo
 *     responses:
 *       201:
 *         description: Veículo criado com sucesso
 */
router.post("/", criarVeiculo);

/**
 * @swagger
 * /veiculos/{id}:
 *   put:
 *     summary: Atualiza um veículo
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Veículo atualizado com sucesso
 */
router.put("/:id", atualizarVeiculo);

export default router;