import Sheet from "../../components/Sheet";
import EnquiryFlow from "./EnquiryFlow";
import { closeEnquiry, useEnquiry } from "./store";

// The "Start a project" sheet that opens from anywhere (the gold arch in the bottom bar, "Discuss your project" buttons).
export default function EnquirySheet() {
  const { open, topic, nonce } = useEnquiry();
  return (
    <Sheet open={open} onClose={closeEnquiry} title="Start a project">
      {(close) => open && <EnquiryFlow key={nonce} topic={topic} variant="sheet" onClose={close} />}
    </Sheet>
  );
}
