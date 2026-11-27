// A page component that loads its code on demand, but without the flash of a loading screen:
// the router calls .load() BEFORE it switches pages (and when a link is touched), so by the time React
// renders the page its code is already here. If it is not (first visit straight to a deep link), React's
// <Suspense> shows a skeleton for a moment.
// If the code cannot be fetched (no signal and the page was never opened), the error is thrown into the page's
// error boundary ("This page didn't load" + Reload) rather than retrying forever. A later .load() tries again.
export default function lazyPage(loader) {
  let Comp = null;
  let error = null;
  let promise = null;
  const load = () => {
    if (!promise) {
      error = null;
      promise = loader().then(
        (m) => (Comp = m.default),
        (e) => {
          error = e;
          promise = null;
          throw e;
        },
      );
    }
    return promise;
  };
  function Page(props) {
    if (error) throw error;
    if (!Comp) throw load();
    return <Comp {...props} />;
  }
  Page.load = load;
  return Page;
}
