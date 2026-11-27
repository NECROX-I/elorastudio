import useMedia from "../hooks/useMedia";

// "desktop" from 960px up, "mobile" below. Each gets its own shell and home page; inner pages are shared.
export default function useDevice() {
  return useMedia("(min-width: 960px)") ? "desktop" : "mobile";
}
