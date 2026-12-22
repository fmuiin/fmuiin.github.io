import type { Product } from "@/content/data/home";

// Simplified illustrations of each product, not screenshots.
const backgrounds: Record<Product["id"], string> = {
  tickets: "linear-gradient(135deg,#0c5259,#17908a)",
  apps: "linear-gradient(135deg,#ffc72c,#ff9d3c)",
  submit: "linear-gradient(135deg,#e9f3f1,#b8dcd5)",
  openads: "linear-gradient(135deg,#083c42,#0c5259)",
  selangkah: "linear-gradient(135deg,#c9e86b,#8fd694)",
};

const title = { fontSize: 16 };
const bars = [38, 52, 46, 70, 62, 88, 100];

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
  apps: (
    <>
      <div
        className="w"
        style={{
          left: "14%",
          top: 26,
          width: 200,
          height: 300,
          borderRadius: 26,
          border: "6px solid #12201f",
        }}
      >
        <b style={title}>My agenda</b>
        <div className="row">
          <span>
            <b>09.00</b> Opening keynote
          </span>
        </div>
        <div className="row">
          <span>
            <b>10.30</b> Panel discussion
          </span>
        </div>
        <div className="row">
          <span>
            <b>12.00</b> Networking lunch
          </span>
        </div>
      </div>
      <div
        className="w"
        style={{ right: "8%", top: 84, background: "#0c5259", color: "#fff" }}
      >
        <b>New message</b>
        <br />
        See you at the booth?
      </div>
    </>
  ),
  submit: (
    <div
      className="w"
      style={{ left: "12%", right: "12%", top: 34, height: 230 }}
    >
      <b style={title}>Award entry</b>
      <i
        style={{ background: "linear-gradient(90deg,#0f6f6c 66%,#dbe5e3 0)" }}
      />
      <p>Project name</p>
      <i style={{ height: 26 }} />
      <p>Supporting files</p>
      <i style={{ height: 26 }} />
    </div>
  ),
  openads: (
    <>
      <div
        className="w"
        style={{ left: "10%", right: "18%", top: 34, height: 166 }}
      >
        <b style={title}>Impressions</b>
        <div
          style={{
            display: "flex",
            alignItems: "end",
            gap: 7,
            height: 96,
            marginTop: 12,
          }}
        >
          {bars.map((h, i) => (
            <span
              key={h}
              style={{
                flex: 1,
                height: `${h}%`,
                borderRadius: 5,
                background: i > 5 ? "#ffc72c" : "#17908a",
              }}
            />
          ))}
        </div>
      </div>
      <div className="w" style={{ right: "7%", bottom: 22 }}>
        <b>Banner live</b>
        <br />
        Homepage, top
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
