import { Router } from "express";
import {
  listarUsuarios,
  criarUsuario,
  atualizarUsuario
} from "../controllers/usuario.controller.js";

const router = Router();

/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Lista todos os usuários
 *     responses:
 *       200:
 *         description: Lista de usuários
 */
router.get("/", listarUsuarios);

/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Cadastra um usuário
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso
 */
router.post("/", criarUsuario);

/**
 * @swagger
 * /usuarios/{id}:
 *   put:
 *     summary: Atualiza um usuário
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Usuário atualizado com sucesso
 */
router.put("/:id", atualizarUsuario);

export default router;