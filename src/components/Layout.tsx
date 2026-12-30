import { Outlet } from "react-router-dom";
import NavbarCrossMenu from "@/components/navbars/NavbarCrossMenu";
import FooterNewsletterReveal from "@/components/sections/footer/FooterNewsletterReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarCrossMenu
          brand="ركن الأزياء"
          navItems={[
            {
              name: "الرئيسية",
              href: "#hero"
            },
            {
              name: "المتجر",
              href: "#product-shop-doorway"
            },
            {
              name: "دليل المقاسات",
              href: "#services"
            },
            {
              name: "عن المتجر",
              href: "#about"
            },
            {
              name: "التواصل",
              href: "#contact-arch-window"
            }
          ]}
          contactLabel="تواصل معنا"
          contactHref="#contact-arch-window"
          socials={[
            {
              label: "إنستغرام",
              href: "#"
            },
            {
              label: "فيسبوك",
              href: "#"
            }
          ]}
          introDelay={1.2}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/e87d2c41-10ee-4178-9466-fcfa64a5f3f5-1798643699385.svg"
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-10 flex min-h-svh flex-col justify-end bg-card pt-[clamp(4rem,9svh,6rem)]">
        <FooterNewsletterReveal
          brand="ركن الأزياء"
          socials={[
            {
              text: "فيسبوك",
              href: "#"
            },
            {
              text: "إنستغرام",
              href: "#"
            }
          ]}
          message="لأي استفسار عن المقاسات أو الطلبات،"
          messageMuted="تواصل معنا مباشرة مع خدمة الدفع عند الاستلام. الأسعار للتوضيح فقط."
          email="hello@example.com"
          newsletterTitle="اشترك في نشرة المتجر"
          newsletterDescription="كن على اطلاع عند توفر تشكيلات جديدة من الملابس الرجالية والنسائية وملابس الأطفال."
          submitText="إرسال"
          links={[
            {
              text: "التشكيلات",
              href: "#product-shop-doorway"
            },
            {
              text: "دليل المقاسات",
              href: "#services"
            },
            {
              text: "من نحن",
              href: "#about"
            },
            {
              text: "تواصل معنا",
              href: "#contact-arch-window"
            }
          ]}
          copyright="جميع الحقوق محفوظة © 2026 ركن الأزياء"
          namePlaceholder="الاسم"
          emailPlaceholder="البريد الإلكتروني"
          successText="شكراً لك، تم تسجيلك بنجاح."
          sendingText="جارٍ الإرسال..."
          errorText="لم يتم الإرسال، يرجى المحاولة مرة أخرى."
          logoSrc="https://storage.googleapis.com/webild/generated/logos/e87d2c41-10ee-4178-9466-fcfa64a5f3f5-1798643699385.svg"
        />
      </footer>
    </div>
  );
}
