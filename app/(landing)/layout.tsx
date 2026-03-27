import Footer from "@/components/layout/footer";
import Navabar from "@/components/layout/navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
         <Navabar/>
         <main>{children}</main>
         <Footer/>
        </>
    )
}