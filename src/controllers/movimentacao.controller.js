import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const registrarEntrada = async (req, res) => {
  const { veiculoId, vagaId, usuarioId } = req.body;

  try {
    const movimentacao = await prisma.movimentacao.create({
      data: {
        veiculoId,
        vagaId,
        usuarioId,
      },
    });

    await prisma.vaga.update({
      where: {
        id: vagaId,
      },
      data: {
        status: "OCUPADA",
      },
    });

    res.status(201).json(movimentacao);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const registrarSaida = async (req, res) => {
  const { valorTotal } = req.body;
  const { id } = req.params;

  try {
    const movimentacao = await prisma.movimentacao.update({
      where: {
        id: Number(id),
      },
      data: {
        dataSaida: new Date(),
        valorTotal,
      },
    });

    await prisma.vaga.update({
      where: {
        id: movimentacao.vagaId,
      },
      data: {
        status: "LIVRE",
      },
    });

    res.json(movimentacao);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const listarMovimentacoes = async (req, res) => {
  try {
    const movimentacoes = await prisma.movimentacao.findMany({
      include: {
        veiculo: true,
        vaga: true,
        usuario: true,
      },
    });

    res.json(movimentacoes);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};