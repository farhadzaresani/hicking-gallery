import { ButtonLink } from "@/components";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground font-sans">
      <main className="flex min-h-screen w-full max-w-xl flex-col items-center justify-center py-32 px-4">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Welcome to the Hiking Gallery
        </h1>
        <p className="mb-8 text-lg text-center opacity-80">
          An exploration of breathtaking hikes and natural moments.
        </p>
        <ButtonLink href="/gallery" className="text-lg px-6 py-3">
          Enter the Gallery
        </ButtonLink>
      </main>
    </div>
  );
}
