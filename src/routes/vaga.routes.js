import { Router } from "express";
import {
  listarVagas,
  criarVaga,
  atualizarVaga
} from "../controllers/vaga.controller.js";

const router = Router();

/**
 * @swagger
 * /vagas:
 *   get:
 *     summary: Lista todas as vagas
 *     responses:
 *       200:
 *         description: Lista de vagas
 */
router.get("/", listarVagas);

/**
 * @swagger
 * /vagas:
 *   post:
 *     summary: Cadastra uma vaga
 *     responses:
 *       201:
 *         description: Vaga criada com sucesso
 */
router.post("/", criarVaga);

/**
 * @swagger
 * /vagas/{id}:
 *   put:
 *     summary: Atualiza uma vaga
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Vaga atualizada com sucesso
 */
router.put("/:id", atualizarVaga);

export default router;