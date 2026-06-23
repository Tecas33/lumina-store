  const express = require('express');
  const { PrismaClient } = require('@prisma/client');
  const cors = require('cors');

  const app = express();
  const prisma = new PrismaClient();

  app.use(cors());
  app.use(express.json());

  // 1. Rota de Boas-vindas
  app.get('/  ', (req, res) => {
    res.send('🚀 API da Lumina Store está online!');
  });

  // 5. ROTA DE LOGIN
  app.post('/login', async (req, res) => {
    try {
      const { email, password } = req.body;

      // Busca o usuário pelo e-mail
      const user = await prisma.user.findUnique({
        where: { email: email },
      });

      if (!user) {
        return res.status(404).json({ error: "Usuário não encontrado." });
      }

      // Verifica a senha (em produção, use bcrypt para comparar senhas criptografadas!)
      if (user.password !== password) {
        return res.status(401).json({ error: "Senha incorreta." });
      }

      // Se deu tudo certo, retorna os dados (exceto a senha por segurança)
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);

    } catch (error) {
      res.status(500).json({ error: "Erro ao realizar login." });
    }
  });

  // 2. ROTA DE USUÁRIOS
  app.post('/users', async (req, res) => {
    try {
      const { email, name, password } = req.body;
      const newUser = await prisma.user.create({
        data: { email, name, password },
      });
      res.status(201).json(newUser);
    } catch (error) {
      res.status(400).json({ error: "Erro ao criar usuário." });
    }
  });

  app.get('/users', async (req, res) => {
    const users = await prisma.user.findMany();
    res.json(users);
  });

  // 3. ROTA DE CATEGORIAS (Corrigida com o slug)
  app.post('/categories', async (req, res) => {
    try {
      const { name } = req.body;
      // Criando o slug a partir do nome
      const generatedSlug = name.toLowerCase().replace(/ /g, '-');

      const category = await prisma.category.create({
        data: { 
          name: name, 
          slug: generatedSlug 
        }
      });
      res.json(category);
    } catch (error) {
      res.status(400).json({ error: "Erro ao criar categoria." });
    }
  });

  // ROTA PARA LISTAR CATEGORIAS (Para você ver os IDs)
  app.get('/categories', async (req, res) => {
    try {
      const categories = await prisma.category.findMany();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar categorias" });
    }
  });

  // 4. ROTA DE PRODUTOS (Corrigida com categoryId)
  app.post('/products', async (req, res) => {
    try {
      const { name, description, price, stock, image, categoryId } = req.body;

      const newProduct = await prisma.product.create({
        data: {
          name,
          description,
          price: parseFloat(price),
          stock: parseInt(stock),
          imageUrl: image, 
          category: {
            connect: { id: Number(categoryId) } 
          }
        },
      });

      res.status(201).json(newProduct);
    } catch (error) {
      console.error(error);
      res.status(400).json({ error: "Erro ao cadastrar produto. Verifique se o categoryId existe." });
    }
  });

  app.get('/products', async (req, res) => {
    const products = await prisma.product.findMany({
      include: { category: true } // Isso traz os dados da categoria junto com o produto!
    });
    res.json(products);
  });

  // --- ROTAS ADICIONAIS DE PRODUTOS ---

  // DELETAR PRODUTO
  app.delete('/products/:id', async (req, res) => {
    try {
      const { id } = req.params;
      await prisma.product.delete({
        where: { id: Number(id) }
      });
      res.status(204).send(); // Sucesso sem conteúdo
    } catch (error) {
      res.status(400).json({ error: "Erro ao excluir produto." });
    }
  });

  // EDITAR PRODUTO (PUT)
  app.put('/products/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const { name, description, price, stock, image, categoryId } = req.body;

      const updatedProduct = await prisma.product.update({
        where: { id: Number(id) },
        data: {
          name,
          description,
          price: parseFloat(price),
          stock: parseInt(stock),
          imageUrl: image,
          categoryId: Number(categoryId)
        },
      });
      res.json(updatedProduct);
    } catch (error) {
      res.status(400).json({ error: "Erro ao atualizar produto." });
    }
  });

  // --- ROTAS ADICIONAIS DE CATEGORIAS ---

  // DELETAR CATEGORIA
  app.delete('/categories/:id', async (req, res) => {
    try {
      const { id } = req.params;
      await prisma.category.delete({
        where: { id: Number(id) }
      });
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: "Erro ao excluir categoria. Verifique se há produtos nela." });
    }
  });

  // O app.listen DEVE ser sempre a última coisa do arquivo!
  const PORT = 3001;
  app.listen(PORT, () => {
    console.log(`🚀 Server rodando em http://localhost:${PORT}`);
  });