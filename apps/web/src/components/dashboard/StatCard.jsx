import { Card } from '@/components/ui/card';

export default function StatCard({ label, value, icon: Icon }) {
  return (
    <Card className="flex items-center justify-between gap-3 p-4">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      </div>
      <span className="rounded-lg bg-primary/10 p-2 text-primary"><Icon className="size-5" /></span>
    </Card>
  );
}
