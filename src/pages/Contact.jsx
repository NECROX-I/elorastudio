import { useState } from "react";
import Icon from "../components/Icon";
import { useToast } from "../components/Toast";
import { contactMeta } from "../config/seo.js";
import { SITE, waLink } from "../config/site";
import EnquiryFlow from "../features/enquiry/EnquiryFlow";
import useMedia from "../hooks/useMedia";
import usePageMeta from "../hooks/usePageMeta";
import { copyText, tap } from "../lib/share";

// /contact : every way to reach the studio, and the same three-step brief as the "Start a project" sheet, on a page of its own
// (so the address can go in a bio, a QR code or a message). The old "/#contact" link lands here.
export default function Contact() {
  usePageMeta(contactMeta());
  const toast = useToast();
  const wide = useMedia("(min-width: 1000px)");
  const [copied, setCopied] = useState(false);

  async function copyMail() {
    tap();
    const r = await copyText(SITE.email);
    if (r === "copied") {
      setCopied(true);
      toast("Email address copied");
      setTimeout(() => setCopied(false), 2200);
    } else {
      window.location.href = `mailto:${SITE.email}`;
    }
  }

  return (
    <div className="wrap contact">
      <header className="phead phead--plain">
        <h1>Let's build something lasting</h1>
        <p className="lead">Share a few details and we'll reply back.</p>
      </header>

      <div className="contact__grid">
        <div className="contact__side">
          <ul className="channels">
            <li>
              <a href={waLink(`Hi ${SITE.name}, I'd like to talk about a project.`)} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={22} />
                <span>
                  <strong>WhatsApp</strong>
                  <small>The quickest way to reach us</small>
                </span>
                <Icon name="chevronRight" size={20} className="orow__go" />
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>
                <Icon name="mail" size={22} />
                <span>
                  <strong>Email</strong>
                  <small>{SITE.email}</small>
                </span>
              </a>
              <button type="button" className="copy" onClick={copyMail} aria-label="Copy email address">
                <Icon name={copied ? "check" : "copy"} size={18} />
              </button>
            </li>
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                <Icon name="linkedin" size={22} />
                <span>
                  <strong>LinkedIn</strong>
                  <small>Connect with the founders</small>
                </span>
                <Icon name="chevronRight" size={20} className="orow__go" />
              </a>
            </li>
          </ul>

          <dl className="info">
            <div>
              <dt>
                <Icon name="pin" size={18} /> Location
              </dt>
              <dd>{SITE.location}</dd>
            </div>
            <div>
              <dt>
                <Icon name="user" size={18} /> Availability
              </dt>
              <dd>{SITE.availability}</dd>
            </div>
            {SITE.replyTime && (
              <div>
                <dt>
                  <Icon name="clock" size={18} /> Response
                </dt>
                <dd>{SITE.replyTime}</dd>
              </div>
            )}
          </dl>

          {wide && (
            <div className="map">
              <iframe
                title={`Studio location, ${SITE.location}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
              />
            </div>
          )}
        </div>

        <section className="brief" id="brief" aria-labelledby="brief-h">
          <h2 id="brief-h">Tell us about your project</h2>
          <EnquiryFlow variant="page" />
          <p className="note">We only use your details to reply to your enquiry.</p>
        </section>
      </div>
    </div>
  );
}
