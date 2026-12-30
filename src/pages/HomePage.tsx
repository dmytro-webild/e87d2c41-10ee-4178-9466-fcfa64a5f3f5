import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ProductShopNiche from "@/components/sections/product/ProductShopNiche";
import PricingFramedSlider from "@/components/sections/pricing/PricingFramedSlider";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="ستايلك يبدأ من هنا"
          script="ليبيا"
          labelLeft="وصل حديثاً"
          labelRight="الدفع عند الاستلام"
          marquee={[
            "ملابس رجالية",
            "ملابس نسائية",
            "ملابس أطفال"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/adorable-caucasian-baby-sitting-sofa-with-relaxed-expression-home_839833-1856.jpg"
          imageAlt="baby sitting on white chair"
          cta={{
            text: "تصفح المجموعة",
            href: "#product-shop-niche"
          }}
        />
      </div>

      <div id="product-shop-niche" data-webild-section="ProductShopNiche" data-webild-section-id="ProductShopNiche-1" data-section="product-shop-niche">
        <ProductShopNiche
          buyText="اسأل عن السعر"
          soldOutText="نفذت الكمية"
          title="أقسام المتجر"
          items={[
            {
              name: "قمصان",
              price: "حسب القطعة",
              description: "تشكيلة قمصان عصرية للاستخدام اليومي والمناسبات.",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-with-classic-shirts-hanger_23-2150828579.jpg",
              imageAlt: "Still life with classic shirts on hanger",
              href: "#contact-plum-form"
            },
            {
              name: "بناطيل",
              price: "حسب القطعة",
              description: "قصّات مريحة وعملية تناسب مختلف الإطلالات.",
              imageSrc: "https://img.b2bpic.net/free-photo/light-brown-beige-pants-hangers_52683-135674.jpg",
              imageAlt: "Light brown beige pants on hangers",
              href: "#contact-plum-form"
            },
            {
              name: "فساتين",
              price: "حسب القطعة",
              description: "تصاميم أنيقة بخامات عالية الجودة.",
              imageSrc: "https://img.b2bpic.net/free-photo/fast-fashion-vs-slow-sustainable-fashion_23-2149133991.jpg",
              imageAlt: "Fast fashion vs slow-sustainable fashion",
              href: "#contact-plum-form"
            },
            {
              name: "أحذية",
              price: "حسب القطعة",
              description: "خيارات مريحة وعصرية تكمل إطلالتك.",
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-leather-penny-loafers-wooden-cube_23-2152020351.jpg",
              imageAlt: "Elegant leather penny loafers on a wooden cube",
              href: "#contact-plum-form"
            },
            {
              name: "إكسسوارات",
              price: "حسب القطعة",
              description: "تفاصيل بسيطة تضيف لمسة مميزة لمظهرك.",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-with-women-s-bracelets-cup-tea-wicker-stand-candle-warm-sweater-autumn-comfort-concept-top-view_169016-9785.jpg",
              imageAlt: "Still life with women's bracelets, a cup of tea on a wicker stand, a candle and a warm sweater, autumn comfort concept top view",
              href: "#contact-plum-form"
            },
            {
              name: "ملابس أطفال",
              price: "حسب القطعة",
              description: "قطع مريحة وعملية مناسبة للحركة اليومية.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-cute-baby-clothes-arrangement_23-2149072951.jpg",
              imageAlt: "Top view cute baby clothes arrangement",
              href: "#contact-plum-form"
            },
            {
              name: "ملابس رجالية",
              price: "حسب القطعة",
              description: "أزياء رجالية بتصاميم نظيفة وعصرية.",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-with-classic-shirts_23-2150828605.jpg",
              imageAlt: "Still life with classic shirts",
              href: "#contact-plum-form"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title="وصل حديثاً"
          script="أزياء"
          items={[
            {
              name: "قميص كتان رجالي",
              price: "95 د.ل",
              period: "نموذج",
              description: "قميص بقصة مريحة وخامة كتان خفيفة تناسب الإطلالات اليومية والأجواء المعتدلة.",
              specs: [
                {
                  label: "القسم",
                  value: "قمصان رجالي"
                },
                {
                  label: "المقاسات",
                  value: "S, M, L, XL"
                },
                {
                  label: "الألوان",
                  value: "أبيض، كحلي"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-closing-buttons_23-2149019735.jpg",
              imageAlt: "Medium shot man closing buttons",
              cta: {
                text: "تصفح القسم",
                href: "#product-shop-niche"
              }
            },
            {
              name: "فستان صيفي ناعم",
              price: "185 د.ل",
              period: "نموذج",
              description: "فستان بقماش انسيابي وتفاصيل هادئة يمنحك إطلالة أنيقة في النهار والمساء.",
              specs: [
                {
                  label: "القسم",
                  value: "فساتين نسائية"
                },
                {
                  label: "المقاسات",
                  value: "S, M, L"
                },
                {
                  label: "الألوان",
                  value: "بيج، زيتوني"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-traveller-with-hat-walking-down-shore_23-2148588585.jpg",
              imageAlt: "Stylish traveller with hat walking down the shore",
              cta: {
                text: "تصفح القسم",
                href: "#product-shop-niche"
              }
            },
            {
              name: "طقم أطفال قطني",
              price: "75 د.ل",
              period: "نموذج",
              description: "طقم عملي من قطن ناعم يناسب الحركة اليومية واللعب براحة تامة.",
              specs: [
                {
                  label: "القسم",
                  value: "ملابس أطفال"
                },
                {
                  label: "المقاسات",
                  value: "4 - 10 سنوات"
                },
                {
                  label: "الألوان",
                  value: "رمادي، سماوي"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/baby-stuff-wooden-table_93675-130482.jpg",
              imageAlt: "Baby stuff on wooden table",
              cta: {
                text: "تصفح القسم",
                href: "#product-shop-niche"
              }
            },
            {
              name: "حذاء يومي مريح",
              price: "140 د.ل",
              period: "نموذج",
              description: "حذاء خفيف بنعل مرن وتصميم بسيط ينسجم مع البناطيل والملابس الكاجوال.",
              specs: [
                {
                  label: "القسم",
                  value: "أحذية يومية"
                },
                {
                  label: "المقاسات",
                  value: "40 - 44"
                },
                {
                  label: "الألوان",
                  value: "أبيض، رمادي"
                }
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/female-walking-park-high-quality-photo_114579-92105.jpg",
              imageAlt: "Female walking at the park High quality photo",
              cta: {
                text: "تصفح القسم",
                href: "#product-shop-niche"
              }
            }
          ]}
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="دليل المقاسات والطلب"
          script="المساعدة"
          items={[
            {
              title: "كيف أختار مقاسي الصحيح؟",
              description: "يمكنك مراجعة دليل المقاسات المرفق مع كل منتج قبل إضافته إلى السلة."
            },
            {
              title: "ما هي طريقة الدفع المتاحة؟",
              description: "الدفع عند الاستلام فقط."
            },
            {
              title: "كيف أتمم طلبي؟",
              description: "أضف المنتجات المطلوبة إلى السلة، ثم اختر المقاس واللون وأكمل نموذج الطلب مباشرة من الموقع."
            }
          ]}
          cta={{
            text: "هل لديك سؤال آخر؟",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="تواصل معنا"
          script="مرحباً"
          options={[
            "استفسار عن منتج",
            "اختيار المقاس المناسب",
            "استفسار عام"
          ]}
          submitText="إرسال الرسالة"
          labels={{
            name: "الاسم",
            email: "البريد الإلكتروني",
            enquiry: "نوع الاستفسار",
            message: "الرسالة",
            sending: "جارٍ الإرسال",
            sent: "تم الإرسال",
            error: "لم يتم الإرسال، يرجى المحاولة مرة أخرى",
            thanks: "شكراً لتواصلك مع ركن الأزياء، سنرد عليك في أقرب وقت."
          }}
        />
      </div>
    </>
  );
}
