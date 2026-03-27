import Link from "next/link";
import { Button } from "../ui/button";
import { IconBrandGoogleFilled } from '@tabler/icons-react'
import { login, logout } from "@/app/actions/auth/login";
import { auth } from "@/lib/auth";

export default async function Navabar() {
    const session = await auth()
    return (
        <header className="border">
            <nav className="p-4 flex justify-between items-center">
                <Link className="text-2xl font-semibold" href='/'>mailermatic</Link>
                <div>
                    {session ?
                        <Button className="cursor-pointer" onClick={login}>Signin with <IconBrandGoogleFilled /></Button>:
                        <Button className="cursor-pointer" onClick={logout}>Logout</Button>}
                </div>
            </nav>
        </header>
    )
}