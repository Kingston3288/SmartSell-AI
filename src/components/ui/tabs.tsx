"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export const Tabs = TabsPrimitive.Root;
export const TabsList = (
  props: TabsPrimitive.TabsListProps & { className?: string }
) => (
  <TabsPrimitive.List
    className={cn(
      "inline-flex items-center gap-1 rounded-full bg-white/5 p-1 border border-white/10 backdrop-blur",
      props.className
    )}
    {...props}
  />
);
export const TabsTrigger = (
  props: TabsPrimitive.TabsTriggerProps & { className?: string }
) => (
  <TabsPrimitive.Trigger
    className={cn(
      "rounded-full px-4 py-2 text-sm font-semibold text-white/70 transition-all data-[state=active]:bg-white data-[state=active]:text-slate-900 shadow-sm",
      props.className
    )}
    {...props}
  />
);
export const TabsContent = TabsPrimitive.Content;
