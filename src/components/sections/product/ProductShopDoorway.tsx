import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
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

type ProductShopDoorwayProps = {
  title: string;
  description?: string;
  items: ShopItem[];
  buyText?: string;
  soldOutText?: string;
  statusText?: string;
  ariaLabel?: string;
  className?: string;
};

const TINTS = ["bg-tint-1", "bg-tint-2", "bg-tint-3"];
const FRAMES = ["bg-tint-3", "bg-tint-1", "bg-tint-2"];

const widths = (count: number) => {
  if (count === 1) return "w-full max-w-[26rem]";
  const half = "w-[calc((100%-var(--shop-gap))/2)]";
  if (count === 2) return cn(half, "max-w-[28rem]");
  if (count === 4) return cn(half, "xl:w-[calc((100%-3*var(--shop-gap))/4)]");
  const third = "lg:w-[calc((100%-2*var(--shop-gap))/3)]";
  return cn(half, third, count > 6 && count % 4 !== 1 && "xl:w-[calc((100%-3*var(--shop-gap))/4)]");
};

type DoorwayCardProps = { item: ShopItem; index: number; width: string; buyText: string; soldOutText: string };

const DoorwayCard = ({ item, index, width, buyText, soldOutText }: DoorwayCardProps) => {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const ready = useImageReady(ref, inView);
  const delay = (index % 3) * 0.08;
  const label = item.soldOut ? soldOutText : buyText;
  const buyable = Boolean(buyText && (item.href || item.onClick || item.soldOut));
  const longest = Math.max(8, ...item.name.split(/\s+/).map((word) => word.length));

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : "hidden"}
      animate={reduce || inView ? "shown" : "hidden"}
      variants={{ hidden: { opacity: 0, y: "3rem" }, shown: { opacity: 1, y: 0, transition: { duration: kit.base, ease: kit.ease, delay } } }}
      className={cn("flex min-w-0", width)}
    >
      <article className={cn("flex w-full min-w-0 flex-col overflow-hidden rounded-[var(--radius-card)] px-[clamp(0.75rem,2vw,1.75rem)] pt-[clamp(1rem,2vw,1.75rem)] text-deep", TINTS[index % TINTS.length])}>
        <div className="flex w-full flex-1 flex-col [container-type:inline-size]">
          <h3
            style={{ fontSize: `min(var(--text-h3),${(165 / longest).toFixed(2)}cqi)` }}
            className="text-balance leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          >
            {item.name}
          </h3>
          {item.description && <p className="mt-2 max-w-[32ch] text-[length:var(--text-small)] leading-[1.45] text-deep/80 [overflow-wrap:anywhere]">{item.description}</p>}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-[clamp(0.875rem,1.6vw,1.5rem)]">
            <p
              style={{ fontSize: `min(var(--text-h3),${(165 / Math.max(6, item.price.length)).toFixed(2)}cqi)` }}
              className="flex max-w-full flex-wrap items-baseline gap-x-[0.45em] gap-y-1 whitespace-nowrap leading-none tracking-[var(--heading-tracking)] tabular-nums [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
            >
              {item.price}
              {item.compareAtPrice && <s className="text-[length:0.7em] text-deep/75 decoration-1">{item.compareAtPrice}</s>}
            </p>
            {buyable && (
              <ShopAction
                item={item}
                buy
                label={`${label}: ${item.name}`}
                className={cn(
                  "btn-primary w-full max-w-full whitespace-normal bg-deep px-2 text-deep-foreground before:bg-background hover:text-foreground focus-visible:text-foreground sm:w-auto sm:px-[1.125rem]",
                  item.soldOut && "cursor-default bg-transparent text-deep/80 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--deep)_35%,transparent)] before:hidden hover:text-deep/80",
                )}
              >
                <p className="btn-label">{label}</p>
              </ShopAction>
            )}
          </div>
        </div>
        <motion.div
          initial={reduce ? false : "closed"}
          animate={reduce || (inView && ready) ? "open" : "closed"}
          className="mx-auto mt-[clamp(1rem,2vw,1.75rem)] w-full lg:w-[88%]"
        >
          <motion.div
            variants={{ closed: { clipPath: "inset(100% 0% 0% 0%)" }, open: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: kit.slow, ease: kit.easeInOut, delay: delay + 0.1 } } }}
          >
            <ShopAction item={item} label={item.name} className={cn("relative block aspect-[1/1.05] w-full overflow-hidden rounded-t-full", FRAMES[index % FRAMES.length])}>
              {item.imageSrc ? (
                <MotionMedia
                  src={item.imageSrc}
                  alt={item.imageAlt ?? item.name}
                  loading="lazy"
                  decoding="async"
                  variants={{ closed: { scale: 1.12 }, open: { scale: 1, transition: { duration: kit.slow, ease: kit.ease, delay: delay + 0.1 } } }}
                  className={cn("absolute inset-0 size-full object-cover", item.soldOut && "opacity-70")}
                />
              ) : (
                <div aria-hidden="true" className={cn("absolute inset-x-[22%] bottom-0 top-[36%] rounded-t-full", TINTS[index % TINTS.length])} />
              )}
            </ShopAction>
          </motion.div>
        </motion.div>
      </article>
    </motion.li>
  );
};

const ProductShopDoorway = ({
  title,
  description,
  items = [],
  buyText = "Buy now",
  soldOutText = "Sold out",
  statusText,
  ariaLabel,
  className,
}: ProductShopDoorwayProps) => {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const words = title.split(/\s+/).filter(Boolean);
  const width = widths(items.length);
  const rise = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: kit.distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mb-[clamp(1.5rem,3vw,3rem)] flex min-w-0 flex-col gap-[clamp(1rem,1.6vw,1.5rem)] lg:flex-row lg:items-end lg:justify-between">
          <h2
            aria-label={title}
            className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          >
            {words.map((word, index) => (
              <Fragment key={index}>
                <motion.div aria-hidden="true" {...rise(index * 0.04)} className="inline-block pb-[0.06em]">
                  {word}
                </motion.div>
                {index < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h2>
          {description && (
            <motion.p {...rise(0.15)} className="max-w-[32ch] text-balance text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground">
              {description}
            </motion.p>
          )}
        </div>
        {items.length > 0 ? (
          <ul className="flex flex-wrap justify-center gap-[var(--shop-gap)] [--shop-gap:clamp(0.75rem,1.6vw,1.5rem)]">
            {items.map((item, index) => (
              <DoorwayCard key={item.id ?? index} item={item} index={index} width={width} buyText={buyText} soldOutText={soldOutText} />
            ))}
          </ul>
        ) : (
          statusText && <p role="status" className="rounded-[var(--radius-card)] bg-tint-1 p-[clamp(1.5rem,2.6vw,2.25rem)] text-balance text-[length:var(--text-body-lg)] leading-[1.4] text-deep">{statusText}</p>
        )}
      </div>
    </section>
  );
};

export default ProductShopDoorway;
