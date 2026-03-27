export default function Footer() {
    const date = new Date()
    return (
        <footer className="p-4 border">
            <p className="text-center">mailermatic all &copy; reserved. {date.getFullYear()}</p>
        </footer>
    )
}