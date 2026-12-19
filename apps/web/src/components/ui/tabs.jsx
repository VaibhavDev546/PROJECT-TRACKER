import * as T from '@radix-ui/react-tabs';
import { cn } from '@/utils/cn';

export const Tabs = T.Root;
export const TabsContent = ({ className, ...props }) => <T.Content className={cn('mt-4', className)} {...props} />;
export const TabsList = (props) => (
  <T.List className="inline-flex max-w-full gap-1 overflow-x-auto rounded-lg bg-muted p-1" {...props} />
);
export const TabsTrigger = (props) => (
  <T.Trigger className="whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground data-[state=active]:bg-white data-[state=active]:text-foreground data-[state=active]:shadow-sm" {...props} />
);
