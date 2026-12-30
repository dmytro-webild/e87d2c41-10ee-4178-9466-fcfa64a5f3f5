import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="ركن الأزياء"
          cta={{
            text: "تصفح التشكيلة",
            href: "#product-shop-niche"
          }}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/e87d2c41-10ee-4178-9466-fcfa64a5f3f5-1798643941711.svg"
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="ركن الأزياء"
          phone="+00 000 000 000"
          email="hello@example.com"
          address={[]}
          columns={[
            {
              title: "التسوق",
              links: [
                {
                  text: "الرئيسية",
                  href: "#hero"
                },
                {
                  text: "أقسام المتجر",
                  href: "#product-shop-niche"
                },
                {
                  text: "التشكيلة",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "مساعدة",
              links: [
                {
                  text: "دليل المقاسات والطلب",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "الدفع عند الاستلام",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "تواصل معنا",
                  href: "#contact-plum-form"
                }
              ]
            },
            {
              title: "تابعنا",
              links: [
                {
                  text: "إنستغرام",
                  href: "#"
                },
                {
                  text: "فيسبوك",
                  href: "#"
                }
              ]
            }
          ]}
          legal="ركن الأزياء 2026. جميع الحقوق محفوظة."
          toTopText="إلى الأعلى"
          logoSrc="https://storage.googleapis.com/webild/generated/logos/e87d2c41-10ee-4178-9466-fcfa64a5f3f5-1798643941711.svg"
        />
      </footer>
    </div>
  );
}
