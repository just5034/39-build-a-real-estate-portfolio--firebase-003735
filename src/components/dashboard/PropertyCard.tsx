import Link from "next/link";
import Image from "next/image";
import type { Property } from "@/lib/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function PropertyCard({ property }: { property: Property }) {
  const statusColor = {
    Occupied: "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800",
    Vacant: "bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800",
    "Under Renovation": "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800",
  };

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="relative h-48 w-full p-0">
        <Image
          src={property.imageUrl}
          alt={`Image of ${property.address}`}
          data-ai-hint="house exterior"
          fill
          className="object-cover"
        />
      </CardHeader>
      <CardContent className="flex-1 pt-6">
        <div className="flex items-start justify-between gap-4">
            <CardTitle className="mb-1 text-lg font-semibold">{property.address}</CardTitle>
            <Badge className={cn("shrink-0", statusColor[property.status])}>{property.status}</Badge>
        </div>
        <CardDescription className="flex items-center gap-2 text-muted-foreground">
          <Building2 className="h-4 w-4" />
          {property.type} &middot; {property.city}, {property.state}
        </CardDescription>
      </CardContent>
      <CardFooter>
        <Link href={`/dashboard/properties/${property.id}`} className="w-full" passHref>
          <Button variant="outline" className="w-full">
            View Details
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
