"use client";

import { useQuoteStore } from "@/store/useQuoteStore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { User, Phone, Mail, FileCheck2, Trash2, Award, Building } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const { quotes, deleteQuote } = useQuoteStore();
  const [mounted, setMounted] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [installerProfile, setInstallerProfile] = useState({
    name: "Carlos Eduardo Silva",
    company: "CS Redes e Telecom",
    phone: "(11) 98765-4321",
    email: "carlos@csredes.com.br",
    cnpj: "12.345.678/0001-90"
  });

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("limao-installer-profile");
    if (saved) {
      try {
        setInstallerProfile(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, []);

  const handleSaveProfile = () => {
    localStorage.setItem("limao-installer-profile", JSON.stringify(installerProfile));
    setIsEditing(false);
  };

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  if (!mounted) return null;

  return (
    <div className="flex flex-col p-4 sm:p-6 pb-28 gap-8">
      {/* Header Profile Info */}
      <div className="bg-card p-5 sm:p-6 rounded-2xl border shadow-xs flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
        <div className="h-20 w-20 sm:h-16 sm:w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-2xl flex-shrink-0">
          <User className="h-9 w-9 sm:h-8 sm:w-8 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 mb-3">
            <h1 className="font-bold text-lg sm:text-base line-clamp-1">{installerProfile.name}</h1>
            <Badge className="bg-primary text-[10px] h-4 whitespace-nowrap">Verificado</Badge>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-1">{installerProfile.company}</p>
          <span className="text-[11px] text-emerald-600 font-semibold flex items-center justify-center sm:justify-start gap-1 mt-1">
            <Award className="h-3 w-3 flex-shrink-0" /> Parceiro Credenciado Limão
          </span>
        </div>
      </div>

      {/* Installer Data Form / Display */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Dados do Instalador</h2>
          <Button variant="ghost" size="sm" className="h-7 text-xs text-primary" onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}>
            {isEditing ? "Salvar" : "Editar"}
          </Button>
        </div>

        <Card className="border shadow-xs">
          <CardContent className="p-4 space-y-3 text-xs">
            {isEditing ? (
              <div className="space-y-3">
                <div>
                  <label className="text-muted-foreground font-semibold">Nome Completo</label>
                  <Input 
                    value={installerProfile.name} 
                    onChange={(e) => setInstallerProfile({ ...installerProfile, name: e.target.value })} 
                    className="mt-1 h-9 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold">Empresa / Razão Social</label>
                  <Input 
                    value={installerProfile.company} 
                    onChange={(e) => setInstallerProfile({ ...installerProfile, company: e.target.value })} 
                    className="mt-1 h-9 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold">Telefone WhatsApp</label>
                  <Input 
                    value={installerProfile.phone} 
                    onChange={(e) => setInstallerProfile({ ...installerProfile, phone: e.target.value })} 
                    className="mt-1 h-9 text-xs"
                  />
                </div>
                <div>
                  <label className="text-muted-foreground font-semibold">E-mail</label>
                  <Input 
                    value={installerProfile.email} 
                    onChange={(e) => setInstallerProfile({ ...installerProfile, email: e.target.value })} 
                    className="mt-1 h-9 text-xs"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-foreground">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span className="font-semibold">{installerProfile.company}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{installerProfile.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{installerProfile.email}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quote History (CRUD operations) */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            Histórico de Orçamentos ({quotes.length})
          </h2>
        </div>

        {quotes.length === 0 ? (
          <div className="text-center p-6 bg-card rounded-xl border text-muted-foreground text-xs">
            Nenhum orçamento salvo no histórico ainda.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {quotes.map((q) => (
              <Card key={q.id} className="overflow-hidden border shadow-xs bg-card">
                <CardContent className="p-3 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <FileCheck2 className="h-4 w-4 text-primary" />
                        <h3 className="font-bold text-sm">{q.title}</h3>
                      </div>
                      <span className="text-[10px] text-muted-foreground">Gerado em {q.createdAt}</span>
                    </div>
                    <Badge variant={q.status === "sent" ? "default" : "secondary"} className="text-[10px]">
                      {q.status === "sent" ? "Enviado Wpp" : "Rascunho"}
                    </Badge>
                  </div>

                  <div className="bg-accent/30 p-2 rounded-lg text-xs space-y-1">
                    {q.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-[11px] text-muted-foreground">
                        <span className="line-clamp-1">{item.quantity}x {item.name}</span>
                        <span>{formatCurrency(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-1 border-t">
                    <span className="font-bold text-sm text-primary">{formatCurrency(q.total)}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs text-destructive hover:bg-destructive/10"
                      onClick={() => deleteQuote(q.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5 mr-1" /> Excluir
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
