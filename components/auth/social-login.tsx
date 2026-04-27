"use client"
import { IconBrandGoogleFilled } from "@tabler/icons-react";
import { Button } from "../ui/button";
import { login } from "@/app/actions/auth/login";

export default function SocialLogin() {
    return (
        <form action={login}>
            <Button size="lg" className="cursor-pointer w-full" >Continue with <IconBrandGoogleFilled /></Button>
        </form>
    )
}