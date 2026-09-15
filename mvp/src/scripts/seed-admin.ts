import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { resolve } from "path";

dotenv.config({ path: resolve(__dirname, "../../.env.local") });

const MONGODB_URI = process.env.MONGODB_URI ?? "";

if (!MONGODB_URI) {
  console.error("MONGODB_URI não definido no .env.local");
  process.exit(1);
}

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["installer", "admin"], default: "installer" },
    company: { type: String, trim: true, default: "" },
    phone: { type: String, trim: true, default: "" },
    cnpj: { type: String, trim: true, default: "" },
    image: { type: String, default: "" },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Conectado ao MongoDB");

    const adminEmail = "admin@limaocoom.com.br";
    const existing = await User.findOne({ email: adminEmail });

    if (existing) {
      console.log(`Admin já existe: ${adminEmail}`);
      await mongoose.disconnect();
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("admin123", 12);

    await User.create({
      name: "Administrador Limão",
      email: adminEmail,
      password: hashedPassword,
      role: "admin",
      company: "Limão Comunicação",
      phone: "(11) 99999-9999",
      cnpj: "00.000.000/0001-00",
    });

    console.log("Admin criado com sucesso!");
    console.log(`Email: ${adminEmail}`);
    console.log(`Senha: admin123`);
    console.log("IMPORTANTE: Altere a senha após o primeiro login!");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Erro ao criar admin:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seed();
