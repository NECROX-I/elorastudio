import { privacyMeta } from "../config/seo.js";
import { SITE } from "../config/site";
import usePageMeta from "../hooks/usePageMeta";

// /privacy : plain-language note about the contact form and what the site loads. Keep it matching api/contact.js (the form is
// emailed to the studio through Resend), index.html (Google Fonts) and src/pages/Contact.jsx (the Google Maps embed).
export default function Privacy() {
  usePageMeta(privacyMeta());
  return (
    <div className="wrap prose">
      <h1>Privacy</h1>
      <p className="lead">What happens to the details you send us.</p>
      <h2>What we collect</h2>
      <p>
        Only what you type into the project form: your name, email address, optional WhatsApp number, the services you are interested in, your timeline and budget if you chose them, and your message. If you write to us by email
        or WhatsApp, we see what you send there.
      </p>
      <h2>How we use it</h2>
      <p>We use it to reply to you and to scope your project. The form is sent to the studio's inbox by email. We do not sell your details or use them for advertising.</p>
      <p>
        Two service providers handle your message on our behalf: Resend delivers the email, and Vercel hosts this website, so it receives the request and keeps standard server logs.
      </p>
      <h2>On your device</h2>
      <p>
        While you fill in the project form, your answers are kept in this browser tab so you don't lose them if you close the form by accident. They stay on your device, are never sent anywhere until you press Send, and are
        deleted when the tab closes. If you add the site to your home screen, your device also keeps copies of its pages and images so it can open without a signal.
      </p>
      <h2>Cookies and tracking</h2>
      <p>This website does not use advertising or analytics trackers, and it sets no cookies of its own.</p>
      <p>
        Two things are loaded from Google: the site's fonts (Google Fonts) and, on larger screens, the map on the Contact page (Google Maps). When they load, Google receives your IP address and browser details, as with any website
        that uses them, and Google may set its own cookies for the map. Google's privacy policy applies to that.
      </p>
      <h2>Your choices</h2>
      <p>
        Ask us to delete your messages or correct your details at any time by emailing{" "}
        <a href={`mailto:${SITE.email}`} className="link">
          {SITE.email}
        </a>
        .
      </p>
      <p className="prose__date">Last updated: November 2026</p>
    </div>
  );
}
