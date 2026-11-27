// Shown for a moment only if a page's code has not arrived yet (a first visit straight to a deep link on a slow connection).
export default function Skeleton() {
  return (
    <div className="skel" aria-busy="true" aria-label="Loading">
      <span className="skel__a" />
      <span className="skel__b" />
      <span className="skel__b skel__b--s" />
      <span className="skel__c" />
    </div>
  );
}
