import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const listarVagas = async (req, res) => {
  try {
    const vagas = await prisma.vaga.findMany();
    res.json(vagas);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const criarVaga = async (req, res) => {
  try {
    const { numero } = req.body;

    const vaga = await prisma.vaga.create({
      data: {
        numero,
      },
    });

    res.status(201).json(vaga);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};