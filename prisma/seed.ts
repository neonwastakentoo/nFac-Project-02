import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const companies = [
  { name: "Nexora", description: "Fintech-платформа для малого бизнеса", logoEmoji: "💳", city: "Алматы" },
  { name: "Cloudberry", description: "Облачная инфраструктура для стартапов", logoEmoji: "☁️", city: "Астана" },
  { name: "Pixelworks", description: "Продуктовая дизайн-студия", logoEmoji: "🎨", city: "Алматы" },
  { name: "DataForge", description: "Data-платформа и аналитика", logoEmoji: "📊", city: "Шымкент" },
];

const grades = ["junior", "middle", "senior", "lead"];
const formats = ["remote", "office", "hybrid"];
const roles = [
  { title: "Frontend Developer", skills: "React,TypeScript,Tailwind" },
  { title: "Backend Developer", skills: "Node.js,PostgreSQL,REST API" },
  { title: "AI Engineer", skills: "LLM,Prompt Engineering,Python" },
  { title: "QA Engineer", skills: "Playwright,Jest,Test Automation" },
  { title: "Product Designer", skills: "Figma,UX Research,Design Systems" },
];

async function main() {
  await prisma.vacancy.deleteMany();
  await prisma.company.deleteMany();

  for (const c of companies) {
    const company = await prisma.company.create({ data: c });

    for (const role of roles) {
      const grade = grades[Math.floor(Math.random() * grades.length)];
      const format = formats[Math.floor(Math.random() * formats.length)];
      const base = grade === "junior" ? 300000 : grade === "middle" ? 600000 : grade === "senior" ? 900000 : 1300000;

      await prisma.vacancy.create({
        data: {
          title: `${role.title} (${grade})`,
          description: `Ищем ${role.title} уровня ${grade} в команду ${company.name}. Формат работы: ${format}.`,
          city: company.city,
          grade,
          format,
          salaryFrom: base,
          salaryTo: base + 200000,
          skills: role.skills,
          companyId: company.id,
        },
      });
    }
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
