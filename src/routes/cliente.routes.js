import { Router } from "express";
import {
  listarClientes,
  criarCliente,
  atualizarCliente
} from "../controllers/cliente.controller.js";

const router = Router();

/**
 * @swagger
 * /clientes:
 *   get:
 *     summary: Lista todos os clientes
 *     responses:
 *       200:
 *         description: Lista de clientes
 */
router.get("/", listarClientes);

/**
 * @swagger
 * /clientes:
 *   post:
 *     summary: Cadastra um cliente
 *     responses:
 *       201:
 *         description: Cliente criado com sucesso
 */
router.post("/", criarCliente);

/**
 * @swagger
 * /clientes/{id}:
 *   put:
 *     summary: Atualiza um cliente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Cliente atualizado com sucesso
 */
router.put("/:id", atualizarCliente);

export default router;