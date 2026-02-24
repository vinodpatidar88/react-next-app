import Link from "next/link"
export default function NavBar() {
    return (
        <nav className="w-full h-16 border-b flex items-center justify-center">
            <Link href="/" className="px-4">Home</Link>
            <Link href="/contacts" className="p-4">Contact</Link>
            <Link href="/users" className="p-4">Users</Link>
        </nav>
    )
}