import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPropertyById } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { FinancialsChart } from "@/components/properties/FinancialsChart";
import { ForecastChart } from "@/components/properties/ForecastChart";
import { TransactionsTable } from "@/components/properties/TransactionsTable";
import { DocumentsTable } from "@/components/properties/DocumentsTable";
import { AddTransactionDialog } from "@/components/properties/AddTransactionDialog";
import {
  ArrowLeft,
  DollarSign,
  TrendingUp,
  Landmark,
  Home,
  Percent,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function PropertyDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const property = getPropertyById(params.id);

  if (!property) {
    notFound();
  }

  const statusColor = {
    Occupied: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800",
    Vacant: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800",
    "Under Renovation": "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800",
  };
  
  const totalIncome = property.financials.income.reduce((sum, item) => sum + item.amount, 0);
  const totalExpenses = property.financials.expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link href="/dashboard" className="flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">{property.address}</h1>
                <p className="text-muted-foreground">
                    {property.city}, {property.state} {property.zip}
                </p>
            </div>
            <Badge className={cn("text-base w-fit md:w-auto", statusColor[property.status])}>{property.status}</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Card>
            <CardHeader className="relative h-80 w-full p-0">
              <Image
                src={property.imageUrl}
                alt={`Image of ${property.address}`}
                data-ai-hint="house property"
                fill
                className="rounded-t-lg object-cover"
              />
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                    <p className="text-muted-foreground">Property Type</p>
                    <p className="font-semibold">{property.type}</p>
                </div>
                 <div>
                    <p className="text-muted-foreground">Purchase Price</p>
                    <p className="font-semibold">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(property.purchasePrice)}</p>
                </div>
                 <div>
                    <p className="text-muted-foreground">Current Value</p>
                    <p className="font-semibold">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(property.currentValue)}</p>
                </div>
                 <div>
                    <p className="text-muted-foreground">Purchase Date</p>
                    <p className="font-semibold">{new Date(property.purchaseDate).toLocaleDateString()}</p>
                </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-6">
                <KpiCard title="Occupancy Rate" value={property.kpis.occupancyRate} icon={<Percent />} format="percentage" />
                <KpiCard title="Cash Flow (Mo.)" value={property.kpis.cashFlow} icon={<Wallet />} format="currency" />
                <KpiCard title="NOI (Ann.)" value={property.kpis.netOperatingIncome} icon={<Landmark />} format="currency" />
                <KpiCard title="Cap Rate" value={property.kpis.capRate} icon={<TrendingUp />} format="percentage" />
            </div>
            <KpiCard title="Total ROI" value={property.kpis.returnOnInvestment} icon={<DollarSign/>} format="percentage" className="bg-primary text-primary-foreground"/>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <FinancialsChart data={property.financialHistory} />
        <ForecastChart />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Financials & Documents</CardTitle>
          <CardDescription>
            Manage income, expenses, and important documents for this property.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="income">
            <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <TabsList>
                    <TabsTrigger value="income">Income</TabsTrigger>
                    <TabsTrigger value="expenses">Expenses</TabsTrigger>
                    <TabsTrigger value="documents">Documents</TabsTrigger>
                </TabsList>
                <div className="flex gap-2 ml-auto">
                    <AddTransactionDialog type="income" />
                    <AddTransactionDialog type="expense" />
                </div>
            </div>
            <TabsContent value="income" className="mt-4">
              <TransactionsTable transactions={property.financials.income} />
            </TabsContent>
            <TabsContent value="expenses" className="mt-4">
              <TransactionsTable transactions={property.financials.expenses} />
            </TabsContent>
            <TabsContent value="documents" className="mt-4">
              <DocumentsTable documents={property.documents} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
