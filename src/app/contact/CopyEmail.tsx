"use client";

import CopyButton from "@/components/ui/CopyButton";
import { SITE } from "@/data/site";

export default function CopyEmail() {
  return <CopyButton label="Copy the address" getText={() => SITE.email} className="button-dark" />;
}
