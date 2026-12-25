"use client";

import { runAction } from "@/lib/actions";

export default function NdaRequest() {
  return (
    <button type="button" onClick={() => runAction({
      type: "access", kicker: "Mutual NDA", title: "Request a signed NDA", topic: "Signed mutual NDA before the discovery call",
      done: "We will send the signed copy to your inbox.",
    })}>request a signed copy</button>
  );
}
