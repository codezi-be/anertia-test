import { Link } from "@inertiajs/react";
export default function MainNav() {
    return (
        <nav>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/news">News</Link>
            <Link href="/contact">Contact</Link>
        </nav>
    );
}