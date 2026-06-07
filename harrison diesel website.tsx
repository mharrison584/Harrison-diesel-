import { useState } from "react";

const tunes = [
  {
    id: 1,
    make: "Ford",
    logo: "🔵",
    model: "Powerstroke",
    badge: "Most Popular",
    badgeColor: "#e8a020",
    description: "Full custom performance tune built specifically for your Ford Powerstroke. Maximizes horsepower, torque, throttle response, and fuel efficiency. Every tune is built to your exact truck specs — not a one-size-fits-all file.",
    tiers: [
      { years: "2007.5 – 2019", price: 650, engines: ["6.0L Powerstroke", "6.4L Powerstroke", "6.7L Powerstroke"] },
      { years: "2020 – 2026", price: 900, engines: ["6.7L Powerstroke (Gen 4+)"] },
    ],
    includes: [
      "Custom dyno-matched tune file",
      "HP & torque gains optimized per engine",
      "Improved throttle response",
      "Transmission shift optimization",
      "Lifetime tune support via DM/call",
    ]
  },
  {
    id: 2,
    make: "Chevy",
    logo: "🟡",
    model: "Duramax",
    badge: "Best Value",
    badgeColor: "#4a9a4a",
    description: "Purpose-built custom tunes for the Duramax platform. Whether you're pulling heavy loads or chasing power, we dial in the tune to match your goals and your setup.",
    tiers: [
      { years: "2003 – 2016", price: 650, engines: ["6.6L LB7", "6.6L LLY", "6.6L LBZ", "6.6L LMM"] },
      { years: "2017 – 2022", price: 1500, engines: ["6.6L L5P"] },
      { years: "2023 – 2026", price: 2000, engines: ["6.6L L5P (Latest Gen)"] },
    ],
    includes: [
      "Custom tune built for your Duramax variant",
      "Power & torque gains across RPM range",
      "Tow tune option available",
      "Fuel economy improvements",
      "Lifetime tune support via DM/call",
    ]
  },
  {
    id: 3,
    make: "Ram",
    logo: "🔴",
    model: "Cummins",
    badge: "Top Performer",
    badgeColor: "#9a4a4a",
    description: "The Cummins platform responds better to tuning than almost anything else on the road. Our custom tunes unlock the true potential of your 5.9 or 6.7 — more pull, more power, cleaner operation.",
    tiers: [
      { years: "2007.5 – 2021", price: 700, engines: ["5.9L 24V Cummins", "6.7L Cummins"] },
      { years: "2022 – 2024", price: 900, engines: ["6.7L Cummins (Latest Gen)"] },
    ],
    includes: [
      "Custom tune for your specific Cummins",
      "Massive torque gains low in the RPM band",
      "Smoke & soot reduction",
      "Idle & cold start optimization",
      "Lifetime tune support via DM/call",
    ]
  }
];

const faqs = [
  { q: "How does the process work?", a: "After purchase, we'll reach out within 24 hours to gather your truck's specific details — year, model, mods, and goals. We then build your custom tune file and deliver it directly to you with full install instructions." },
  { q: "Do I need a tuner device?", a: "Yes — you'll need a compatible EZ Link tuner device to load the file. If you don't have one, reach out and we can point you in the right direction." },
  { q: "How long does it take?", a: "Most custom tunes are delivered within 3–5 business days. Rush turnaround available — just message us." },
  { q: "What if I need revisions?", a: "Every tune comes with lifetime support. If something feels off or you upgrade your truck, we'll revise the tune at no extra charge." },
  { q: "Can I order if I'm not in Fort Worth?", a: "Absolutely. Our remote tune service works anywhere in the country. We handle everything digitally." },
];

export default function HarrisonDieselStore() {
  const [selected, setSelected] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [page, setPage] = useState("home");

  return (
    <div style={{
      fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
      background: "#080808",
      minHeight: "100vh",
      color: "#f0f0f0",
    }}>

      {/* NAV */}
      <nav style={{
        background: "#0f0f0f",
        borderBottom: "2px solid #e8a020",
        padding: "0 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        height: 60,
        position: "sticky",
        top: 0,
        zIndex: 100
      }}>
        <div style={{ fontWeight: 900, fontSize: 20, letterSpacing: 2, textTransform: "uppercase" }}>
          <span style={{ color: "#e8a020" }}>Harrison</span> Diesel
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {["home", "tunes", "contact"].map(p => (
            <button key={p} onClick={() => setPage(p)} style={{
              background: page === p ? "#e8a020" : "transparent",
              color: page === p ? "#000" : "#888",
              border: "none",
              padding: "8px 14px",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: "uppercase",
              borderRadius: 2
            }}>{p}</button>
          ))}
        </div>
      </nav>

      {/* HOME PAGE */}
      {page === "home" && (
        <div>
          {/* Hero */}
          <div style={{
            background: "linear-gradient(160deg, #111 0%, #0a0a0a 50%, #141008 100%)",
            padding: "60px 20px",
            textAlign: "center",
            borderBottom: "1px solid #1e1e1e",
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{
              position: "absolute", inset: 0,
              background: "radial-gradient(ellipse at 50% 0%, rgba(232,160,32,0.08) 0%, transparent 70%)",
              pointerEvents: "none"
            }} />
            <div style={{ fontSize: 12, letterSpacing: 6, color: "#e8a020", textTransform: "uppercase", marginBottom: 12 }}>Fort Worth, Texas</div>
            <h1 style={{ margin: "0 0 12px", fontSize: 42, fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", lineHeight: 1 }}>
              Harrison<br /><span style={{ color: "#e8a020" }}>Diesel Services</span>
            </h1>
            <p style={{ color: "#888", fontSize: 16, maxWidth: 420, margin: "0 auto 28px", lineHeight: 1.6 }}>
              Custom diesel performance tuning for Ford, Chevy & Ram. Built for your truck. Delivered to your door.
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setPage("tunes")} style={{
                background: "#e8a020", color: "#000", border: "none",
                padding: "14px 32px", fontSize: 14, fontWeight: 800,
                letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", borderRadius: 2
              }}>Shop Tunes</button>
              <button onClick={() => setPage("contact")} style={{
                background: "transparent", color: "#e8a020", border: "2px solid #e8a020",
                padding: "14px 32px", fontSize: 14, fontWeight: 800,
                letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", borderRadius: 2
              }}>Contact Us</button>
            </div>
          </div>

          {/* Why Us */}
          <div style={{ padding: "40px 20px", maxWidth: 680, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{ fontSize: 11, letterSpacing: 4, color: "#e8a020", textTransform: "uppercase", marginBottom: 8 }}>Why Harrison Diesel</div>
              <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: 1 }}>Serious Trucks. Serious Work.</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { icon: "🎯", title: "Custom Built", body: "Every tune is built for your specific truck — not a generic file." },
                { icon: "🚛", title: "All 3 Platforms", body: "Ford Powerstroke, Chevy Duramax, Ram Cummins." },
                { icon: "📲", title: "Remote Service", body: "Order online, receive your tune file anywhere in the country." },
                { icon: "🔧", title: "Lifetime Support", body: "We stand behind every tune with free revisions for life." },
              ].map((item, i) => (
                <div key={i} style={{
                  background: "#111",
                  border: "1px solid #1e1e1e",
                  borderRadius: 4,
                  padding: "18px 14px"
                }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4, color: "#e8a020" }}>{item.title}</div>
                  <div style={{ fontSize: 13, color: "#777", lineHeight: 1.5 }}>{item.body}</div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div style={{ padding: "20px 20px 60px", maxWidth: 680, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 11, letterSpacing: 4, color: "#e8a020", textTransform: "uppercase", marginBottom: 8 }}>FAQ</div>
              <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Common Questions</h2>
            </div>
            {faqs.map((faq, i) => (
              <div key={i} style={{
                background: "#111",
                border: "1px solid #1e1e1e",
                borderRadius: 4,
                marginBottom: 8,
                overflow: "hidden"
              }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{
                  width: "100%", background: "none", border: "none",
                  padding: "16px", textAlign: "left", cursor: "pointer",
                  display: "flex", justifyContent: "space-between", alignItems: "center"
                }}>
                  <span style={{ color: "#f0f0f0", fontWeight: 700, fontSize: 14 }}>{faq.q}</span>
                  <span style={{ color: "#e8a020", fontSize: 18, flexShrink: 0 }}>{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && (
                  <div style={{ padding: "0 16px 16px", color: "#888", fontSize: 13, lineHeight: 1.7 }}>{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TUNES PAGE */}
      {page === "tunes" && (
        <div style={{ padding: "32px 16px 60px", maxWidth: 680, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ fontSize: 11, letterSpacing: 4, color: "#e8a020", textTransform: "uppercase", marginBottom: 8 }}>Remote Tune Store</div>
            <h2 style={{ margin: "0 0 8px", fontSize: 32, fontWeight: 900, letterSpacing: 1 }}>Custom Tune Packages</h2>
            <p style={{ color: "#777", fontSize: 14, margin: 0 }}>Select your platform below. All tunes are custom built for your specific truck.</p>
          </div>

          {tunes.map((tune) => (
            <div key={tune.id} style={{
              background: "#111",
              border: selected === tune.id ? "2px solid #e8a020" : "1px solid #1e1e1e",
              borderRadius: 4,
              marginBottom: 16,
              overflow: "hidden",
              cursor: "pointer",
              transition: "border 0.15s"
            }} onClick={() => setSelected(selected === tune.id ? null : tune.id)}>
              {/* Card Header */}
              <div style={{ padding: "18px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 28 }}>{tune.logo}</span>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                      <span style={{ fontWeight: 900, fontSize: 20, letterSpacing: 1 }}>{tune.make} {tune.model}</span>
                      <span style={{
                        background: tune.badgeColor, color: tune.badgeColor === "#e8a020" ? "#000" : "#fff",
                        fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 2, letterSpacing: 1
                      }}>{tune.badge}</span>
                    </div>
                    <div style={{ color: "#666", fontSize: 13 }}>From ${Math.min(...tune.tiers.map(t => t.price))} — tap to see pricing</div>
                  </div>
                </div>
                <div style={{ color: "#e8a020", fontSize: 22 }}>{selected === tune.id ? "▲" : "▼"}</div>
              </div>

              {/* Expanded */}
              {selected === tune.id && (
                <div style={{ borderTop: "1px solid #1e1e1e" }}>
                  <div style={{ padding: "16px" }}>
                    <p style={{ color: "#aaa", fontSize: 14, lineHeight: 1.7, margin: "0 0 16px" }}>{tune.description}</p>

                    {/* Pricing Tiers */}
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 11, letterSpacing: 2, color: "#e8a020", textTransform: "uppercase", marginBottom: 10 }}>Pricing by Year</div>
                      {tune.tiers.map((tier, ti) => (
                        <div key={ti} style={{
                          background: "#1a1a1a", border: "1px solid #2a2a2a",
                          borderRadius: 4, padding: "12px 14px", marginBottom: 8,
                          display: "flex", justifyContent: "space-between", alignItems: "center"
                        }}>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 15, color: "#f0f0f0", marginBottom: 4 }}>{tier.years}</div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                              {tier.engines.map((eng, ei) => (
                                <span key={ei} style={{
                                  background: "#222", border: "1px solid #333",
                                  color: "#999", fontSize: 11, padding: "2px 8px", borderRadius: 2
                                }}>{eng}</span>
                              ))}
                            </div>
                          </div>
                          <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 12 }}>
                            <div style={{ fontSize: 22, fontWeight: 900, color: "#e8a020" }}>${tier.price}</div>
                            <div style={{ fontSize: 10, color: "#555" }}>custom tune</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 11, letterSpacing: 2, color: "#e8a020", textTransform: "uppercase", marginBottom: 8 }}>What's Included</div>
                      {tune.includes.map((item, i) => (
                        <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "flex-start" }}>
                          <span style={{ color: "#e8a020", flexShrink: 0 }}>✓</span>
                          <span style={{ fontSize: 13, color: "#ccc" }}>{item}</span>
                        </div>
                      ))}
                    </div>

                    <a href={`mailto:harrisonDieselServices@gmail.com?subject=Custom Tune Request - ${tune.make} ${tune.model}&body=Hi, I'd like to order a custom tune for my ${tune.make} ${tune.model}. Here are my details:%0A%0AYear:%0AEngine:%0AMods:%0AGoals:`}
                      style={{
                        display: "block", textAlign: "center",
                        background: "#e8a020", color: "#000",
                        padding: "14px", fontSize: 13, fontWeight: 800,
                        letterSpacing: 2, textTransform: "uppercase",
                        textDecoration: "none", borderRadius: 2
                      }}>
                      Order This Tune — ${tune.price}
                    </a>
                    <div style={{ textAlign: "center", marginTop: 8, fontSize: 12, color: "#555" }}>
                      Or call/text (817) 965-3480
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          <div style={{
            background: "#111", border: "1px solid #1e1e1e",
            borderRadius: 4, padding: "20px 16px", textAlign: "center", marginTop: 8
          }}>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Not sure what you need?</div>
            <div style={{ color: "#777", fontSize: 14, marginBottom: 14 }}>Text or call us and we'll figure out exactly what your truck needs.</div>
            <a href="tel:8179653480" style={{
              display: "inline-block", background: "#e8a020", color: "#000",
              padding: "12px 28px", fontSize: 13, fontWeight: 800,
              letterSpacing: 2, textTransform: "uppercase", textDecoration: "none", borderRadius: 2
            }}>Call (817) 965-3480</a>
          </div>
        </div>
      )}

      {/* CONTACT PAGE */}
      {page === "contact" && (
        <div style={{ padding: "32px 16px 60px", maxWidth: 580, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontSize: 11, letterSpacing: 4, color: "#e8a020", textTransform: "uppercase", marginBottom: 8 }}>Get In Touch</div>
            <h2 style={{ margin: "0 0 8px", fontSize: 32, fontWeight: 900 }}>Contact Harrison Diesel</h2>
            <p style={{ color: "#777", fontSize: 14, margin: 0 }}>Call, text, or DM us — we respond fast.</p>
          </div>

          {[
            { icon: "📞", label: "Phone / Text", value: "(817) 965-3480", href: "tel:8179653480" },
            { icon: "📍", label: "Location", value: "6815 Rendon Bloodworth Rd\nFort Worth, TX", href: "https://maps.google.com/?q=6815+Rendon+Bloodworth+Rd+Fort+Worth+TX" },
            { icon: "📸", label: "Instagram", value: "@HarrisonDieselServices", href: "#" },
            { icon: "👥", label: "Facebook", value: "Harrison Diesel Services", href: "#" },
            { icon: "🎵", label: "TikTok", value: "@HarrisonDiesel", href: "#" },
          ].map((item, i) => (
            <a key={i} href={item.href} style={{
              display: "flex", alignItems: "flex-start", gap: 16,
              background: "#111", border: "1px solid #1e1e1e",
              borderRadius: 4, padding: "18px 16px", marginBottom: 10,
              textDecoration: "none", color: "inherit"
            }}>
              <span style={{ fontSize: 24, flexShrink: 0 }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: 11, letterSpacing: 2, color: "#e8a020", textTransform: "uppercase", marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontSize: 15, fontWeight: 700, whiteSpace: "pre-line" }}>{item.value}</div>
              </div>
            </a>
          ))}

          <div style={{
            background: "linear-gradient(135deg, #141008, #111)",
            border: "1px solid #2a2018",
            borderRadius: 4, padding: "20px 16px", textAlign: "center", marginTop: 16
          }}>
            <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 6, color: "#e8a020" }}>Ready to order a tune?</div>
            <div style={{ color: "#777", fontSize: 13, marginBottom: 14 }}>Tap below and we'll get your truck sorted.</div>
            <button onClick={() => setPage("tunes")} style={{
              background: "#e8a020", color: "#000", border: "none",
              padding: "12px 28px", fontSize: 13, fontWeight: 800,
              letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", borderRadius: 2
            }}>Shop Tunes</button>
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{
        borderTop: "1px solid #1a1a1a", padding: "20px",
        textAlign: "center", color: "#444", fontSize: 12
      }}>
        © 2026 Harrison Diesel Services — Fort Worth, TX · (817) 965-3480
      </div>
    </div>
  );
}
