const { PrismaClient } = require("@prisma/client");
const data = require("./mockdata.json");
const prisma = new PrismaClient();

async function main() {
  const clerkId = "user_366XWE7DeStWm1O342UFLiQafLV";
  const jobs = data.map((job) => {
    return {
      ...job,
      clerkId,
    };
  });
  for (const job of jobs) {
    await prisma.job.create({
      data: job,
    });
  }
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
