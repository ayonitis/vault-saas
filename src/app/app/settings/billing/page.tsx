import type { Metadata } from "next";
import { BillingView } from "@/components/settings/billing-view";
import "../../projects/projects.css";
import "./billing.css";

export const metadata: Metadata = { title: "Billing | Vault" };

export default function BillingPage() {
  return <BillingView />;
}
