import Link from "next/link";
import { Button } from "../ui/button";
import {
    Show,
    SignInButton,
    SignOutButton,
    UserButton,
} from "@clerk/nextjs";

const navLinks = [
    { label: "Explore", href: "#explore" },
    { label: "Featured", href: "#featured" },
    { label: "Recent", href: "#recent" },
];

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md">
            <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
                <div className="flex items-center gap-8">
                    <Link
                        href="/"
                        className="flex items-center gap-2 font-heading text-xl font-bold tracking-tight text-foreground"
                    >
                        <span
                            aria-hidden="true"
                            className="flex size-7 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground"
                        >
                            MW
                        </span>
                        My Work
                    </Link>

                    <ul className="hidden items-center gap-6 md:flex">
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                <Link
                                    href={link.href}
                                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex items-center gap-2">
                    <Show when="signed-out">
                        <SignInButton>
                            <Button size="sm">Sign in</Button>
                        </SignInButton>
                    </Show>
                    <Show when="signed-in">
                        <SignOutButton>
                            <Button variant="outline" size="sm">
                                Sign out
                            </Button>
                        </SignOutButton>
                        <UserButton />
                    </Show>
                </div>
            </nav>
        </header>
    );
}