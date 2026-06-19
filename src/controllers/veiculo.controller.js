import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const listarVeiculos = async (req, res) => {
  try {
    const veiculos = await prisma.veiculo.findMany({
      include: {
        cliente: true,
      },
    });

    res.json(veiculos);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};

export const criarVeiculo = async (req, res) => {
  try {
    const { placa, modelo, marca, tipo, cor, clienteId } = req.body;

    const veiculo = await prisma.veiculo.create({
      data: {
        placa,
        modelo,
        marca,
        tipo,
        cor,
        clienteId,
      },
    });

    res.status(201).json(veiculo);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
};