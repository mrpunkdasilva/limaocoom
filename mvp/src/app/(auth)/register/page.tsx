"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Flex } from "@/shared/components/ui/flex";
import { Stack } from "@/shared/components/ui/stack";
import { Box } from "@/shared/components/ui/box";
import { UserPlus, User, Mail, Lock, Building, Phone, FileCheck2, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    company: "",
    phone: "",
    cnpj: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("As senhas não coincidem");
      return;
    }

    if (form.password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          company: form.company,
          phone: form.phone,
          cnpj: form.cnpj,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Erro ao criar conta");
        setLoading(false);
        return;
      }

      const result = await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      if (result?.error) {
        router.push("/login");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch {
      setError("Erro ao criar conta");
      setLoading(false);
    }
  };

  return (
    <Flex align="center" justify="center" className="min-h-screen p-4 bg-background">
      <Card className="w-full max-w-md border shadow-xs">
        <CardContent className="p-6 sm:p-8">
          <Flex direction="column" align="center" className="text-center mb-8">
            <Box className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserPlus className="h-8 w-8 text-primary" />
            </Box>
            <h1 className="text-2xl font-bold">Criar Conta</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Torne-se um parceiro Limão
            </p>
          </Flex>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Box className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg text-center">
                {error}
              </Box>
            )}

            <Stack gap={2}>
              <label className="text-sm font-medium">Nome Completo *</label>
              <Box className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Seu nome"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="pl-10"
                  required
                />
              </Box>
            </Stack>

            <Stack gap={2}>
              <label className="text-sm font-medium">Email *</label>
              <Box className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="pl-10"
                  required
                />
              </Box>
            </Stack>

            <Stack gap={2}>
              <label className="text-sm font-medium">Senha *</label>
              <Box className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Mínimo 6 caracteres"
                  value={form.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  className="pl-10 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </Box>
            </Stack>

            <Stack gap={2}>
              <label className="text-sm font-medium">Confirmar Senha *</label>
              <Box className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Repita a senha"
                  value={form.confirmPassword}
                  onChange={(e) => handleChange("confirmPassword", e.target.value)}
                  className="pl-10"
                  required
                />
              </Box>
            </Stack>

            <Box className="border-t pt-4 mt-4">
              <p className="text-xs text-muted-foreground mb-3">Dados profissionais (opcional)</p>
            </Box>

            <Stack gap={2}>
              <label className="text-sm font-medium">Empresa</label>
              <Box className="relative">
                <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Razão social"
                  value={form.company}
                  onChange={(e) => handleChange("company", e.target.value)}
                  className="pl-10"
                />
              </Box>
            </Stack>

            <Stack gap={2}>
              <label className="text-sm font-medium">Telefone</label>
              <Box className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="(11) 99999-9999"
                  value={form.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="pl-10"
                />
              </Box>
            </Stack>

            <Stack gap={2}>
              <label className="text-sm font-medium">CNPJ</label>
              <Box className="relative">
                <FileCheck2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="00.000.000/0001-00"
                  value={form.cnpj}
                  onChange={(e) => handleChange("cnpj", e.target.value)}
                  className="pl-10"
                />
              </Box>
            </Stack>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Criando conta..." : "Criar Conta"}
            </Button>
          </form>

          <Box className="mt-6 text-center text-sm text-muted-foreground">
            Já tem uma conta?{" "}
            <Link href="/login" className="text-primary font-medium hover:underline">
              Entrar
            </Link>
          </Box>
        </CardContent>
      </Card>
    </Flex>
  );
}
