import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";

import heroVideo from "@/assets/hero-valet.mp4";
import heroPoster from "@/assets/hero-valet-poster.jpg";
import nightImage from "@/assets/service-night.jpg";
import restaurantImage from "@/assets/service-restaurant.jpg";
import weddingImage from "@/assets/service-wedding.jpg";
import { CloudMark, InstagramIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { EMAIL, INSTAGRAM, REGION, WHATSAPP_NUMBERS } from "@/lib/contact";

const TITLE = "Bulut Vale | Gaziantep Vale Hizmeti";
const DESCRIPTION =
  "Gaziantep Şahinbey'de düğün salonu ve restoran valesi, gece şoförlüğü. Aracınız emin ellerde.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICES = [
  {
    image: weddingImage,
    alt: "Vale görevlisi düğün salonu girişinde misafirin aracını karşılıyor",
    title: "Düğün Salonu Valesi",
    text: "En özel gününüzde misafirleriniz kapıda güler yüzle karşılanır. Araçlarını teslim alır, güvenle park eder, çıkışta bekletmeden kapıya getiririz.",
  },
  {
    image: restaurantImage,
    alt: "Vale görevlisi restoran önünde araç anahtarını teslim alıyor",
    title: "Restoran Valesi",
    text: "Misafirleriniz park yeri aramaz, doğrudan sofraya geçer. Aracı kapıda teslim alır, yemeğin sonunda hazır şekilde teslim ederiz.",
  },
  {
    image: nightImage,
    alt: "Şoför gece vakti müşterinin aracını kullanıyor",
    title: "Gece Şoförlüğü",
    text: "Alkollü olduğunuz gece direksiyona geçmeyin. Şoförümüz yanınıza gelir, sizi kendi aracınızla güvenle evinize bırakır.",
  },
] as const;

const iconButton =
  "inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 hover:scale-110 hover:shadow-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Index() {
  const mainWhatsApp = WHATSAPP_NUMBERS[0];

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-black">
            <CloudMark className="size-8 text-brand" />
            <span>
              BULUT <span className="text-brand">VALE</span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold sm:flex">
            <a href="#hizmetler" className="transition-colors hover:text-brand">
              Hizmetler
            </a>
            <a href="#iletisim" className="transition-colors hover:text-brand">
              İletişim
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative isolate flex min-h-svh items-end">
          <video
            className="absolute inset-0 -z-20 size-full object-cover"
            src={heroVideo}
            poster={heroPoster}
            autoPlay
            muted
            loop
            playsInline
            aria-label="Vale görevlisi aracı teslim alıyor ve teslim ediyor"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/55 to-background/40" />

          <div className="mx-auto w-full max-w-6xl px-5 pt-32 pb-16 sm:pb-24">
            <h1 className="animate-rise font-display text-[clamp(2.6rem,10vw,6.5rem)] leading-[0.95] font-black uppercase [animation-delay:120ms]">
              Aracınız
              <br />
              <span className="text-brand">emin ellerde</span>
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-base text-foreground/85 [animation-delay:240ms] sm:text-lg">
              Düğün salonlarında, restoranlarda ve gecenin sonunda — anahtarı bize bırakın, gerisini
              biz hallederiz.
            </p>
            <a
              href="#hizmetler"
              className="animate-rise mt-8 inline-block text-sm font-bold tracking-widest text-foreground uppercase underline decoration-brand decoration-2 underline-offset-8 transition-colors [animation-delay:360ms] hover:text-brand"
            >
              Hizmetlerimiz
            </a>
          </div>
        </section>

        <section id="hizmetler" className="mx-auto max-w-5xl scroll-mt-10 px-5 py-14 sm:py-20">
          <p className="text-[0.7rem] font-bold tracking-[0.3em] text-brand uppercase">
            Hizmetlerimiz
          </p>
          <h2 className="mt-2 max-w-xl font-display text-xl leading-tight font-black uppercase sm:text-3xl">
            Siz keyfinize bakın, <span className="text-brand">araç bizde.</span>
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
            {SERVICES.map(({ image, alt, title, text }) => (
              <article
                key={title}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-glow"
              >
                <div className="aspect-3/2 overflow-hidden">
                  <img
                    src={image}
                    alt={alt}
                    loading="lazy"
                    width={1200}
                    height={800}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="iletisim" className="mx-auto max-w-5xl scroll-mt-10 px-5 pb-6 sm:pb-12">
          <div className="relative isolate overflow-hidden rounded-3xl border border-brand/30 bg-card px-5 py-9 sm:px-10 sm:py-12">
            <div className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-brand/25 blur-3xl" />
            <div className="absolute -bottom-32 -left-24 -z-10 size-72 rounded-full bg-brand/10 blur-3xl" />

            <p className="text-[0.7rem] font-bold tracking-[0.3em] text-brand uppercase">İletişim</p>
            <h2 className="mt-2 font-display text-xl leading-tight font-black uppercase sm:text-3xl">
              Bir mesaj <span className="text-brand">uzağınızdayız.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
              Düğün, davet, restoran ya da gece şoförü — {REGION} bölgesinde hizmetinizdeyiz.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {WHATSAPP_NUMBERS.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`WhatsApp ile yazın: ${n.display}`}
                    className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-background/60 p-3.5 transition-all duration-300 hover:border-brand hover:shadow-glow"
                  >
                    <span className="inline-flex size-11 items-center justify-center rounded-full border border-brand/60 text-brand transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <WhatsAppIcon className="size-5" />
                    </span>
                    <span className="truncate font-display text-sm font-bold sm:text-base">
                      {n.display}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={INSTAGRAM.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Instagram: ${INSTAGRAM.handle}`}
                  className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-background/60 p-3.5 transition-all duration-300 hover:border-brand hover:shadow-glow"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-full border border-brand/60 text-brand transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <InstagramIcon className="size-5" />
                  </span>
                  <span className="truncate font-display text-sm font-bold sm:text-base">
                    {INSTAGRAM.handle}
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-background/60 p-3.5 transition-all duration-300 hover:border-brand hover:shadow-glow">
                  <span className="inline-flex size-11 items-center justify-center rounded-full border border-brand/60 text-brand transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Mail className="size-5" />
                  </span>
                  <span className="truncate text-sm font-bold sm:text-base">{EMAIL}</span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="px-5 pt-14 pb-28 text-center">
        <div className="flex items-center justify-center gap-2 font-display text-lg font-black">
          <CloudMark className="size-7 text-brand" />
          BULUT <span className="text-brand">VALE</span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{REGION}</p>
        <div className="mx-auto mt-10 flex max-w-md items-center gap-4">
          <span className="h-px flex-1 bg-linear-to-r from-transparent to-brand/70" />
          <p className="text-[0.65rem] font-bold tracking-[0.4em] text-muted-foreground uppercase">
            Kurucu
          </p>
          <span className="h-px flex-1 bg-linear-to-l from-transparent to-brand/70" />
        </div>
        <p className="mt-4 font-founder text-2xl font-semibold tracking-[0.18em] text-foreground sm:text-4xl">
          İBRAHİM BULUT
        </p>
        <p className="mt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Bulut Vale. Tüm hakları saklıdır.
        </p>
      </footer>

      <div className="fixed right-4 bottom-4 z-30 flex flex-col gap-3">
        <a
          href={INSTAGRAM.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Instagram: ${INSTAGRAM.handle}`}
          className="inline-flex size-12 items-center justify-center rounded-full border border-brand bg-background text-brand transition-transform duration-300 hover:scale-110"
        >
          <InstagramIcon className="size-6" />
        </a>
        <a
          href={mainWhatsApp.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`WhatsApp ile yazın: ${mainWhatsApp.display}`}
          className={`${iconButton} animate-pulse-ring size-14`}
        >
          <WhatsAppIcon className="size-7" />
        </a>
      </div>
    </div>
  );
}
