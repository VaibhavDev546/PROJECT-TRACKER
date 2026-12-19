import { cn } from '@/utils/cn';

export const Table = ({ className, ...props }) => (
  <div className="w-full overflow-x-auto"><table className={cn('w-full text-left text-sm', className)} {...props} /></div>
);
export const TableHeader = (props) => <thead className="border-b text-muted-foreground" {...props} />;
export const TableBody = (props) => <tbody className="divide-y" {...props} />;
export const TableRow = ({ className, ...props }) => <tr className={cn('hover:bg-muted/50', className)} {...props} />;
export const TableHead = ({ className, ...props }) => <th className={cn('whitespace-nowrap px-4 py-3 font-medium', className)} {...props} />;
export const TableCell = ({ className, ...props }) => <td className={cn('px-4 py-3 align-middle', className)} {...props} />;
