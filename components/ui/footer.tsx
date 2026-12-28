import { ContactContent } from "@/components/home/contact-content";

export function Footer() {
  return (
    <footer id="contact" className="container mx-auto px-6 pb-10 pt-8 md:px-10">
      <div className="paper-strip px-8 py-14 md:px-16 md:py-20">
        <ContactContent />
      </div>
      <p className="mt-10 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Mistu. All Rights Reserved.
      </p>
    </footer>
  );
}
