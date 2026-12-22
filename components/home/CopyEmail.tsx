"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email address");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Email address copied");
    } catch {
      setLabel("Select the address above to copy");
    }
    setTimeout(() => setLabel("Copy email address"), 2500);
  }

  return (
    <button className="btn" type="button" onClick={copy}>
      {label}
    </button>
  );
}
