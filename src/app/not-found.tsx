import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-end pb-24 pt-40">
      <h1 className="max-w-[14ch] font-serif display-lg">
        This page isn&rsquo;t <em>on the drawings</em>.
      </h1>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/work" tone="outline">
          Our work
        </Button>
      </div>
    </section>
  );
}
