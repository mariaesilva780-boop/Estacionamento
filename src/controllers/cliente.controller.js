import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// LISTAR CLIENTES
export const listarClientes = async (req, res) => {
  try {
    const clientes = await prisma.cliente.findMany({
      include: {
        veiculos: true,
      },
    });

    res.status(200).json(clientes);
  } catch (error) {
    console.error("Erro ao listar clientes:", error);
    res.status(500).json({ message: "Erro ao buscar clientes" });
  }
};

// CRIAR CLIENTE
export const criarCliente = async (req, res) => {
  try {
    const { nome, telefone, email } = req.body;

    const cliente = await prisma.cliente.create({
      data: {
        nome,
        telefone,
        email,
      },
    });

    res.status(201).json(cliente);
  } catch (error) {
    console.error("Erro ao criar cliente:", error);
    res.status(500).json({ message: "Erro ao criar cliente" });
  }
};