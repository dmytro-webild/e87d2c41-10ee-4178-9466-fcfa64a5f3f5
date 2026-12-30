import { useRef, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import EraTitle from "@/components/kit/EraTitle";
import { MotionMedia } from "@/components/kit/Media";
import ShopAction from "@/components/kit/ShopAction";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";

type ShopItem = {
  id?: string;
  name: string;
  price: string;
  compareAtPrice?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  soldOut?: boolean;
  href?: string;
  onClick?: () => void;
};

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ProductShopNicheProps = {
  title: string;
  script?: string;
  items: ShopItem[];
  buyText?: string;
  soldOutText?: string;
  statusText?: string;
  ariaLabel?: string;
  className?: string;
};

const RAYS = [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5];

const widths = (count: number) => {
  if (count === 1) return "w-full max-w-[22rem]";
  const half = "w-[calc((100%-var(--niche-gap))/2)]";
  if (count === 2) return cn(half, "max-w-[24rem]");
  if (count === 4) return cn(half, "max-w-[24rem] xl:w-[calc((100%-3*var(--niche-gap))/4)]");
  const third = "lg:w-[calc((100%-2*var(--niche-gap))/3)]";
  return cn(half, third, count > 6 && count % 4 !== 1 && "xl:w-[calc((100%-3*var(--niche-gap))/4)]");
};

type NicheCardProps = { item: ShopItem; index: number; width: string; buyText: string; soldOutText: string };

const NicheCard = ({ item, index, width, buyText, soldOutText }: NicheCardProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const ready = useImageReady(ref, inView);
  const delay = (index % 4) * 0.1;
  const label = item.soldOut ? soldOutText : buyText;
  const buyable = Boolean(buyText && (item.href || item.onClick || item.soldOut));
  const longest = Math.max(8, ...item.name.split(/\s+/).map((word) => word.length));

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : "hidden"}
      animate={reduce || (inView && ready) ? "show" : "hidden"}
      className={cn("flex min-w-0", width)}
    >
      <motion.div
        variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: kit.slow, ease: kit.easeInOut, delay } } }}
        className="flex w-full min-w-0 rounded-t-[9999px] border border-foreground/35 p-[clamp(0.375rem,0.8vw,0.625rem)]"
      >
        <article className="flex w-full min-w-0 flex-col overflow-hidden rounded-t-[9999px] bg-card text-center text-card-foreground">
          <ShopAction item={item} label={item.name} className="relative block aspect-[5/6] w-full shrink-0 overflow-hidden bg-secondary text-secondary-foreground">
            {item.imageSrc ? (
              <MotionMedia
                src={item.imageSrc}
                alt={item.imageAlt ?? item.name}
                loading="lazy"
                decoding="async"
                variants={{ hidden: { scale: 1.15 }, show: { scale: 1, transition: { duration: kit.slow * 1.4, ease: kit.ease, delay } } }}
                className={cn("absolute inset-0 size-full object-cover", item.soldOut && "opacity-70")}
              />
            ) : (
              <svg viewBox="0 0 40 40" aria-hidden="true" className="absolute inset-0 m-auto size-[22%] opacity-50">
                {RAYS.map((deg) => (
                  <line key={deg} x1="20" y1="4" x2="20" y2="36" stroke="currentColor" strokeWidth="1" transform={`rotate(${deg} 20 20)`} />
                ))}
              </svg>
            )}
          </ShopAction>
          <motion.div
            aria-hidden="true"
            variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: kit.base, ease: kit.easeInOut, delay: delay + 0.6 } } }}
            className="mx-auto h-[clamp(1.25rem,2.4vw,2.25rem)] w-px origin-top bg-current opacity-50"
          />
          <div className="flex flex-1 flex-col items-center px-[clamp(0.5rem,1.8vw,1.5rem)] pb-[clamp(1rem,2.2vw,1.75rem)] pt-[clamp(0.75rem,1.2vw,1rem)]">
            <div className="flex w-full flex-1 flex-col items-center [container-type:inline-size]">
              <h3 style={{ fontSize: `min(var(--text-h3),${(148 / longest).toFixed(2)}cqi)` }} className="max-w-full text-balance leading-[0.98] [overflow-wrap:anywhere]">
                {item.name}
              </h3>
              {item.description && <p className="mt-3 max-w-[24em] text-balance text-[length:var(--text-small)] leading-[1.45] text-card-foreground/80">{item.description}</p>}
              <div className="mt-auto flex w-full flex-col items-center gap-[clamp(0.875rem,1.4vw,1.25rem)] pt-[clamp(0.875rem,1.4vw,1.25rem)]">
                <p
                  style={{ fontSize: `min(calc(var(--text-h3)*1.15),${(170 / Math.max(6, item.price.length)).toFixed(2)}cqi)` }}
                  className="flex max-w-full flex-wrap items-baseline justify-center gap-x-[0.5em] gap-y-1 whitespace-nowrap leading-none tabular-nums [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
                >
                  {item.price}
                  {item.compareAtPrice && <s className="text-[length:0.72em] text-card-foreground/75 decoration-1">{item.compareAtPrice}</s>}
                </p>
                {buyable && (
                  <ShopAction
                    item={item}
                    buy
                    label={`${label}: ${item.name}`}
                    className={cn(
                      "btn-primary max-w-full whitespace-normal px-[clamp(0.625rem,8cqi,1.75rem)]",
                      item.soldOut && "cursor-default border-card-foreground/40 bg-transparent text-card-foreground/80 before:hidden hover:border-card-foreground/40 hover:text-card-foreground/80",
                    )}
                  >
                    <p className="btn-label">{label}</p>
                  </ShopAction>
                )}
              </div>
            </div>
          </div>
        </article>
      </motion.div>
    </motion.li>
  );
};

const ProductShopNiche = ({ title, script, items = [], buyText = "Buy now", soldOutText = "Sold out", statusText, ariaLabel, className }: ProductShopNicheProps) => {
  const longest = Math.max(4, ...title.split(/\s+/).map((word) => word.length));
  const width = widths(items.length);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div style={{ "--fit": `${160 / longest}cqi` } as CSSProperties} className="w-full [container-type:inline-size]">
          <EraTitle text={title} script={script} rule className="text-[length:min(var(--text-h1),var(--fit))]" />
        </div>
        {items.length > 0 ? (
          <ul className="mt-[clamp(2.5rem,5vw,4rem)] flex flex-wrap justify-center gap-x-[var(--niche-gap)] gap-y-[clamp(1.5rem,3.4vw,3rem)] [--niche-gap:clamp(0.75rem,2vw,1.75rem)]">
            {items.map((item, index) => (
              <NicheCard key={item.id ?? index} item={item} index={index} width={width} buyText={buyText} soldOutText={soldOutText} />
            ))}
          </ul>
        ) : (
          statusText && <p role="status" className="mt-[clamp(2.5rem,5vw,4rem)] text-balance text-center text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">{statusText}</p>
        )}
      </div>
    </section>
  );
};

export default ProductShopNiche;
