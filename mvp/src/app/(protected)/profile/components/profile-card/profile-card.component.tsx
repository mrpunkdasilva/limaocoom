import { User } from "lucide-react";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";

export function ProfileCard({ name, company }: { name: string; company: string }) {
  return (
    <Card className="border shadow-xs">
      <CardContent className="p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
        <div className="h-20 w-20 sm:h-16 sm:w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-2xl flex-shrink-0">
          <User className="h-9 w-9 sm:h-8 sm:w-8 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 mb-3">
            <h1 className="font-bold text-lg sm:text-base line-clamp-1">{name}</h1>
            <Badge className="bg-primary text-[10px] h-4 whitespace-nowrap">Verificado</Badge>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-1">{company}</p>
          <span className="text-[11px] text-emerald-600 font-semibold flex items-center justify-center sm:justify-start gap-1 mt-1">
            Parceiro Credenciado Limão
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
