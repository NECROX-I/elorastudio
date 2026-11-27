import { useState } from "react";
import { useInstall } from "../app/pwa";
import Icon from "./Icon";
import { useToast } from "./Toast";

// "Add to home screen". Only appears where it can work and the app is not installed yet:
// Android and desktop Chrome get the browser's own install prompt; iPhone gets two plain steps.
export default function InstallCard() {
  const { canPrompt, iosHint, install } = useInstall();
  const [steps, setSteps] = useState(false);
  const toast = useToast();
  if (!canPrompt && !iosHint) return null;

  async function add() {
    if (canPrompt) {
      const outcome = await install();
      if (outcome === "accepted") toast("ELORA is on your home screen");
    } else {
      setSteps((s) => !s);
    }
  }

  return (
    <section className="install" aria-labelledby="install-h">
      <Icon name="phone" size={26} />
      <div>
        <h2 id="install-h">Keep ELORA on your phone</h2>
        <p>Add the studio to your home screen. It opens full screen and still works when the signal drops.</p>
        <button type="button" className="btn btn--ghost btn--sm" onClick={add} aria-expanded={iosHint ? steps : undefined}>
          Add to home screen
        </button>
        {iosHint && steps && (
          <ol className="install__steps">
            <li>Tap the Share button in your browser.</li>
            <li>Choose Add to Home Screen.</li>
          </ol>
        )}
      </div>
    </section>
  );
}
