import { NextResponse } from "next/server";
import { factoryPhotos, products, processSteps } from "@/data/products";
import { siteConfig } from "@/lib/config";

export async function GET() {
  return NextResponse.json({
    company: siteConfig.companyName,
    location: siteConfig.location,
    partners: siteConfig.partners,
    contactNumbers: siteConfig.contactNumbers,
    products,
    processSteps,
    factoryPhotos
  });
}
