import HeroArchWordmark from "@/components/sections/hero/HeroArchWordmark";
import ProductShopDoorway from "@/components/sections/product/ProductShopDoorway";
import ServicesStackCards from "@/components/sections/features/ServicesStackCards";
import PricingPastelPlans from "@/components/sections/pricing/PricingPastelPlans";
import AboutBlurStatementVideo from "@/components/sections/about/AboutBlurStatementVideo";
import ContactArchWindow from "@/components/sections/contact/ContactArchWindow";
import LoaderArchRise from "@/components/loaders/LoaderArchRise";

export default function HomePage() {
  return (
    <>
      <LoaderArchRise
        label="ركن الأزياء، ليبيا"
      />

      <div id="hero" data-webild-section="HeroArchWordmark" data-webild-section-id="HeroArchWordmark-1" data-section="hero" data-scene>
        <HeroArchWordmark
          title="ستايلك يبدأ من هنا"
          rotatingWords={[
            "ستايلك",
            "أناقتك",
            "ذوقك"
          ]}
          rotateIn="title"
          primaryButton={{
            text: "تصفح المجموعة",
            href: "#product-shop-doorway"
          }}
          secondaryButton={{
            text: "من نحن",
            href: "#about"
          }}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/millennial-fashion-couple-gray-studio_158595-5478.jpg",
              imageAlt: "stylish couple in black clothing"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fashion-photo-handsome-elegant-man-glasses-suit-with-beautiful-sexy-woman-colorful-dress-white_158538-11238.jpg",
              imageAlt: "man in suit and woman in dress"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/blonde-young-woman-hugging-her-african-boyfriend-standing-against-white-backdrop_23-2148151711.jpg",
              imageAlt: "young couple in hoodies"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-couple-dancing-bachata_23-2149587472.jpg",
              imageAlt: "man and woman in casual clothing"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/studio-with-props-photography_23-2148885669.jpg?_wi=1",
              imageAlt: "Studio with props for photography"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/rack-with-overclothes-shop_23-2147784096.jpg",
              imageAlt: "Rack with overclothes in shop"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/studio-with-props-fashion-shoting_23-2148885689.jpg",
              imageAlt: "Studio with props for fashion shoting"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-brown-leather-bag-clothes-hanged-white-hangers_181624-3093.jpg",
              imageAlt: "Closeup of a brown leather bag and clothes hanged on white hangers"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-shopping-concept-with-hangers_23-2149241350.jpg",
              imageAlt: "Close up shopping concept with hangers"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/studio-with-props-photography_23-2148885670.jpg",
              imageAlt: "Studio with props for photography"
            }
          ]}
          introDelay={1.5}
        />
      </div>

      <div id="product-shop-doorway" data-webild-section="ProductShopDoorway" data-webild-section-id="ProductShopDoorway-1" data-section="product-shop-doorway">
        <ProductShopDoorway
          buyText="اطلب الآن"
          soldOutText="نفد من المخزون"
          title="أقسام المتجر وتشكيلاتنا الجديدة"
          items={[
            {
              name: "قمصان كلاسيكية",
              price: "85 د.ل",
              description: "نموذج · تصاميم أنيقة تناسب الإطلالات اليومية والرسمية",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-with-classic-shirts_23-2150828606.jpg",
              imageAlt: "Still life with classic shirts",
              href: "#contact-arch-window"
            },
            {
              name: "بناطيل جينز",
              price: "120 د.ل",
              description: "نموذج · قصات مريحة وخامات متينة للاستخدام اليومي",
              imageSrc: "https://img.b2bpic.net/free-photo/fast-fashion-vs-slow-sustainable-fashion_23-2149133969.jpg",
              imageAlt: "Fast fashion vs slow-sustainable fashion",
              href: "#contact-arch-window"
            },
            {
              name: "فساتين سهرة",
              price: "250 د.ل",
              description: "نموذج · تصاميم راقية بأقمشة ناعمة للمناسبات الخاصة",
              imageSrc: "https://img.b2bpic.net/free-photo/designer-s-dress-hanging-coathanger_23-2147875007.jpg",
              imageAlt: "Designer's dress hanging on coathanger",
              href: "#contact-arch-window"
            },
            {
              name: "أحذية جلدية",
              price: "190 د.ل",
              description: "نموذج · خامات جلدية عالية الجودة بتفاصيل كلاسيكية",
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-leather-penny-loafers-wooden-cube_23-2152020351.jpg",
              imageAlt: "Elegant leather penny loafers on a wooden cube",
              href: "#contact-arch-window"
            },
            {
              name: "ملابس أطفال",
              price: "45 د.ل",
              description: "نموذج · أقمشة قطنية ناعمة ومريحة لحركة الأطفال",
              imageSrc: "https://img.b2bpic.net/free-photo/childrens-wear_93675-130366.jpg",
              imageAlt: "Childrens wear",
              href: "#contact-arch-window"
            },
            {
              name: "جاكيتات شتوية",
              price: "210 د.ل",
              description: "نموذج · معاطف دافئة بتصاميم عصرية لأيام الشتاء",
              imageSrc: "https://img.b2bpic.net/free-photo/coat-rack-with-hanging-winter-clothes_1252-418.jpg",
              imageAlt: "Coat rack with hanging winter clothes",
              href: "#contact-arch-window"
            },
            {
              name: "اكسسوارات",
              price: "60 د.ل",
              description: "نموذج · لمسات مكملة أنيقة تناسب مختلف الأذواق",
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-fathers-day-elements_23-2148101886.jpg",
              imageAlt: "Flat lay of fathers day elements",
              href: "#contact-arch-window"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesStackCards" data-webild-section-id="ServicesStackCards-1" data-section="services" data-scene>
        <ServicesStackCards
          title="اختر مقاسك بدقة"
          cta={{
            text: "تصفح التشكيلة",
            href: "#product-shop-doorway"
          }}
          items={[
            {
              title: "مقاسات الرجال",
              description: "قس محيط الصدر وعرض الكتفين بهدوء فوق قطعة خفيفة، ثم اختر المقاس الأنسب للقمصان والبناطيل اليومية.",
              tags: [
                "قمصان",
                "بناطيل",
                "محيط الصدر",
                "عرض الكتفين"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/fathers-day-composition-with-accessories_23-2148107545.jpg",
              imageAlt: "Fathers day composition with accessories"
            },
            {
              title: "مقاسات النساء",
              description: "خذ قياس الصدر والخصر والأرداف دون شد الشريط، لتختاري القصة المريحة للفساتين والإطلالات الأنيقة بكل ثقة.",
              tags: [
                "فساتين",
                "قياس الخصر",
                "قصة مريحة"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/fast-fashion-vs-slow-sustainable-fashion_23-2149133991.jpg",
              imageAlt: "Fast fashion vs slow-sustainable fashion"
            },
            {
              title: "مقاسات الأطفال",
              description: "اعتمد على طول الطفل وبنيته عند اختيار المقاس، وفضّل القصة الأوسع قليلاً لضمان حرية الحركة طوال اليوم.",
              tags: [
                "حسب الطول",
                "حركة مريحة",
                "إطلالة يومية"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-girl-laying-mat_23-2149887966.jpg",
              imageAlt: "Top view girl laying on mat"
            },
            {
              title: "الأحذية وطريقة القياس",
              description: "ضع قدمك على ورقة وحدّد طولها مساءً، ثم قارن القياس قبل إضافة المنتج إلى سلتك وإتمام الطلب.",
              tags: [
                "طول القدم",
                "أحذية",
                "شريط قياس",
                "قبل الطلب"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/aerial-view-cactus_53876-32124.jpg",
              imageAlt: "Aerial view of cactus"
            }
          ]}
        />
      </div>

      <div id="pricing-pastel-plans" data-webild-section="PricingPastelPlans" data-webild-section-id="PricingPastelPlans-1" data-section="pricing-pastel-plans">
        <PricingPastelPlans
          title="دليل الأسعار النموذجية للتشكيلة"
          description="الأسعار للتوضيح فقط بالدينار الليبي مع إتمام الطلب عبر الموقع ونظام الدفع عند الاستلام."
          items={[
            {
              title: "أزياء الأطفال",
              price: "45 د.ل",
              period: "سعر نموذجي",
              description: "ملابس يومية عملية بأقمشة ناعمة ومريحة تناسب حركة الأطفال.",
              features: [
                "قمصان وبناطيل بمقاسات متعددة",
                "خامات خفيفة مناسبة للاستخدام اليومي",
                "خيار الدفع عند الاستلام فقط"
              ],
              cta: {
                text: "تصفح التشكيلة",
                href: "#product-shop-doorway"
              },
              badge: "نموذج أطفال"
            },
            {
              title: "الأزياء النسائية",
              price: "165 د.ل",
              period: "سعر نموذجي",
              description: "فساتين وقطع عصرية بتصاميم أنيقة تناسب مختلف الإطلالات اليومية.",
              features: [
                "فساتين وقمصان وأحذية متنوعة",
                "خيارات متعددة من الألوان والمقاسات",
                "طلب مباشر عبر الموقع بسهولة"
              ],
              cta: {
                text: "تصفح التشكيلة",
                href: "#product-shop-doorway"
              },
              recommended: true,
              badge: "نموذج نسائي"
            },
            {
              title: "الأزياء الرجالية",
              price: "220 د.ل",
              period: "سعر نموذجي",
              description: "قطع رجالية مرتبة بقصّات واضحة وتفاصيل متناسقة لإطلالة واثقة.",
              features: [
                "قمصان وبناطيل وأحذية عصرية",
                "تنسيق عملي للمناسبات والعمل",
                "متاح بنظام الدفع عند الاستلام"
              ],
              cta: {
                text: "تصفح التشكيلة",
                href: "#product-shop-doorway"
              },
              badge: "نموذج رجالي"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutBlurStatementVideo" data-webild-section-id="AboutBlurStatementVideo-1" data-section="about">
        <AboutBlurStatementVideo
          title="ركن الأزياء متجر ملابس في ليبيا يقدم التشكيلات الرجالية والنسائية وملابس الأطفال بخامات عملية وتصاميم عصرية."
          imageSrc="https://img.b2bpic.net/free-photo/studio-with-props-photography_23-2148885669.jpg?_wi=2"
          imageAlt="Studio with props for photography"
          curveText="أناقة يومية تناسب جميع أفراد العائلة"
          curveLabel="عن ركن الأزياء"
          playLabel="تشغيل الفيديو"
          pauseLabel="إيقاف الفيديو"
        />
      </div>

      <div id="contact-arch-window" data-webild-section="ContactArchWindow" data-webild-section-id="ContactArchWindow-1" data-section="contact-arch-window">
        <ContactArchWindow
          title="تواصل معنا لطلباتك واستفساراتك"
          description="لأي استفسار عن المقاسات أو الطلبات مع الدفع عند الاستلام، تواصل معنا مباشرة."
          projectTypes={[
            "استفسار عن المقاسات",
            "متابعة طلب",
            "الدفع عند الاستلام",
            "استفسار عام"
          ]}
          submitText="إرسال الرسالة"
          successTitle="تم استلام رسالتك"
          successDescription="شكراً لتواصلك مع ركن الأزياء. سنراجع رسالتك ونرد عليك في أقرب وقت."
          sendingText="جاري الإرسال..."
          errorText="لم يتم الإرسال، يرجى المحاولة مرة أخرى"
          fields={{
            name: "الاسم الكامل",
            email: "البريد الإلكتروني",
            projectType: "نوع الاستفسار",
            message: "تفاصيل الرسالة"
          }}
        />
      </div>
    </>
  );
}
