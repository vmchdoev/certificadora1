
import {
  registerUser,
  loginUser
} from '../services/auth.service.js';

export async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    if (
      typeof name !== 'string' ||
      !name.trim() ||
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof password !== 'string' ||
      password.length < 8
    ) {
      return res.status(400).json({
        message: 'Informe nome, e-mail válido e senha com pelo menos 8 caracteres.'
      });
    }

    const user = await registerUser({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password
    });

    return res.status(201).json({
      message: 'Usuário cadastrado com sucesso!',
      user
    });
  } catch (error) {
    if (error.message === 'Este e-mail já está cadastrado.') {
      return res.status(409).json({
        message: error.message
      });
    }

    console.error(error);

    return res.status(500).json({
      message: 'Erro ao cadastrar usuário.'
    });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: 'E-mail e senha são obrigatórios.'
      });
    }

    const result = await loginUser({
      email: email.trim().toLowerCase(),
      password
    });

    return res.status(200).json({
      message: 'Login realizado com sucesso!',
      ...result
    });
  } catch (error) {
    if (error.message === 'E-mail ou senha inválidos.') {
      return res.status(401).json({
        message: error.message
      });
    }

    console.error(error);

    return res.status(500).json({
      message: 'Erro ao realizar login.'
    });
  }
}
