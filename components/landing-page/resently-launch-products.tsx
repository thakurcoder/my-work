import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../ui/card";

const recentProducts = [
    {
        name: "SnapNotes",
        tagline: "Quick markdown notes for teams",
        description:
            "Capture ideas, organize docs, and share updates with your team in seconds.",
        tag: "Productivity",
        launched: "Today",
    },
    {
        name: "DevPulse",
        tagline: "Lightweight uptime monitoring",
        description:
            "Track API health and get instant alerts before your users notice downtime.",
        tag: "DevTools",
        launched: "2 days ago",
    },
    {
        name: "FrameKit",
        tagline: "Minimal UI components starter",
        description:
            "A clean collection of accessible components built for fast Next.js apps.",
        tag: "Design",
        launched: "3 days ago",
    },
];

export default function ResentlyLaunchProducts() {
    return (
        <section className="border-t border-border/60 bg-muted/30">
            <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
                <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <Badge
                            variant="secondary"
                            className="mb-3 rounded-full border border-border px-3 py-0.5 text-xs font-medium text-muted-foreground"
                        >
                            New arrivals
                        </Badge>
                        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            Recently Launched Products
                        </h2>
                        <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">
                            Discover recently launched products from the community
                        </p>
                    </div>
                    <Button variant="outline">View All</Button>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {recentProducts.map((product) => (
                        <Card
                            key={product.name}
                            className="transition-shadow hover:shadow-md"
                        >
                            <CardHeader>
                                <CardTitle className="text-lg">{product.name}</CardTitle>
                                <CardDescription>{product.tagline}</CardDescription>
                                <CardAction>
                                    <Badge variant="outline">{product.tag}</Badge>
                                </CardAction>
                            </CardHeader>
                            <CardContent className="text-muted-foreground">
                                <p>{product.description}</p>
                            </CardContent>
                            <CardFooter className="justify-between gap-2">
                                <span className="text-xs text-muted-foreground">
                                    Launched {product.launched}
                                </span>
                                <Button variant="ghost" size="sm">
                                    View product
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}