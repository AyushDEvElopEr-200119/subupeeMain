import { downloads, security } from "@/data/siteData";
import NdaRequest from "./NdaRequest";

/** Sits under the onboarding form: the NDA offer and the engineering standards. */
export default function TrustBar() {
  return (
    <section className="trust wrap" aria-label="Confidentiality and security">
      <p className="trust-nda"><b>Sharing sensitive specs?</b> <a href={downloads.nda} download>Download our Standard Mutual NDA</a> or <NdaRequest /> before your discovery call.</p>
      <ul className="trust-list">{security.map((s) => <li key={s.name}><b>{s.name}</b><span>{s.text}</span></li>)}</ul>
    </section>
  );
}
