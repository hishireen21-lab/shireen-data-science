import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { locationLabel, portfolio } from "@/data/portfolio";
import { Container, Heading, ResumeLink, Section } from "@/components/ui/UI";
import { CopyButton } from "./CopyButton";
import { ContactUtilities } from "./ContactUtilities";
import s from "./Contact.module.scss";

export function Contact() {
  const { email, phone, linkedIn, github } = portfolio.contact;

  return (
    <Section id="contact" className={s.section}>
      <Container className={s.layout}>
        <div className={s.summary} data-reveal>
          <p className={s.eyebrow}>Get in Touch</p>
          <Heading id="contact">Contact</Heading>
          <p className={s.intro}>
            Get in touch to discuss data science and analytics roles or ask about my project work.
          </p>
          <div className={s.actions} data-print-hide>
            <ResumeLink variant="solid" />
            <ContactUtilities />
          </div>
        </div>

        <address className={s.panel} data-reveal>
          <div className={s.card}>
            <span className={s.iconBadge} aria-hidden="true">
              <Mail size={15} />
            </span>
            <div className={s.cardBody}>
              <span className={s.cardLabel}>Email</span>
              <a className={s.cardValue} href={`mailto:${email}`}>{email}</a>
            </div>
            <div data-print-hide>
              <CopyButton value={email} label="Copy email address" />
            </div>
          </div>

          <div className={s.card}>
            <span className={s.iconBadge} aria-hidden="true">
              <Phone size={15} />
            </span>
            <div className={s.cardBody}>
              <span className={s.cardLabel}>Phone</span>
              <a className={s.cardValue} href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
            </div>
            <div data-print-hide>
              <CopyButton value={phone} label="Copy phone number" />
            </div>
          </div>

          <div className={s.card}>
            <span className={s.iconBadge} aria-hidden="true">
              <MapPin size={15} />
            </span>
            <div className={s.cardBody}>
              <span className={s.cardLabel}>Location</span>
              <span className={s.cardValue}>{locationLabel}</span>
            </div>
          </div>

          <div className={s.socialGrid}>
            <a
              className={s.socialCard}
              href={linkedIn}
              aria-label={`${portfolio.name} on LinkedIn`}
            >
              <span className={s.iconBadge} aria-hidden="true">
                <Linkedin size={15} />
              </span>
              <div className={s.cardBody}>
                <span className={s.cardLabel}>LinkedIn</span>
                <span className={s.socialHandle}>Shireen Khan</span>
              </div>
              <ArrowUpRight className={s.arrow} size={15} aria-hidden="true" />
            </a>

            <a
              className={s.socialCard}
              href={github}
              aria-label={`${portfolio.name} on GitHub`}
            >
              <span className={s.iconBadge} aria-hidden="true">
                <Github size={15} />
              </span>
              <div className={s.cardBody}>
                <span className={s.cardLabel}>GitHub</span>
                <span className={s.socialHandle}>hishireen21-lab</span>
              </div>
              <ArrowUpRight className={s.arrow} size={15} aria-hidden="true" />
            </a>
          </div>
        </address>
      </Container>
    </Section>
  );
}
