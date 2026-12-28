import { email, socialLinks } from "@/components/home/contact-links";

export function ContactContent() {
  return (
    <div className="flex min-h-full flex-col justify-center gap-8">
      <h2 className="painted text-5xl md:text-6xl">Let&apos;s create something beautiful</h2>
      <p className="max-w-md text-lg text-muted-foreground">
        Have a project in mind or just want to say hello? I&apos;m always open to discussing new ideas.
      </p>
      <a href={`mailto:${email}`} className="gouache-button self-start">
        Let&apos;s chat
      </a>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {socialLinks.map(({ href, icon: Icon, label }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-medium hover:text-sea"
            >
              <Icon className="h-5 w-5" aria-hidden />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
