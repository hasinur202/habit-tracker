const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  const pwd = await bcrypt.hash('password123', 10);
  const u = await prisma.user.upsert({
    where: { email: 'demo@local' },
    update: {},
    create: { email: 'demo@local', password: pwd, name: 'Demo User' }
  });

  await prisma.habit.createMany({
    data: [
      { title: 'Meditate', color: '#FFD700', frequency: 'daily', userId: u.id },
      { title: 'Read 20 pages', color: '#00BFFF', frequency: 'daily', userId: u.id }
    ]
  });

  console.log('Seeded demo user & habits');
}
main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
