import { Bar, BarChart, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const featureData = (s) => [
  { name: 'Completed', value: s.completedFeatures, color: '#10b981' },
  { name: 'In Progress', value: s.inProgressFeatures, color: '#3b82f6' },
  { name: 'Pending', value: s.pendingFeatures, color: '#94a3b8' },
  { name: 'Blocked', value: s.blockedFeatures, color: '#ef4444' },
];
const moduleData = (s) => [
  { name: 'Not started', value: s.notStartedModules },
  { name: 'In progress', value: s.inProgressModules },
  { name: 'Completed', value: s.completedModules },
  { name: 'On hold', value: s.onHoldModules },
];

function ChartCard({ title, empty, emptyText, children }) {
  return (
    <Card>
      <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
      <CardContent>
        {empty
          ? <p className="flex h-60 items-center justify-center text-sm text-muted-foreground">{emptyText}</p>
          : <div className="h-60"><ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer></div>}
      </CardContent>
    </Card>
  );
}

export default function Charts({ stats }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <ChartCard title="Features by status" empty={!stats.totalFeatures} emptyText="No features yet">
        <PieChart>
          <Pie data={featureData(stats)} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85}>
            {featureData(stats).map((d) => <Cell key={d.name} fill={d.color} />)}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ChartCard>
      <ChartCard title="Modules by status" empty={!stats.totalModules} emptyText="No modules yet">
        <BarChart data={moduleData(stats)}>
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis allowDecimals={false} width={30} tick={{ fontSize: 12 }} />
          <Tooltip />
          <Bar dataKey="value" name="Modules" fill="#4f46e5" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ChartCard>
    </div>
  );
}
