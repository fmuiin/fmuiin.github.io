import type { Product } from "@/content/data/home";

// Simplified illustrations of each product, not screenshots.
const backgrounds: Record<Product["id"], string> = {
  tickets: "linear-gradient(135deg,#0c5259,#17908a)",
  trustevolve: "linear-gradient(135deg,#ffc72c,#ff9d3c)",
  blips: "linear-gradient(135deg,#083c42,#0f6f6c)",
  arsata: "linear-gradient(135deg,#e9f3f1,#b8dcd5)",
  selangkah: "linear-gradient(135deg,#c9e86b,#8fd694)",
};

const title = { fontSize: 16 };

function TicketRow({ name, note }: { name: string; note: string }) {
  return (
    <div className="row">
      <span>
        <b>{name}</b>
        <br />
        {note}
      </span>
      <span className="bt">Select</span>
    </div>
  );
}

const art: Record<Product["id"], React.ReactNode> = {
  tickets: (
    <>
      <div
        className="w"
        style={{ left: "9%", top: 30, width: "64%", height: 230 }}
      >
        <b style={title}>Choose your ticket</b>
        <TicketRow name="Early bird" note="Until 31 March" />
        <TicketRow name="Standard" note="Full-day access" />
        <TicketRow name="Group of five" note="One invoice" />
      </div>
      <div
        className="w"
        style={{ right: "7%", bottom: 26, background: "#ffc72c" }}
      >
        <b>Payment received</b>
        <br />
        Ticket sent by email
      </div>
    </>
  ),
  trustevolve: (
    <>
      <div
        className="w"
        style={{ left: "10%", top: 30, width: "64%", height: 230 }}
      >
        <b style={title}>Safety evaluation</b>
        {["Prompt injection", "Hallucination", "Privacy leakage"].map(
          (check) => (
            <div className="row" key={check}>
              <b>{check}</b>
              <span className="bt">Pass</span>
            </div>
          )
        )}
      </div>
      <div
        className="w"
        style={{
          right: "7%",
          bottom: 26,
          background: "#0c5259",
          color: "#fff",
        }}
      >
        <b>Regression found</b>
        <br />
        Compare model versions
      </div>
    </>
  ),
  blips: (
    <>
      <div
        className="w"
        style={{ left: "9%", top: 30, width: "64%", height: 230 }}
      >
        <b style={title}>Claims</b>
        {["Underwriting", "Acceptance", "Claim review"].map((step) => (
          <div className="row" key={step}>
            <b>{step}</b>
            <span className="bt">Done</span>
          </div>
        ))}
      </div>
      <div
        className="w"
        style={{ right: "7%", bottom: 26, background: "#ffc72c" }}
      >
        <b>Claim approved</b>
        <br />
        Recorded in one system
      </div>
    </>
  ),
  arsata: (
    <>
      <div
        className="w"
        style={{ left: "9%", right: "22%", top: 30, height: 150 }}
      >
        <b style={title}>Licence request</b>
        <i
          style={{ background: "linear-gradient(90deg,#0f6f6c 60%,#dbe5e3 0)" }}
        />
        <p>Documents checked</p>
        <i style={{ height: 22 }} />
      </div>
      <div
        className="w"
        style={{
          right: "7%",
          bottom: 22,
          background: "#0c5259",
          color: "#fff",
        }}
      >
        <b>New chat</b>
        <br />
        Is my permit ready?
      </div>
    </>
  ),
  selangkah: (
    <>
      <div
        className="w sql"
        style={{
          left: "10%",
          right: "10%",
          top: 34,
          height: 150,
          background: "#12201f",
          color: "#edf4f2",
        }}
      >
        <span>SELECT</span> name, price
        <br />
        <span>FROM</span> products
        <br />
        <span>WHERE</span> stock &gt; 0<br />
        <span>ORDER BY</span> price;
      </div>
      <div className="w" style={{ right: "7%", bottom: 22 }}>
        <b>Correct</b>
        <br />
        All checks passed
      </div>
    </>
  ),
};

export function ProductArt({ id }: { id: Product["id"] }) {
  return (
    <div
      className="mk"
      style={{ background: backgrounds[id] }}
      aria-hidden="true"
    >
      {art[id]}
    </div>
  );
}
