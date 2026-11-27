import { useEffect, useState } from "react";

// True while the media query matches, e.g. useMedia("(min-width: 1000px)").
// Used to skip heavy things (the map) on phones instead of loading and hiding them.
export default function useMedia(query) {
  const get = () => typeof window !== "undefined" && window.matchMedia(query).matches;
  const [on, setOn] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const sync = () => setOn(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [query]);
  return on;
}
