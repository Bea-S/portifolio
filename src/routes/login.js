const express = require("express");
const router = express.Router();

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Realiza login na aplicação
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 example: 123
 *     responses:
 *       200:
 *         description: Login bem-sucedido
 *       401:
 *         description: Credenciais inválidas
 */
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "123") {
    return res.json({ message: "✅ Login bem-sucedido!", username });
  }

  res.status(401).json({ message: "❌ Usuário ou senha inválidos." });
});

module.exports = router;
