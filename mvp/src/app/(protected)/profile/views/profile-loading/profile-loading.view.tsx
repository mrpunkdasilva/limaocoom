import { Skeleton } from "@/shared/components/ui/skeleton";
import { Card, CardContent } from "@/shared/components/ui/card";

export function ProfileLoadingView({ title }: { title: string }) {
  return (
    <div className="flex flex-col p-4 sm:p-6 pb-28 gap-8">
      <h1 className="font-bold text-lg">{title}</h1>

      <Card className="border shadow-xs">
        <CardContent className="p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4">
          <Skeleton className="h-20 w-20 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Skeleton className="h-4 w-36" />
        <Card className="border shadow-xs">
          <CardContent className="p-4 space-y-3">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
