import { Button } from "@/components/ui/button";
import Link from "next/link";


export default async function Home() {
  return (
    <div className="h-screen p-4">
      <div className="text-center py-40">
        <h1 className="text-5xl md:text-9xl font-semibold">mailermatic</h1>
        <p className="text-xl">Send emails with AI powered assistant</p>
        <Button asChild size="lg" className="mt-4">
          <Link href="/login">Get Started</Link>
        </Button>
      </div>
    </div>
  );
}
