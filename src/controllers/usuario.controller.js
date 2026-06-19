import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await prisma.usuario.findMany();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const criarUsuario = async (req, res) => {
  try {
    const { nome, login, senha } = req.body;

    const usuario = await prisma.usuario.create({
      data: {
        nome,
        login,
        senha,
      },
    });

    res.status(201).json(usuario);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};