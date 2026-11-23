import { Button } from "@/components/ui/button";

function Home() {
    return (
        <main className="flex min-h-screen bg-[#050914] flex-col items-center justify-center gap-4 px-4 text-center">
            <h1 className="text-4xl text-white font-bold tracking-tight md:text-6xl">
                Welcome to Space Explorer
            </h1>

            <p className="max-w-xl text-base text-muted-foreground md:text-lg">
                Explore the universe, discover planets, and experience our solar
                system in an interactive 3D environment.
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-3">
                <Button size="lg" asChild>
                    <a href="/solar-system">
                        Explore Solar System
                    </a>
                </Button>

                <Button size="lg" variant="outline" asChild>
                    <a href="/shapes">
                        Discover Shapes
                    </a>
                </Button>
            </div>
        </main>
    );
}

export default Home;