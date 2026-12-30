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

export default function FeatureSection() {
    return (
        <section className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
            <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <Badge
                        variant="secondary"
                        className="mb-3 rounded-full border border-border px-3 py-0.5 text-xs font-medium text-muted-foreground"
                    >
                        Featured
                    </Badge>
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        Feature Section
                    </h2>
                    <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">
                        Top pick of the community this week
                    </p>
                </div>
                <Button variant="outline">View All</Button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <Card className="transition-shadow hover:shadow-md">
                    <CardHeader>
                        <CardTitle className="text-lg">Project 1 Party Kit</CardTitle>
                        <CardDescription>
                            A next-gen e-commerce platform
                        </CardDescription>
                        <CardAction>
                            <Badge variant="secondary">Featured</Badge>
                        </CardAction>
                    </CardHeader>
                    <CardContent className="space-y-2 text-muted-foreground">
                        <p>This is just dummy text to test card content.</p>
                        <p>More text will be added later.</p>
                    </CardContent>
                    <CardFooter className="justify-between gap-2">
                        <span className="text-xs text-muted-foreground">By community</span>
                        <Button variant="ghost" size="sm">
                            View project
                        </Button>
                    </CardFooter>
                </Card>
                <Card className="transition-shadow hover:shadow-md">
                    <CardHeader>
                        <CardTitle className="text-lg">Project 1 Party Kit</CardTitle>
                        <CardDescription>
                            A next-gen e-commerce platform
                        </CardDescription>
                        <CardAction>
                            <Badge variant="secondary">Featured</Badge>
                        </CardAction>
                    </CardHeader>
                    <CardContent className="space-y-2 text-muted-foreground">
                        <p>This is just dummy text to test card content.</p>
                        <p>More text will be added later.</p>
                    </CardContent>
                    <CardFooter className="justify-between gap-2">
                        <span className="text-xs text-muted-foreground">By community</span>
                        <Button variant="ghost" size="sm">
                            View project
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </section>
    );
}
