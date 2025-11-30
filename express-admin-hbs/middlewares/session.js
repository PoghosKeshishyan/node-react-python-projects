const session = require('express-session');
const { PrismaSessionStore } = require('@quixo3/prisma-session-store');
const { prisma } = require('../prisma/prisma-client');

const sessionConfig = {
  secret: process.env.SECRET_KEY,
  resave: false,
  saveUninitialized: false,
  store: new PrismaSessionStore(prisma, {
    checkPeriod: 2 * 60 * 1000,
    dbRecordIdIsSessionId: true,
  }),
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 365 * 10, // pahum em sessian 10 tari, iprev te mshtakan
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  },
};

module.exports = {
  sessionMiddleware: session(sessionConfig),
};