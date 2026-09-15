import { ProfileCard } from "../../components/profile-card/profile-card.component";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Stack } from "@/shared/components/ui/stack";
import { Trash2, FileCheck2, LogOut, Pencil, Building, Phone, Mail } from "lucide-react";
import { signOut } from "next-auth/react";
import type { ProfileViewProps } from "../../types/profile.types";

const formatCurrency = (val: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(val);

export function ProfileView({ user, quotes, onEdit, onDeleteQuote }: ProfileViewProps) {
  return (
    <div className="flex flex-col p-4 sm:p-6 pb-28 gap-8">
      <ProfileCard name={user.name} company={user.company} />

      <Stack gap={4}>
        <div className="flex justify-between items-center px-1">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            Dados do Instalador
          </h2>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs text-destructive"
              onClick={() => signOut({ callbackUrl: "/login" })}
            >
              <LogOut className="h-3.5 w-3.5 mr-1" /> Sair
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs text-primary"
              onClick={onEdit}
            >
              <Pencil className="h-3.5 w-3.5 mr-1" /> Editar
            </Button>
          </div>
        </div>

        <Card className="border shadow-xs">
          <CardContent className="p-4 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-foreground">
              <Building className="h-4 w-4 text-muted-foreground" />
              <span className="font-semibold">{user.company || "Não informado"}</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>{user.phone || "Não informado"}</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span>{user.email}</span>
            </div>
          </CardContent>
        </Card>
      </Stack>

      <Stack gap={4}>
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
                      onClick={() => onDeleteQuote(q.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5 mr-1" /> Excluir
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </Stack>
    </div>
  );
}
