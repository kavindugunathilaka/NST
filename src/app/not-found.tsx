import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band"><div className="wrap">
      <h1>That page took a wrong turn</h1>
      <p className="lead">Try the fleet or send us a message.</p>
      <p style={{ marginTop: 20, display: "flex", gap: 12, flexWrap: "wrap" }}><Link className="btn" href="/fleet">See the fleet</Link><Link className="btn alt" href="/">Home</Link></p>
    </div></section>
  );
}
