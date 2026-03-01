const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const config = require('../config');

const prisma = new PrismaClient();

async function register(data) {
  const { email, password, role, phone, fullName } = data;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new Error('Email already registered');
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      role: role || 'STUDENT',
      phone,
      fullName: fullName || email.split('@')[0],
    },
    select: { id: true, email: true, role: true, fullName: true, createdAt: true },
  });
  return { user, token: generateToken(user.id) };
}

async function login(email, password) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new Error('Invalid email or password');
  }
  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    throw new Error('Invalid email or password');
  }
  return {
    user: { id: user.id, email: user.email, role: user.role, fullName: user.fullName },
    token: generateToken(user.id),
  };
}

function generateToken(userId) {
  return jwt.sign({ userId }, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
}

module.exports = { register, login, generateToken };
