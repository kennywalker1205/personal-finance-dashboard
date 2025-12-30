import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

// Mock implementation of Button since we didn't explicitly create it yet but it's good to have.
// I'll create a simple button inline or assume standard shadcn button exists.
// Wait, I should probably generate the button component first if I want to use it properly.
// For now I'll create a Button component.

export default function Home() {
  const assets = [
    { title: "Savings", desc: "Low risk, stable growth.", href: "/savings" },
    { title: "Bonds", desc: "Government backed security.", href: "/bonds" },
    { title: "Index Funds", desc: "Market average performance.", href: "/index-funds" },
    { title: "Crypto", desc: "High volatility, high reward.", href: "/crypto" },
  ];

  return (
    <div className="space-y-8">
      <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
        <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center">
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">
            Master Your Risk. <br/> Maximize Your Future.
          </h1>
          <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            Visualizing financial trajectories and volatility for smarter asset allocation.
          </p>
          <div className="space-x-4">
             <Link href="/savings" className="bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 rounded-md inline-flex items-center justify-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background">
               Get Started
             </Link>
          </div>
        </div>
      </section>

      <section className="container grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
         {assets.map((asset) => (
           <Link href={asset.href} key={asset.title} className="hover:opacity-80 transition-opacity">
             <Card>
               <CardHeader>
                 <CardTitle>{asset.title}</CardTitle>
                 <CardDescription>{asset.desc}</CardDescription>
               </CardHeader>
               <CardContent>
                  <div className="flex items-center text-sm text-primary">
                    Explore <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
               </CardContent>
             </Card>
           </Link>
         ))}
      </section>
    </div>
  );
}
