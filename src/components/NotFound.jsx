import DataGlobe from './DataGlobe';

// Shown for any address that isn't a real page on the site.
export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 text-center">
      <DataGlobe broken className="absolute inset-0 h-full w-full cursor-crosshair" />
      <div className="relative z-10">
        <p className="text-[15px] text-lichen">Error 404</p>
        <h1 className="display mt-2 text-[38vw] leading-none text-bone sm:text-[16rem]">
          <span className="text-turmeric">4</span>0<span className="text-turmeric">4</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-xl leading-snug text-bone">
          This page doesn&apos;t exist. It looks like the globe fell apart looking for it.
        </p>
        <a
          href="/"
          className="mt-10 inline-block rounded-full bg-turmeric px-7 py-3.5 font-semibold text-night transition-colors hover:bg-laterite"
        >
          Back to the portfolio
        </a>
      </div>
    </main>
  );
}
