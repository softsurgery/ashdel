import React from 'react'

export function AboutAndServices() {
  return (
    <>
      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <span className="kicker kicker-sky">ABOUT ASHDEL LLC</span>
            <h2>Dual-Hub Asset Strength &amp; Uncompromising Safety</h2>
            <p>
              Formed in Illinois on June 22, 2021 (EIN: 83-1389984), ASHDEL LLC bridges
              Midwest manufacturing corridors and Gulf Coast intermodal terminals with
              verified FMCSA compliance.
            </p>
          </div>

          <div className="three-col-grid">
            <div className="info-card top-navy">
              <h3>Midwest Headquarters</h3>
              <p>
                <strong>7229 W 153rd, Orland Park, IL 60462</strong>
              </p>
              <p>
                Central command for corporate administration, safety &amp; compliance,
                Chicagoland rail ramp drayage, and Midwest distribution center linehaul.
              </p>
            </div>

            <div className="info-card top-sky">
              <h3>Gulf Coast Terminal &amp; Yard</h3>
              <p>
                <strong>2507 Galveston Rd, Houston, TX 77017</strong>
              </p>
              <p>
                Full-service tractor/trailer staging yard serving Port Houston
                corridors, Texas industrial shippers, and Gulf-to-Midwest dedicated lanes.
              </p>
            </div>

            <div className="info-card top-emerald">
              <h3>Executive Leadership &amp; Governance</h3>
              <p>
                <strong>Fadel Almobayed — President (100% Owner)</strong>
              </p>
              <p>
                Direct Line: (708) 774-0447 &bull; Business Ops: (708) 949-1026 &bull;
                Business Dev: (708) 439-8493 &bull; Email: Ashdeltruckingllc@gmail.com
              </p>
            </div>
          </div>

          <div className="fleet-showcase-grid">
            <div className="fleet-photo-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/trucks.png"
                alt="ASHDEL LLC modern Class 8 fleet staged at distribution center"
              />
              <div className="fleet-photo-caption">
                <strong>Modern Class 8 Sleeper Fleet &amp; 53&apos; Dry Vans</strong>
                <span>
                  14 active tractors (4 Owned, 8 Leased, 2 Partner) &bull; +10 (30-day)
                  &amp; +15 (90-day) surge capacity
                </span>
              </div>
            </div>

            <div className="insurance-table-card">
              <h3>Compliance, Insurance &amp; Fleet Profile</h3>
              <table className="spec-table">
                <tbody>
                  <tr>
                    <td>Operating Authority</td>
                    <td>USDOT #3628487 | MC #1242182</td>
                  </tr>
                  <tr>
                    <td>SCAC / NAICS Codes</td>
                    <td>AKNN | 484110, 484121, 484122</td>
                  </tr>
                  <tr>
                    <td>FMCSA Safety Record</td>
                    <td>0% Crash Rating (Verified)</td>
                  </tr>
                  <tr>
                    <td>Primary Insurance Carrier</td>
                    <td>Great West Casualty Company</td>
                  </tr>
                  <tr>
                    <td>Auto &amp; General Liability</td>
                    <td>$1,000,000 Auto / $2,000,000 Aggregate</td>
                  </tr>
                  <tr>
                    <td>Motor Truck Cargo</td>
                    <td>$100,000 Standard ($200K+ Endorsable)</td>
                  </tr>
                  <tr>
                    <td>Trailer Interchange</td>
                    <td>$50,000 Active Coverage</td>
                  </tr>
                  <tr>
                    <td>Driver Credentials</td>
                    <td>23 CDL-A (12 TWIC, 6 H/X, 6 N/T)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section bg-slate">
        <div className="container">
          <div className="section-header">
            <span className="kicker kicker-amber">CORE FREIGHT SOLUTIONS</span>
            <h2>Engineered for Predictable, On-Time Supply Chains</h2>
            <p>
              Four asset-backed transportation pillars designed for enterprise retail,
              packaging, intermodal rail, and municipal supply chains.
            </p>
          </div>

          <div className="four-col-grid">
            <div className="service-card card-sky">
              <div className="card-tag">MODE 01</div>
              <h3>53&apos; Dry Van Full Truckload</h3>
              <p>
                48-state enclosed FTL for Retail, CPG, Big-Box Distribution Centers,
                Paper Rolls, Corrugated Packaging, and Forestry Products.
              </p>
            </div>

            <div className="service-card card-indigo">
              <div className="card-tag">MODE 02</div>
              <h3>Drop-and-Hook Trailer Pools</h3>
              <p>
                Pre-staged 53&apos; dry van pools, power-only trailer repositioning, and
                rapid dock turns backed by $50,000 Trailer Interchange coverage.
              </p>
            </div>

            <div className="service-card card-emerald">
              <div className="card-tag">MODE 03</div>
              <h3>Intermodal &amp; Rail Drayage</h3>
              <p>
                53&apos; domestic container drayage across Chicago and Houston rail ramps
                with active UIIA interchange credentials and 12 TWIC drivers.
              </p>
            </div>

            <div className="service-card card-amber">
              <div className="card-tag">MODE 04</div>
              <h3>Dedicated &amp; Partner 3PL</h3>
              <p>
                Dedicated contract fleets (2,500+ mi/wk floor), JIT milk runs, and
                liftgate delivery—plus partner 3PL dispatch (in-house Q3/Q4 2027).
              </p>
            </div>
          </div>

          <div className="roadmap-banner">
            <div>
              <strong>Transparent Scope &amp; Brokerage Roadmap:</strong>
              <p>
                ASHDEL LLC specializes strictly in enclosed dry van, intermodal
                container drayage, and liftgate freight (no refrigerated/cold-chain
                transport). Supplemental brokerage &amp; 3PL overflow is executed via
                vetted partners today ahead of our full in-house brokerage launch.
              </p>
            </div>
            <span className="roadmap-tag">In-House Brokerage: Q3 / Q4 2027</span>
          </div>
        </div>
      </section>
    </>
  )
}
