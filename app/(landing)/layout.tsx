import Footer from "@/components/layout/footer";
import Nav from "@/components/layout/nav";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <header>
                <Nav />
            </header>
            <main>
                {children}
            </main>
            <footer>
                <Footer />
            </footer>
        </>
    )
}