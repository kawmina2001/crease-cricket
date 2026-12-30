import { createFileRoute, Link } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { Check, Star, BadgeCheck, ShieldCheck, Award, FileCheck2, UserCheck, Printer } from 'lucide-react';
import { products, images, head, money, gearGuides, reviews, sizeRecommendations, partnerCircuits } from '@/data/cricket';
import { Page, Arrow, ProductCard, SectionTitle, Benefits } from '@/components/store';
import { Promo, StoryCards, TournamentCards } from '@/components/editorial';

export const Route = createFileRoute('/')({
  component: Home,
  head: () =>
    head(
      'Play bold. Own the game.',
      'Premium cricket equipment, complete cricket kits and unforgettable cricket experiences. All in one place.',
    ),
});

function Home() {
  const [selectedKitIndex, setSelectedKitIndex] = useState(1);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(3);
  const [inquirySent, setInquirySent] = useState(false);
  const [schoolName, setSchoolName] = useState('');
  const [contactName, setContactName] = useState('');
  const [squadGroup, setSquadGroup] = useState('U-19 / 1st XI');
  const [equipmentNotes, setEquipmentNotes] = useState('');

  const kits = products.filter((p) => p.includes);
  const activeKit = kits[selectedKitIndex] ?? kits[0]!;
  const activeSizing = sizeRecommendations[selectedSizeIdx] ?? sizeRecommendations[0]!;
  const offers = products.filter((p) => p.original > p.price);

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
  };

  return (
    <Page>
      <section className="hero">
        <img
          className="hero-image"
          src={images.player}
          alt="Cricketer playing a powerful cover drive in a stadium"
          width={1792}
          height={1008}
          fetchPriority="high"
        />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <span className="eyebrow">
            <span className="tiny-square" /> MADE FOR YOUR NEXT INNINGS
          </span>
          <h1>
            <em>PLAY BOLD.</em>
            <br />
            GEAR UP.
            <br />
            <span className="outline-text">OWN THE GAME.</span>
          </h1>
          <p>
            Everything a cricketer needs. Premium equipment,
            <br className="desktop-break" /> complete kits and unforgettable cricket experiences.
            <br className="desktop-break" /> All in one place.
          </p>
          <div className="hero-buttons">
            <Link to="/shop" className="button dark-button">
              SHOP NOW{' '}
              <span className="round">
                <Arrow />
              </span>
            </Link>
            <Link to="/tournaments" className="text-button">
              EXPLORE TOURNAMENTS <Arrow />
            </Link>
            <a href="#school-inquiry" className="text-button">
              SCHOOL COUNCIL INQUIRY <Arrow />
            </a>
          </div>
        </div>
        <span className="hero-annotation">
          THE GAME DOESN’T WAIT.
          <br />
          NEITHER SHOULD YOU.
          <br />
          <b>COLLECTION / 2027</b>
        </span>
        <div className="hero-bottom">
          <span>FOR THE LOVE OF THE GAME.</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="section arrivals">
        <SectionTitle
          first="NEW"
          second="ARRIVALS."
          description="Fresh gear. A fresh innings. Built for players who bring something different."
        >
          <Link to="/shop" className="text-button">
            VIEW ALL EQUIPMENT <Arrow />
          </Link>
        </SectionTitle>
        <div className="arrival-grid">
          {products.slice(0, 3).map((p) => (
            <ProductCard key={p.id} product={p} large />
          ))}
        </div>
        <div className="section-signoff">
          <span>
            Selected for the game.
            <br />
            <b className="signature">The Crease Edit</b>
          </span>
          <span>01 — 03 / THE NEW COLLECTION</span>
        </div>
      </section>

      <section className="section offers-section" id="offers">
        <SectionTitle
          first="SEASONAL"
          second="OFFERS."
          description="Limited-time savings on match-day willow, protective pads, and team bundles."
        >
          <a href="#school-inquiry" className="text-button">
            SCHOOL BULK DEALS <Arrow />
          </a>
        </SectionTitle>
        <div className="offers-grid">
          {offers.slice(0, 4).map((p) => {
            const savings = p.original - p.price;
            return (
              <article className="offer-card" key={p.id}>
                <Link className="product-image" to="/shop/$id" params={{ id: p.id }}>
                  <img src={p.image} alt={p.name} width={500} height={500} loading="lazy" />
                  <span className="badge">SAVE {money(savings)}</span>
                </Link>
                <div className="offer-body">
                  <span className="eyebrow">{p.category.toUpperCase()}</span>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <div className="offer-price">
                    <strong>{money(p.price)}</strong>
                    <del>{money(p.original)}</del>
                  </div>
                  <Link className="button dark-button wide" to="/shop/$id" params={{ id: p.id }}>
                    CLAIM OFFER <Arrow />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <Promo />

      <section className="section gear-guide-section" id="gear-guide">
        <SectionTitle
          first="KNOW YOUR"
          second="PROTECTION."
          description="Simple guide to what a cricketer wears, what each item protects, and where to get it."
        />
        <div className="gear-guide-stack">
          <div className="gear-guide-row">
            <div className="gear-guide-copy">
              <span className="eyebrow">{gearGuides.batter.label.toUpperCase()}</span>
              <h3>{gearGuides.batter.title}</h3>
              <p className="gear-guide-subtitle">{gearGuides.batter.subtitle}</p>
              <ul className="gear-simple-list">
                {gearGuides.batter.items.map((item) => {
                  const product = products.find((p) => p.id === item.productId);
                  return (
                    <li key={item.name}>
                      <div>
                        <strong>{item.name}</strong>
                        <span className="gear-protects">Protects: {item.protects}</span>
                        <p>{item.detail}</p>
                      </div>
                      {product && (
                        <Link className="text-button" to="/shop/$id" params={{ id: product.id }}>
                          {money(product.price)} <Arrow />
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="gear-guide-photo">
              <img
                src={gearGuides.batter.image}
                alt="Batter and fielder complete match-day equipment guide"
                width={900}
                height={1100}
                loading="lazy"
              />
            </div>
          </div>

          <div className="gear-guide-row reverse">
            <div className="gear-guide-photo">
              <img
                src={gearGuides.keeper.image}
                alt="Wicket-keeper complete match-day equipment guide"
                width={900}
                height={1100}
                loading="lazy"
              />
            </div>
            <div className="gear-guide-copy">
              <span className="eyebrow">{gearGuides.keeper.label.toUpperCase()}</span>
              <h3>{gearGuides.keeper.title}</h3>
              <p className="gear-guide-subtitle">{gearGuides.keeper.subtitle}</p>
              <ul className="gear-simple-list">
                {gearGuides.keeper.items.map((item) => {
                  const product = products.find((p) => p.id === item.productId);
                  return (
                    <li key={item.name}>
                      <div>
                        <strong>{item.name}</strong>
                        <span className="gear-protects">Protects: {item.protects}</span>
                        <p>{item.detail}</p>
                      </div>
                      {product && (
                        <Link className="text-button" to="/shop/$id" params={{ id: product.id }}>
                          {money(product.price)} <Arrow />
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="size-finder">
          <div className="size-finder-head">
            <div>
              <span className="eyebrow">
                <UserCheck size={15} /> BAT KNOCKING-IN &amp; SIZING FINDER
              </span>
              <h3>PICK YOUR EXACT SIZE BY PLAYER HEIGHT.</h3>
            </div>
            <Link className="text-button" to="/shop" search={{ category: 'Cricket Bats' }}>
              SHOP CRICKET BATS <Arrow />
            </Link>
          </div>
          <div className="size-height-grid" role="tablist" aria-label="Player height selector">
            {sizeRecommendations.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={selectedSizeIdx === idx}
                className={selectedSizeIdx === idx ? 'size-step-card active' : 'size-step-card'}
                onClick={() => setSelectedSizeIdx(idx)}
              >
                <span className="size-step-num">0{idx + 1}</span>
                <strong>{s.height}</strong>
                <span className="size-step-age">{s.age}</span>
              </button>
            ))}
          </div>
          <div className="size-finder-result">
            <div>
              <span>RECOMMENDED BAT</span>
              <strong>{activeSizing.batSize}</strong>
            </div>
            <div>
              <span>BATTING PADS</span>
              <strong>{activeSizing.padSize}</strong>
            </div>
            <div>
              <span>BATTING GLOVES</span>
              <strong>{activeSizing.gloveSize}</strong>
            </div>
            <div className="size-tip">
              <span>KNOCKING-IN CARE TIP</span>
              <p>{activeSizing.knockingTip}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section essentials">
        <SectionTitle
          first="EVERY INNINGS."
          second="ESSENTIALS."
          description="Reliable gear. Uncompromising quality. The things you reach for, game after game."
        />
        <div className="product-grid">
          {[products[3]!, products[4]!, products[5]!, products[6]!].map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="center-action">
          <Link className="button pill-button" to="/shop">
            DISCOVER YOUR GEAR{' '}
            <span className="round">
              <Arrow />
            </span>
          </Link>
        </div>
      </section>

      <Benefits />

      <section className="section kit-feature">
        <div className="kit-feature-gallery">
          <div className="kit-feature-image">
            <img
              src={activeKit.image}
              alt={activeKit.name}
              width={1344}
              height={756}
              loading="lazy"
            />
            <span className="badge">{activeKit.badge}</span>
          </div>
          <div className="kit-thumb-row">
            {kits.map((k, idx) => (
              <button
                key={k.id}
                type="button"
                className={idx === selectedKitIndex ? 'kit-thumb active' : 'kit-thumb'}
                onClick={() => setSelectedKitIndex(idx)}
              >
                <img src={k.image} alt={k.name} width={200} height={140} loading="lazy" />
                <span>{k.name}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="kit-feature-copy">
          <span className="eyebrow">COMPLETE CRICKET KITS</span>
          <h2>
            EVERYTHING
            <br />
            YOU NEED.
            <br />
            <em>ONE COMPLETE KIT.</em>
          </h2>
          <p>{activeKit.description}</p>
          <div className="kit-price">
            <span>{activeKit.name.toUpperCase()}</span>
            <strong>{money(activeKit.price)}</strong>
            <small>
              Individual total {money(activeKit.original)} · SAVE{' '}
              {money(activeKit.original - activeKit.price)}
            </small>
          </div>
          <div className="hero-buttons">
            <Link className="button dark-button" to="/collections">
              FIND YOUR COMPLETE KIT <Arrow />
            </Link>
            <Link className="text-button" to="/shop/$id" params={{ id: activeKit.id }}>
              VIEW {activeKit.name.toUpperCase()} <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section trust-section" id="authenticity">
        <SectionTitle
          first="100% ORIGINAL."
          second="GENUINE GEAR."
          description="Every bat, helmet, pad, and kit is sourced directly from verified manufacturers—never replicas or factory seconds."
        >
          <Link to="/support" className="text-button">
            WARRANTY &amp; CARE POLICY <Arrow />
          </Link>
        </SectionTitle>
        <div className="trust-grid">
          <article className="trust-card">
            <span className="trust-icon" aria-hidden="true">
              <BadgeCheck size={22} />
            </span>
            <span className="eyebrow">01 / AUTHENTIC WILLOW</span>
            <h3>ORIGINAL GRADE GUARANTEE</h3>
            <p>
              Verified English &amp; Kashmir willow with natural grain inspection, balanced pickup,
              and zero counterfeit stock.
            </p>
          </article>
          <article className="trust-card">
            <span className="trust-icon" aria-hidden="true">
              <ShieldCheck size={22} />
            </span>
            <span className="eyebrow">02 / SAFETY CERTIFIED</span>
            <h3>MATCH-STANDARD PROTECTION</h3>
            <p>
              Helmets, batting pads, and keeping gloves built to school and club impact safety
              standards for confident play.
            </p>
          </article>
          <article className="trust-card">
            <span className="trust-icon" aria-hidden="true">
              <FileCheck2 size={22} />
            </span>
            <span className="eyebrow">03 / PRE-DISPATCH CHECK</span>
            <h3>INSPECTED BEFORE DELIVERY</h3>
            <p>
              Every bat weight, seam, strap, and zipper is checked before dispatch—with official
              invoices for school sports councils.
            </p>
          </article>
          <article className="trust-card">
            <span className="trust-icon" aria-hidden="true">
              <Award size={22} />
            </span>
            <span className="eyebrow">04 / SCHOOL &amp; CLUB TRUSTED</span>
            <h3>7-DAY EXCHANGE &amp; SUPPORT</h3>
            <p>
              Hassle-free size exchanges on unused gear and dedicated sizing support for youth,
              harrow, and adult squads.
            </p>
          </article>
        </div>
        <div className="partner-strip" aria-label="School and club cricket circuits">
          <span className="eyebrow">SUPPLIED TO SRI LANKAN CIRCUITS</span>
          <div className="partner-list">
            {partnerCircuits.map((circuit) => (
              <span key={circuit}>{circuit}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section school-inquiry-section" id="school-inquiry">
        <div className="school-inquiry-grid">
          <div className="school-inquiry-copy">
            <span className="eyebrow">FOR SCHOOL SPORTS COUNCILS &amp; COACHES</span>
            <h2>
              SCHOOL TEAM
              <br />
              <em>BULK INQUIRIES.</em>
            </h2>
            <p>
              Most of our orders come from school sports councils preparing for the season. Request
              an official school quotation for Under-13, Under-15, Under-19, or 1st XI squads with
              volume pricing and islandwide delivery.
            </p>
            <ul className="school-perks">
              <li>✓ Official school council quotation &amp; invoice support</li>
              <li>✓ Up to 15% team bundle discount on bulk orders</li>
              <li>✓ Custom sizing across Youth, Harrow &amp; Short Handle</li>
              <li>✓ Dedicated sports council coordinator</li>
            </ul>
          </div>
          <div className="school-inquiry-card">
            {inquirySent ? (
              <div className="inquiry-success">
                <span className="round">
                  <Check size={16} />
                </span>
                <h3>DEMO QUOTATION READY</h3>
                <p>
                  <strong>{schoolName || 'School Sports Council'}</strong> ({squadGroup}) —
                  Prepared for {contactName || 'Master-in-Charge'}.
                </p>
                {equipmentNotes && (
                  <p className="demo-note">
                    <strong>Requested Items:</strong> {equipmentNotes}
                  </p>
                )}
                <div className="hero-buttons">
                  <button
                    type="button"
                    className="button dark-button"
                    onClick={() => window.print()}
                  >
                    <Printer size={15} /> PRINT / SAVE QUOTATION PDF
                  </button>
                  <button
                    type="button"
                    className="button pill-button"
                    onClick={() => setInquirySent(false)}
                  >
                    SEND ANOTHER INQUIRY
                  </button>
                </div>
              </div>
            ) : (
              <form className="demo-form" onSubmit={handleInquirySubmit}>
                <h3>REQUEST SCHOOL QUOTATION</h3>
                <div className="form-grid">
                  <label>
                    School / College Name
                    <input
                      className="field"
                      type="text"
                      required
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="e.g. Royal College Sports Council"
                    />
                  </label>
                  <label>
                    Contact Person (MIC / Coach)
                    <input
                      className="field"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full name"
                    />
                  </label>
                </div>
                <div className="form-grid">
                  <label>
                    Phone or WhatsApp
                    <input className="field" type="tel" required placeholder="+94 77 000 0000" />
                  </label>
                  <label>
                    Squad / Age Group
                    <select
                      className="field"
                      value={squadGroup}
                      onChange={(e) => setSquadGroup(e.target.value)}
                    >
                      <option>U-13 / Junior Academy</option>
                      <option>U-15 Squad</option>
                      <option>U-17 Squad</option>
                      <option>U-19 / 1st XI</option>
                      <option>Full School Cricket Program</option>
                    </select>
                  </label>
                </div>
                <label>
                  Equipment &amp; Estimated Quantity
                  <textarea
                    className="field"
                    required
                    value={equipmentNotes}
                    onChange={(e) => setEquipmentNotes(e.target.value)}
                    placeholder="e.g. 12x Club Player Kits, 6x Pro Willow Bats, 24x Match Leather Balls"
                  />
                </label>
                <div className="hero-buttons">
                  <button type="submit" className="button dark-button">
                    SUBMIT SCHOOL INQUIRY <Arrow />
                  </button>
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => window.print()}
                  >
                    <Printer size={14} /> PRINT QUOTATION FORM
                  </button>
                </div>
                <small className="demo-note">
                  Demo mode: inquiries are simulated locally and no real order is placed.
                </small>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="section reviews-section" id="reviews">
        <SectionTitle
          first="TRUSTED BY"
          second="SCHOOLS &amp; PLAYERS."
          description="Feedback from school sports councils, captains, and club cricketers across Sri Lanka."
        />
        <div className="reviews-grid">
          {reviews.map((rev) => (
            <article className="review-card" key={rev.id}>
              <div className="review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                {Array.from({ length: rev.rating }).map((_, idx) => (
                  <Star key={idx} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="review-quote">“{rev.quote}”</p>
              <div className="review-author">
                <strong>{rev.name}</strong>
                <span>{rev.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section tournament-section">
        <SectionTitle
          first="MORE THAN"
          second="JUST A GAME."
          description="Your team. Your next challenge. Your moment to make a mark."
        >
          <Link className="text-button" to="/tournaments">
            EXPLORE TOURNAMENTS <Arrow />
          </Link>
        </SectionTitle>
        <TournamentCards />
      </section>

      <section className="section stories-section">
        <SectionTitle
          first="STORIES FROM"
          second="THE CREASE."
          description="The people, the passion and the moments that make cricket more than a sport."
        />
        <StoryCards />
      </section>
    </Page>
  );
}

