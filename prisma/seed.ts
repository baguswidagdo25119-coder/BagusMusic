import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth.ts";

const db = new PrismaClient();

async function main() {
  // Roles & permissions (seed via settings/role permissions simplified)
  const owner = await db.user.upsert({
    where: { email: "owner@bagusmusik.id" },
    update: {},
      create: {
        email: "owner@bagusmusik.id",
        password: await hashPassword("owner123"),
        name: "Owner BagusMusik",
      role: "OWNER",
      phone: "085888058820",
      address: "Desa Tambakroto, Kec. Kajen, Kab. Pekalongan",
    },
  });

  const admin = await db.user.upsert({
    where: { email: "admin@bagusmusik.id" },
    update: {},
    create: {
      email: "admin@bagusmusik.id",
      password: await hashPassword("admin123"),
      name: "Admin",
      role: "ADMIN",
    },
  });

  const teknisi = await db.user.upsert({
    where: { email: "teknisi@bagusmusik.id" },
    update: {},
    create: {
      email: "teknisi@bagusmusik.id",
      password: await hashPassword("teknisi123"),
      name: "Teknisi",
      role: "TEKNISI",
    },
  });

  const kasir = await db.user.upsert({
    where: { email: "kasir@bagusmusik.id" },
    update: {},
    create: {
      email: "kasir@bagusmusik.id",
      password: await hashPassword("kasir123"),
      name: "Kasir",
      role: "KASIR",
    },
  });

  // Services
  await db.service.createMany({
    data: [
      { name: "Servis Gitar Akustik", category: "Gitar", basePrice: 150000, duration: 60 },
      { name: "Servis Gitar Elektrik", category: "Gitar", basePrice: 200000, duration: 60 },
      { name: "Servis Bass", category: "Bass", basePrice: 150000, duration: 60 },
      { name: "Servis Keyboard", category: "Keyboard", basePrice: 200000, duration: 90 },
      { name: "Servis Drum", category: "Drum", basePrice: 250000, duration: 120 },
      { name: "Servis Mikrofon", category: "Mikrofon", basePrice: 100000, duration: 45 },
    ],
    skipDuplicates: true,
  });

  // Settings (Kontak Bisnis)
  await db.settings.createMany({
    data: [
      { key: "business_contact_wa", value: "+6285888058830" },
      { key: "business_contact_address", value: "Desa Tambakroto, Kec. Kajen, Kab. Pekalongan" },
      { key: "business_contact_email", value: "baguswidagdo117@gmail.com" },
    ],
    skipDuplicates: true,
  });

  console.log("Seed selesai. User: owner@bagusmusik.id / owner123");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await db.$disconnect(); });
