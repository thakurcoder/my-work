export default function Footer() {
    return (
        <footer className="border-t bg-muted/30">
            <div className="mx-auto max-w-5xl px-6 py-12">
                <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
                    <div className="flex flex-col items-center gap-2 md:items-start">
                        <p className="text-sm text-muted-foreground">
                            © {new Date().getFullYear()} My Work. All rights reserved.
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Built with ❤️ by a passionate developer
                        </p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex gap-4">
                            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                Terms
                            </a>
                            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                Privacy
                            </a>
                            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                Contact
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}