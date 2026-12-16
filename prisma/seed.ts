import { PrismaClient, RoleSeniority } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clean DB (order matters because of relations)
  await prisma.userRole.deleteMany();
  await prisma.roleSkill.deleteMany();
  await prisma.userSkill.deleteMany();
  await prisma.role.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.course.deleteMany();
  await prisma.user.deleteMany();

  // Hash a dummy password
  const hashedPassword = await bcrypt.hash('password123', 10);

  // USER
  const user = await prisma.user.create({
    data: {
      email: 'test@careerforge.dev',
      fullName: 'Test User',
      password: hashedPassword, // ✅ required field
    },
  });

  // SKILLS
  await prisma.skill.createMany({
    data: [
      { name: 'JavaScript', category: 'Backend' },
      { name: 'TypeScript', category: 'Backend' },
      { name: 'Node.js', category: 'Backend' },
      { name: 'NestJS', category: 'Backend' },
      { name: 'PostgreSQL', category: 'Database' },
    ],
  });

  const allSkills = await prisma.skill.findMany();

  // USER SKILL LEVELS
  for (const skill of allSkills) {
    await prisma.userSkill.create({
      data: {
        userId: user.id,
        skillId: skill.id,
        level: Math.floor(Math.random() * 3) + 2, // 2–4
      },
    });
  }

  // ROLES
  const juniorRole = await prisma.role.create({
    data: {
      title: 'Backend Developer',
      domain: 'Backend',
      level: 1,
      seniority: RoleSeniority.JUNIOR,
    },
  });

  const midRole = await prisma.role.create({
    data: {
      title: 'Backend Developer',
      domain: 'Backend',
      level: 2,
      seniority: RoleSeniority.MID,
    },
  });

  const seniorRole = await prisma.role.create({
    data: {
      title: 'Backend Developer',
      domain: 'Backend',
      level: 3,
      seniority: RoleSeniority.SENIOR,
    },
  });

  // ROLE → SKILL REQUIREMENTS
  for (const skill of allSkills) {
    await prisma.roleSkill.createMany({
      data: [
        {
          roleId: juniorRole.id,
          skillId: skill.id,
          requiredLevel: 2,
        },
        {
          roleId: midRole.id,
          skillId: skill.id,
          requiredLevel: 3,
        },
        {
          roleId: seniorRole.id,
          skillId: skill.id,
          requiredLevel: 4,
        },
      ],
    });
  }

  // USER CURRENT ROLE
  await prisma.userRole.create({
    data: {
      userId: user.id,
      roleId: juniorRole.id,
    },
  });

  // COURSES (affiliate links)
  await prisma.course.createMany({
    data: [
      {
        title: 'Docker & Kubernetes: The Practical Guide',
        provider: 'Udemy',
        url: 'https://udemy.com/course/docker-kubernetes/?ref=affiliate-id',
        commission: 20,
        skill: 'Node.js',
      },
      {
        title: 'Mastering Prisma ORM',
        provider: 'Coursera',
        url: 'https://coursera.org/prisma-orm-course?ref=affiliate-id',
        commission: 15,
        skill: 'PostgreSQL',
      },
      {
        title: 'GraphQL Fundamentals',
        provider: 'Skillshare',
        url: 'https://skillshare.com/graphql-course?ref=affiliate-id',
        commission: 30,
        skill: 'TypeScript',
      },
      {
        title: 'NestJS Zero to Hero',
        provider: 'LinkedIn Learning',
        url: 'https://linkedin-learning.com/nestjs-course?ref=affiliate-id',
        commission: 25,
        skill: 'NestJS',
      },
    ],
  });

  console.log('✅ Seed completed successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
