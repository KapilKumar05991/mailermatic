import SocialLogin from "@/components/auth/social-login"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export default function Page() {
    return (
        <div className="h-screen flex items-center justify-center">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle className="text-xl">Sign In</CardTitle>
                    <CardDescription>
                        Your AI personal assistant for email.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <SocialLogin />
                </CardContent>
                <CardFooter className="text-center ">
                    By clicking continue, you agree to our Terms of Service and Privacy Policy.
                </CardFooter>
            </Card>
        </div>
    )
}
