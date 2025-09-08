"use client";

import { useState } from "react";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Sparkles } from "lucide-react";

const initialForecastData = [
  { month: 'Jul', income: 0, expenses: 0 },
  { month: 'Aug', income: 0, expenses: 0 },
  { month: 'Sep', income: 0, expenses: 0 },
  { month: 'Oct', income: 0, expenses: 0 },
  { month: 'Nov', income: 0, expenses: 0 },
  { month: 'Dec', income: 0, expenses: 0 },
];

const generatedForecastData = [
  { month: 'Jul', income: 3550, expenses: 1850 },
  { month: 'Aug', income: 3600, expenses: 1900 },
  { month: 'Sep', income: 3620, expenses: 1950 },
  { month: 'Oct', income: 3650, expenses: 2000 },
  { month: 'Nov', income: 3700, expenses: 2050 },
  { month: 'Dec', income: 3750, expenses: 2100 },
];

export function ForecastChart() {
  const [forecastData, setForecastData] = useState(initialForecastData);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setForecastData(generatedForecastData);
      setIsGenerating(false);
      setIsGenerated(true);
    }, 1500);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle>AI Financial Forecast</CardTitle>
                <CardDescription>Predict future income and expenses.</CardDescription>
            </div>
            <Sparkles className="h-6 w-6 text-accent"/>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={forecastData}>
            <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                </linearGradient>
            </defs>
            <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                borderColor: 'hsl(var(--border))',
                borderRadius: 'var(--radius)',
              }}
              cursor={{ fill: 'hsla(var(--muted))' }}
            />
            <Area type="monotone" dataKey="income" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorIncome)" />
            <Area type="monotone" dataKey="expenses" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorExpenses)" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
      <CardFooter>
        {!isGenerated && (
          <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
            {isGenerating ? "Generating..." : "Generate Forecast"}
          </Button>
        )}
         {isGenerated && (
          <p className="text-sm text-muted-foreground w-full text-center">Forecast based on historical data and market trends.</p>
        )}
      </CardFooter>
    </Card>
  );
}
