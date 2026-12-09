import AuthNav from "@/app/auth/auth-nav";

const ArrowIcon = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
    strokeLinejoin="round">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* HERO SECTION */}
      <section
        className="relative min-h-[690px] overflow-hidden rounded-b-[4%] bg-slate-950 bg-cover bg-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(2,15,12,0.96) 0%, rgba(2,15,12,0.78) 35%, rgba(2,15,12,0.08) 75%), url('/evnuvora-hero.webp')",
        }}
      >

        {/* NAVIGATION */}
        <nav className="relative z-20 mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 lg:px-14">

          <a href="#" className="flex items-center gap-2 text-2xl font-extrabold">
            <span className="text-5xl leading-none text-green-400">ϟ</span>
            <span>
              <span className="text-green-400">EV</span>Nuvora
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium lg:flex">
            <a href="#" className="rounded-full bg-green-600/50 px-5 py-2 text-green-200">
              Home
            </a>
            <a href="#chargers" className="transition hover:text-green-400">
              Find Chargers
            </a>
            <a href="#providers" className="transition hover:text-green-400">
              For Providers
            </a>
            <a href="#about" className="transition hover:text-green-400">
              About
            </a>
            <a href="#contact" className="transition hover:text-green-400">
              Contact
            </a>
          </div>

          <AuthNav />

        </nav>

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 pb-12 pt-8 lg:px-14 lg:pt-5">

          <div className="max-w-[610px]">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-900/50 px-4 py-2 text-sm backdrop-blur-md">
              <span className="h-2.5 w-2.5 rounded-full bg-lime-400" />
              Powering a Greener Tomorrow
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[68px]">
              <span className="block whitespace-nowrap">
                Charge Smarter.
              </span>
              <span className="block whitespace-nowrap text-green-400">
              Drive Greener.
              </span>
            </h1>

            <p className="mt-6 max-w-[480px] text-base leading-7 text-slate-200 sm:text-lg">
              EVNuvora connects EV drivers with nearby charging
              stations, while empowering providers to share
              their chargers.
            </p>

            {/* CHARGER SEARCH */}
            <div
              id="chargers"
              className="mt-8 flex max-w-[590px] items-center rounded-full bg-white p-2 text-slate-800 shadow-2xl"
            >
              <span className="pl-3 text-xl">⌕</span>

              <input
                type="text"
                placeholder="Search for charging stations..."
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none placeholder:text-slate-500"
              />

              <div className="hidden items-center gap-2 border-l border-slate-300 px-4 text-sm text-slate-600 sm:flex">
                <span>☷</span>
                All Cities
              </div>

              <button
                aria-label="Search chargers"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-600 text-white transition hover:bg-green-700"
              >
                <ArrowIcon />
              </button>
            </div>

            {/* BENEFITS */}
            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4 text-sm">
              <div className="flex items-center gap-3">
                <span className="text-3xl text-lime-400">ϟ</span>
                <span>Real-Time<br />Availability</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-3xl text-green-400">♢</span>
                <span>Secure &<br />Trusted</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-3xl text-green-400">❧</span>
                <span>A Greener<br />Planet</span>
              </div>
            </div>

          </div>
        </div>

      </section>

      
{/* HOW IT WORKS SECTION */}
<section
  id="about"
  className="relative overflow-hidden bg-[#f7f9fc] px-6 pb-16 pt-16 lg:px-14"
>
  {/* Soft decorative background */}
  <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-green-100/60 blur-3xl" />
  <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl" />

  <div className="relative mx-auto max-w-[1440px]">

    {/* Section heading */}
    <div className="text-center">
      <div className="mb-3 inline-flex items-center gap-3 text-sm font-bold tracking-widest text-slate-700">
        <span className="h-1 w-8 rounded-full bg-green-600" />
        HOW IT WORKS
      </div>

      <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
        Simple. Fast.{" "}
        <span className="text-green-600">Convenient.</span>
      </h2>
    </div>

    {/* Three steps */}
    <div className="mt-12 grid items-center gap-5 md:grid-cols-[1fr_auto_1fr_auto_1fr]">

      {/* FIND */}
      <div className="flex items-center gap-5 rounded-[28px] border border-white bg-white/90 p-5 shadow-lg shadow-slate-200/50 transition hover:-translate-y-1 hover:shadow-xl">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
          <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C7.6 2 4 5.6 4 10c0 5.5 8 12 8 12s8-6.5 8-12c0-4.4-3.6-8-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
          </svg>
        </div>

        <div>
          <h3 className="text-xl font-extrabold text-slate-950">1. Find</h3>
          <p className="mt-2 text-sm leading-5 text-slate-500">
            Locate nearby<br />charging stations
          </p>
        </div>
      </div>

      {/* Connector */}
      <div className="hidden text-3xl text-green-700 md:block">→</div>

      {/* BOOK */}
      <div className="flex items-center gap-5 rounded-[28px] border border-white bg-white/90 p-5 shadow-lg shadow-slate-200/50 transition hover:-translate-y-1 hover:shadow-xl">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="16" rx="2"/>
            <path d="M16 3v4M8 3v4M3 10h18M8 14h3v3H8z"/>
          </svg>
        </div>

        <div>
          <h3 className="text-xl font-extrabold text-slate-950">2. Book</h3>
          <p className="mt-2 text-sm leading-5 text-slate-500">
            Reserve your<br />charging slot
          </p>
        </div>
      </div>

      {/* Connector */}
      <div className="hidden text-3xl text-slate-400 md:block">→</div>

      {/* CHARGE */}
      <div className="flex items-center gap-5 rounded-[28px] border border-white bg-white/90 p-5 shadow-lg shadow-slate-200/50 transition hover:-translate-y-1 hover:shadow-xl">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
          <svg width="38" height="38" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 2h2v6h6V2h2v6a3 3 0 0 1-3 3h-1v11h-2V11h-1a3 3 0 0 1-3-3V2zm12 5h2v6a2 2 0 0 1-2 2h-1v7h-2v-9h3V7z"/>
          </svg>
        </div>

        <div>
          <h3 className="text-xl font-extrabold text-slate-950">3. Charge</h3>
          <p className="mt-2 text-sm leading-5 text-slate-500">
            Power up your EV
          </p>
        </div>
      </div>

    </div>

    {/* Learn more link */}
    <div className="mt-8 flex justify-center">
      <a
        href="#chargers"
        className="inline-flex items-center gap-2 font-semibold text-green-800 transition hover:text-green-600"
      >
        Learn More <ArrowIcon />
      </a>
    </div>

  </div>
</section>

{/* FOR PROVIDERS SECTION */}
<section
  id="providers"
  className="bg-white px-6 py-20 lg:px-14"
>
  <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-2">

    {/* LEFT CONTENT */}
    <div>
      <div className="mb-4 inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800">
        FOR CHARGER OWNERS
      </div>

      <h2 className="text-3xl font-extrabold leading-tight text-slate-950 sm:text-5xl">
        Turn Your Charger Into an{" "}
        <span className="text-green-600">Opportunity.</span>
      </h2>

      <p className="mt-6 max-w-xl leading-7 text-slate-600">
        Share your EV charging station with nearby drivers.
        Make better use of your charging infrastructure
        while supporting the growing electric vehicle community.
      </p>

      <div className="mt-8 space-y-5">

        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-xl text-green-700">⚡</span>
          <div>
            <h3 className="font-bold text-slate-900">List Your Charger</h3>
            <p className="mt-1 text-sm text-slate-500">
              Add your charging station and its details.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-xl text-green-700">🕒</span>
          <div>
            <h3 className="font-bold text-slate-900">Manage Availability</h3>
            <p className="mt-1 text-sm text-slate-500">
              Set your charging availability and pricing.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-xl text-green-700">🌱</span>
          <div>
            <h3 className="font-bold text-slate-900">Support Green Mobility</h3>
            <p className="mt-1 text-sm text-slate-500">
              Help EV drivers access more charging options.
            </p>
          </div>
        </div>

      </div>

      <a
        href="/signup"
        className="mt-9 inline-flex items-center gap-3 rounded-full bg-green-600 px-7 py-4 font-bold text-white shadow-lg shadow-green-600/20 transition hover:bg-green-700"
      >
        Become a Provider <ArrowIcon />
      </a>
    </div>

    {/* RIGHT VISUAL */}
    <div className="relative">
      <div className="absolute -inset-5 rounded-[40px] bg-green-100/70 blur-2xl" />

      <div className="relative overflow-hidden rounded-[30px] bg-[#0b1b16] p-8 text-white shadow-2xl sm:p-12">
        <div className="text-sm font-bold tracking-widest text-green-400">
          EVNUVORA PROVIDER NETWORK
        </div>

        <div className="mt-10 flex items-center justify-center">
          <div className="flex h-36 w-36 items-center justify-center rounded-full border border-green-400/30 bg-green-500/10 text-7xl">
            ⚡
          </div>
        </div>

        <h3 className="mt-8 text-center text-2xl font-extrabold">
          Share. Connect. Charge.
        </h3>

        <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-6 text-slate-300">
          Connect your charging station with EV drivers
          looking for convenient charging options.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
            <div className="text-2xl font-bold text-green-400">01</div>
            <p className="mt-1 text-xs text-slate-300">Register</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
            <div className="text-2xl font-bold text-green-400">02</div>
            <p className="mt-1 text-xs text-slate-300">List Charger</p>
          </div>
        </div>
      </div>
    </div>

  </div>
</section>


{/* OUR IMPACT SECTION */}
<section className="bg-[#f7f9fc] px-6 pb-16 pt-8 lg:px-14">
  <div className="mx-auto max-w-[1440px]">

    <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#101d25] via-[#0b171e] to-[#061c17] p-7 text-white shadow-xl sm:p-10">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-green-500/10 blur-3xl" />

      <div className="relative z-10">
        <h2 className="text-2xl font-extrabold sm:text-3xl">
          Our Impact
        </h2>

        <p className="mt-2 text-sm text-slate-300 sm:text-base">
          Driving change, one charge at a time.
        </p>

        {/* Impact metrics */}
        <div className="mt-9 grid grid-cols-2 gap-7 md:grid-cols-4">

          <div className="text-center">
            <div className="text-4xl text-lime-400">🚘</div>
            <h3 className="mt-3 text-3xl font-extrabold">50K+</h3>
            <p className="mt-1 text-sm text-slate-300">
              Active EV Drivers
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl text-lime-400">⚡</div>
            <h3 className="mt-3 text-3xl font-extrabold">5K+</h3>
            <p className="mt-1 text-sm text-slate-300">
              Charging Stations
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl text-lime-400">🌿</div>
            <h3 className="mt-3 text-3xl font-extrabold">2M+ kg</h3>
            <p className="mt-1 text-sm text-slate-300">
              CO₂ Reduced
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl text-lime-400">🌐</div>
            <h3 className="mt-3 text-3xl font-extrabold">100+</h3>
            <p className="mt-1 text-sm text-slate-300">
              Cities Covered
            </p>
          </div>

        </div>
      </div>
    </div>
  </div>
</section>

{/* CUSTOMER TESTIMONIAL SECTION */}
<section className="bg-[#f7f9fc] px-6 py-16 lg:px-14">
  <div className="mx-auto max-w-[1000px] text-center">

    <div className="mb-3 text-sm font-bold tracking-widest text-green-700">
      CUSTOMER STORIES
    </div>

    <h2 className="text-3xl font-extrabold text-slate-950 sm:text-4xl">
      Better Charging,{" "}
      <span className="text-green-600">Better Experiences.</span>
    </h2>

    <div className="mt-10 rounded-[30px] border border-slate-200 bg-white p-8 shadow-lg sm:p-12">

      <div className="text-5xl text-green-500">“</div>

      <p className="mx-auto mt-4 max-w-[700px] text-lg leading-8 text-slate-600">
        EVNuvora aims to make finding and booking EV charging
        simple, convenient, and accessible. Join us as we build
        a smarter charging experience.
      </p>

      <div className="mt-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">
          ⚡
        </div>

        <h3 className="mt-3 font-bold text-slate-900">
          EVNuvora Community
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Brand message · Not a customer review
        </p>
      </div>

    </div>
  </div>
</section>

{/* JOIN THE GREEN MOVEMENT SECTION */}
<section
  id="contact"
  className="bg-[#f7f9fc] px-6 py-12 lg:px-14"
>
  <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[30px] bg-gradient-to-r from-green-800 via-green-700 to-emerald-600 px-7 py-14 text-center text-white shadow-xl sm:px-12">

    <div className="text-sm font-bold tracking-[0.2em] text-green-200">
      THE FUTURE IS ELECTRIC
    </div>

    <h2 className="mt-4 text-3xl font-extrabold sm:text-5xl">
      Join the Green Movement.
    </h2>

    <p className="mx-auto mt-5 max-w-2xl leading-7 text-green-50">
      Discover convenient EV charging, connect with charger
      providers, and help build a cleaner, smarter future.
    </p>

    <div className="mt-8 flex flex-wrap justify-center gap-4">
      <a
        href="/signup"
        className="rounded-full bg-lime-400 px-7 py-3 font-bold text-slate-950 transition hover:bg-lime-300"
      >
        Get Started →
      </a>

      <a
        href="#chargers"
        className="rounded-full border border-white/50 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
      >
        Explore Chargers
      </a>
    </div>
  </div>
</section>

{/* FOOTER */}
<footer className="bg-[#071812] px-6 py-12 text-white lg:px-14">
  <div className="mx-auto grid max-w-[1440px] gap-10 sm:grid-cols-2 lg:grid-cols-4">

    <div>
      <a href="#" className="text-2xl font-extrabold">
        <span className="text-green-400">ϟ EV</span>Nuvora
      </a>

      <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
        Connecting EV drivers with charging opportunities
        for a smarter and greener tomorrow.
      </p>
    </div>

    <div>
      <h3 className="font-bold text-green-400">Quick Links</h3>
      <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300">
        <a href="#" className="hover:text-green-400">Home</a>
        <a href="#chargers" className="hover:text-green-400">Find Chargers</a>
        <a href="#about" className="hover:text-green-400">How It Works</a>
        <a href="#contact" className="hover:text-green-400">Contact</a>
      </div>
    </div>

    <div>
      <h3 className="font-bold text-green-400">For Providers</h3>
      <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300">
        <a href="/signup" className="hover:text-green-400">
          Become a Provider
        </a>
        <a href="/signin" className="hover:text-green-400">
          Provider Login
        </a>
      </div>
    </div>

    <div>
      <h3 className="font-bold text-green-400">Get Started</h3>
      <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300">
        <a href="/signup" className="hover:text-green-400">
          Create Account
        </a>
        <a href="/signin" className="hover:text-green-400">
          Sign In
        </a>
      </div>
    </div>

  </div>

  <div className="mx-auto mt-10 max-w-[1440px] border-t border-white/10 pt-6 text-center text-sm text-slate-500">
    © 2026 EVNuvora. All rights reserved.
  </div>
</footer>

    </main>
  );
}
