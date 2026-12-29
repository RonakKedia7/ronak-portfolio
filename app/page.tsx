import { Hero } from "@/sections/Hero";

export default function Home() {
  return (
    <main>
      <Hero />
      <section
        id="about"
        className="flex min-h-svh flex-col justify-center gap-8 bg-dusk px-5 py-24 md:px-14"
      >
        <h2 className="text-[clamp(2.75rem,7vw,6rem)] leading-none font-extrabold tracking-tight [font-stretch:122%]">
          About
        </h2>
        <p className="max-w-[34ch] text-[clamp(1.3rem,2.2vw,1.75rem)] leading-snug">
          I went to school in Kathmandu and now study computer science at NIT
          Rourkela. I like owning a product from end to end.
        </p>
      </section>
    </main>
  );
}
