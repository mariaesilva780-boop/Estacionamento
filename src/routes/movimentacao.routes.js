import { Router } from "express";
import {
  listarMovimentacoes,
  criarMovimentacao,
  atualizarMovimentacao
} from "../controllers/movimentacao.controller.js";

const router = Router();

/**
 * @swagger
 * /movimentacoes:
 *   get:
 *     summary: Lista todas as movimentações
 *     responses:
 *       200:
 *         description: Lista de movimentações
 */
router.get("/", listarMovimentacoes);

/**
 * @swagger
 * /movimentacoes:
 *   post:
 *     summary: Registra uma movimentação
 *     responses:
 *       201:
 *         description: Movimentação criada com sucesso
 */
router.post("/", criarMovimentacao);

/**
 * @swagger
 * /movimentacoes/{id}:
 *   put:
 *     summary: Atualiza uma movimentação
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Movimentação atualizada com sucesso
 */
router.put("/:id", atualizarMovimentacao);

export default router;