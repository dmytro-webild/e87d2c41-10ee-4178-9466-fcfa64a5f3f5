import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const tints = ["bg-tint-1", "bg-tint-2", "bg-tint-3"];
const drift = [28, 64, 44];

type Plan = {
  title: string;
  price: string;
  period?: string;
  description?: string;
  features?: string[];
  cta?: { text: string; href: string };
  recommended?: boolean;
  badge?: string;
};

type PricingPastelPlansProps = {
  title?: string;
  description?: string;
  items?: Plan[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Plan[] = [
  { title: "Starter", price: "€4,800", period: "per project", description: "A focused identity for a new business.", features: ["Logo and wordmark", "Colour and type", "Brand guide"], cta: { text: "Start a project", href: "#contact" } },
  { title: "Studio", price: "€12,000", period: "per project", description: "Brand and website, launched together.", features: ["Full identity system", "Five page website", "Launch assets"], cta: { text: "Book a call", href: "#contact" }, recommended: true, badge: "Most popular" },
  { title: "Partner", price: "€3,200", period: "per month", description: "Ongoing design help, month by month.", features: ["Priority requests", "Weekly check in", "Cancel anytime"], cta: { text: "Talk to us", href: "#contact" } },
];

const columns = (count: number) => {
  if (count <= 1) return "lg:grid-cols-1 lg:max-w-[32rem] lg:mx-auto";
  if (count === 2) return "lg:grid-cols-2 lg:max-w-[60rem] lg:mx-auto";
  if (count === 4) return "lg:grid-cols-2 xl:grid-cols-4";
  return "lg:grid-cols-3";
};

type CardProps = { plan: Plan; index: number; tint: number; parallax: boolean };

const PlanCard = ({ plan, index, tint, parallax }: CardProps) => {
  const kit = useKitMotion();
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const range = drift[index % drift.length];
  const y = useTransform(scrollYProgress, (v) => (parallax ? (0.5 - clamp01(v)) * range : 0));
  const features = plan.features?.filter(Boolean) ?? [];
  const deep = !!plan.recommended;

  return (
    <motion.li ref={ref} style={{ y }} className="flex min-w-0">
      <DepthTiltCard maxTilt={6} className="flex w-full min-w-0">
      <motion.div
        data-tone={deep ? "deep" : undefined}
        initial={reduce ? false : { opacity: 0, y: "3rem" }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: kit.slow, ease: kit.ease, delay: Math.min(index, 5) * 0.1 }}
        className={cn(
          "relative flex h-full w-full flex-col gap-[clamp(1.5rem,2.4vw,2rem)] rounded-[var(--radius-card)] p-[clamp(1.5rem,2.6vw,2.25rem)] [container-type:inline-size]",
          deep ? "bg-deep text-deep-foreground" : cn("text-deep", tints[tint % tints.length]),
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-[length:var(--text-h3)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
            {plan.title}
          </h3>
          {deep && (
            <p className="whitespace-nowrap rounded-full bg-accent px-3 py-[0.45rem] text-[length:var(--text-small)] font-medium leading-none text-accent-foreground">
              {plan.badge ?? "Recommended"}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <p className="whitespace-nowrap text-[length:min(var(--text-h1),16cqi)] leading-none tracking-[var(--heading-tracking)] tabular-nums [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
            {plan.price}
          </p>
          {plan.period && <p className="text-[length:var(--text-small)] font-medium opacity-70">{plan.period}</p>}
        </div>
        {plan.description && <p className="max-w-[32ch] text-[length:var(--text-body)] leading-[1.45] opacity-80 [overflow-wrap:anywhere]">{plan.description}</p>}
        {features.length > 0 && (
          <ul className="flex flex-col gap-3 border-t border-current/15 pt-[clamp(1.25rem,2vw,1.5rem)]">
            {features.map((feature, featureIndex) => (
              <li key={featureIndex} className="flex items-start gap-3">
                <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="mt-[0.2em] h-4 w-4 shrink-0">
                  <path d="M3 8.5l3.2 3L13 4.5" />
                </svg>
                <p className="min-w-0 text-[length:var(--text-small)] leading-[1.45] [overflow-wrap:anywhere]">{feature}</p>
              </li>
            ))}
          </ul>
        )}
        {plan.cta && (
          <a href={plan.cta.href} className={cn("mt-auto w-full", deep ? "btn-primary" : "btn-secondary bg-background text-foreground")}>
            <p className="btn-label">{plan.cta.text}</p>
          </a>
        )}
      </motion.div>
      </DepthTiltCard>
    </motion.li>
  );
};

const PricingPastelPlans = ({
  title = "Simple, clear pricing.",
  description = "Fixed prices, agreed up front. No surprises halfway through.",
  items = defaultItems,
  ariaLabel,
  className,
}: PricingPastelPlansProps) => {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const [wide, setWide] = useState(false);
  const words = title.split(/\s+/).filter(Boolean);
  const tintOf = items.map((_, index) => items.slice(0, index).filter((plan) => !plan.recommended).length);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 880px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto mb-[clamp(1.5rem,3vw,3rem)] flex max-w-[48rem] flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)] text-center">
          <h2
            aria-label={title}
            className="max-w-[14em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          >
            {words.map((word, index) => (
              <Fragment key={index}>
                <motion.div
                  aria-hidden="true"
                  initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.04 }}
                  className="inline-block"
                >
                  {word}
                </motion.div>
                {index < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h2>
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
              className="max-w-[36ch] text-balance text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
        </div>
        <ul className={cn("grid grid-cols-1 gap-[var(--gap)]", columns(items.length))}>
          {items.map((plan, index) => (
            <PlanCard key={index} plan={plan} index={index} tint={tintOf[index]} parallax={wide && !reduce} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PricingPastelPlans;
