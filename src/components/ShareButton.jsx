import { SITE } from "../config/site";
import { sharePage } from "../lib/share";
import Icon from "./Icon";
import { useToast } from "./Toast";

// Opens the phone's share sheet for the current page (or copies the link where there is none).
export default function ShareButton({ className = "icon-btn", text }) {
  const toast = useToast();
  async function share() {
    const result = await sharePage({ title: document.title, text: text ?? SITE.name });
    if (result === "copied") toast("Link copied");
    else if (result === "failed") toast("Couldn't share. Copy the address from your browser instead.");
  }
  return (
    <button type="button" className={className} onClick={share} aria-label="Share this page">
      <Icon name="share" size={20} />
    </button>
  );
}
