"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"
import { cn } from "@/lib/utils"

function Tabs({ className, ...props }) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("w-full", className)}
      {...props}
    />
  )
}

function TabsList({ className, ...props }) {
  return (
    <div className="overflow-x-auto scrollbar-hide">
      <TabsPrimitive.List
        data-slot="tabs-list"
        className={cn(
          "inline-flex items-center justify-start gap-4 sm:gap-6 lg:gap-8 w-fit  border-b-2 border-muted-foreground/30 text-muted-foreground",
          className
        )}
        {...props}
      />
    </div>
  )
}

function TabsTrigger({ className, ...props }) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex items-center cursor-pointer justify-center whitespace-nowrap px-4 pb-3 pt-2 text-sm font-medium -mb-px border-b-2 border-transparent transition-colors focus:outline-hidden disabled:pointer-events-none disabled:opacity-50 hover:text-foreground data-[state=active]:text-foreground data-[state=active]:border-[#1E90FF] flex-shrink-0",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        "ring-offset-background focus:outline-hidden  focus:ring-ring focus:ring-offset-2",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }


