import { Button } from "@/components/ui/button";


export default async function Home() {
  return (
    <div className="h-screen p-4">
      <div className="text-center py-40">
        <h1 className="text-5xl md:text-9xl font-semibold">mailermatic</h1>
        <p className="text-xl">Send emails with AI</p>
        <Button className="mt-4">Get Started</Button>
      </div>
    </div>
  );
}
