import Link from "next/link";
import SocialLogin from "../auth/social-login";
import { Button } from "../ui/button";

export default async function Navabar() {
    return (
        <header className="border">
            <nav className="p-4 flex justify-between items-center">
                <Link className="text-2xl font-semibold" href='/'>mailermatic</Link>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="lg" asChild>
                        <Link href="/login">Login</Link>
                    </Button>
                    <Button size="lg" asChild>
                        <Link href="/login">Get Started</Link>
                    </Button>
                </div>
            </nav>
        </header>
    )
}