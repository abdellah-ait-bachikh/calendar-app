import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Button asChild>
        <Link href={'/dashboard'}>dashboard</Link>
      </Button>
    </div>
  );
};

export default page;
