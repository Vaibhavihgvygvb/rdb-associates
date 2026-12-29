import { useRef, useState } from "react";
import Reveal from "@/components/motion/Reveal";
import Modal from "@/components/site/Modal";

const items = [
  { n: "01", t: "Courtroom Advocacy", d: "Oral argument, cross-examination and appellate presentation crafted from first principles.",
    detail: "Courtroom advocacy is the cornerstone of legal practice at RDB Associates. Ramandeep Bawa brings over fifteen years of experience in oral argument, cross-examination, and appellate presentation before the High Court of Delhi, District Courts, and tribunals across India. Every submission is crafted from first principles — built on a deep understanding of the facts, the law, and the judicial temperament. The chambers approach each appearance with meticulous preparation, from structuring oral submissions to anticipating judicial queries and adapting argument in real time." },
  { n: "02", t: "Trial Strategy", d: "Case theory, witness sequencing and evidentiary architecture from filing through decree.",
    detail: "A well-conceived trial strategy can determine the outcome before a single witness takes the stand. RDB Associates develops comprehensive case theories that integrate factual narratives with legal frameworks, then builds an evidentiary architecture designed to persuade. Services include witness identification and sequencing, exhibit management, opening statement strategy, cross-examination planning, and closing argument construction. Ramandeep Bawa personally oversees every strategic decision, ensuring coherence between pleading, proof, and persuasion at every stage of trial." },
  { n: "03", t: "Legal Drafting", d: "Pleadings, petitions, applications and written submissions with surgical precision.",
    detail: "In litigation, the written word is the first and most enduring impression. RDB Associates produces pleadings, petitions, interlocutory applications, written submissions, and legal opinions marked by clarity, precision, and persuasive force. Every document is drafted with an eye toward the arguments it must support and the opponent it must counter. The chambers follow a rigorous internal review process — each draft is checked for legal accuracy, factual completeness, and strategic alignment before it leaves the office." },
  { n: "04", t: "Litigation Management", d: "Coordinated handling of multi-forum matters with disciplined timelines and reporting.",
    detail: "Modern disputes rarely confine themselves to a single forum. RDB Associates provides coordinated litigation management for clients facing proceedings across multiple courts, tribunals, and quasi-judicial bodies simultaneously. The chambers maintain disciplined timelines, systematic case tracking, and regular client reporting to ensure that no deadline is missed and no strategic opportunity overlooked. This structured approach allows clients to focus on their business while the chambers manage the procedural complexity." },
  { n: "05", t: "Legal Research", d: "Deep doctrinal and case-law analysis translated into actionable advocacy.",
    detail: "Sound legal research is the foundation upon which every successful case is built. RDB Associates conducts deep doctrinal and case-law analysis across a wide range of legal fields — from commercial law and civil procedure to medical jurisprudence and information technology law. Research outputs are translated directly into actionable advocacy: persuasive citations for written submissions, distinguishing arguments for oral hearings, and strategic assessments that inform case theory and settlement decisions alike." },
  { n: "06", t: "Dispute Resolution", d: "Mediation, arbitration and settlement — resolving disputes efficiently and confidentially.",
    detail: "Not every dispute requires a judicial determination. RDB Associates offers comprehensive dispute resolution services including institutional and ad-hoc arbitration, mediation, conciliation, and structured settlement negotiations. Ramandeep Bawa holds advanced qualifications in alternative dispute resolution and brings a pragmatic, solution-oriented approach to every negotiation. The chambers advise clients on the optimal dispute resolution mechanism for their circumstances — balancing cost, time, confidentiality, and the preservation of commercial relationships." },
  { n: "07", t: "Criminal Litigation", d: "Criminal complaints, bail applications, defence and trial proceedings before criminal courts.",
    detail: "Criminal litigation covers representation in criminal complaints, bail and anticipatory bail applications, defence during trial, and appellate proceedings before the Sessions Court, High Court and Supreme Court. Ramandeep Bawa appears for the accused in offences under the Bharatiya Nyaya Sanhita, 2023, and allied special and local laws, handling everything from pre-arrest advice and bail hearings to cross-examination and final arguments at trial. The chambers approach every criminal brief with meticulous preparation, careful evidence management, and a clear case strategy from the first appearance to judgment." },
  { n: "08", t: "Matrimonial Law", d: "Divorce, maintenance, custody, matrimonial disputes and family court proceedings.",
    detail: "Matrimonial law covers the full range of family disputes including divorce, judicial separation, restitution of conjugal rights, maintenance and alimony, child custody, and guardianship. The chambers appear before Family Courts and District Courts in matrimonial matters, advising clients on settlement, drafting petitions and written statements, and conducting contested proceedings where an amicable resolution is not possible. Every matter is handled with the sensitivity that family disputes require, balanced with firm advocacy where the client's rights are at stake." },
  { n: "09", t: "Legal Adoption", d: "Adoption procedures, guardianship and family court representation for adoptive parents.",
    detail: "Legal adoption requires strict compliance with the Hindu Adoption and Maintenance Act, 1956 and the Juvenile Justice (Care and Protection of Children) Act, 2015, including the procedures laid down under the Adoption Regulations, 2017. The chambers advise prospective adoptive parents on eligibility, documentation, consent requirements, and the filing of adoption petitions before the appropriate court. Where guardianship or wardship is the more appropriate route, the chambers represent clients in guardianship proceedings under the Guardians and Wards Act, 1890, ensuring the child's welfare remains the paramount consideration throughout." },
  { n: "10", t: "Intellectual Property (IP)", d: "Trade mark registration, patent filing, copyright protection and IP enforcement.",
    detail: "The intellectual property practice covers the three principal forms of IP protection: trade marks, patents and copyright. The chambers assist clients with trade mark registration, classification searches, opposition and rectification proceedings under the Trade Marks Act, 1999; patent filing, specification drafting and prosecution under the Patents Act, 1970; and copyright registration, assignment and infringement matters under the Copyright Act, 1957. Where IP rights are infringed, the chambers provide enforcement advice and representation, including cease-and-demand correspondence and litigation where necessary." },
  { n: "11", t: "Medical Legal", d: "Medical negligence, healthcare compliance, medicolegal advisory and consumer forum matters.",
    detail: "Medical legal practice sits at the intersection of healthcare and the law. The chambers advise healthcare providers, institutions and patients on professional negligence claims, informed consent disputes, patient rights, and regulatory compliance under the Clinical Establishments Act. Where a complaint reaches a Consumer Disputes Redressal Commission or a criminal forum, the chambers provide representation grounded in an understanding of both medical standards and legal procedure. The work also covers hospital documentation policies, consent form review, and proactive risk management for healthcare clients." },
  { n: "12", t: "Living Will Strategy", d: "Advance medical directives, living wills, estate planning and end-of-life legal planning.",
    detail: "A living will — or advance medical directive — records a person's wishes about medical treatment in the event they become unable to communicate those wishes themselves. The chambers advise clients on the legal validity of living wills, their drafting and execution, and their relationship with the law on euthanasia and the right to refuse treatment as recognised by the Supreme Court of India. The practice also covers related end-of-life planning, including powers of attorney, healthcare proxies, and testamentary instruments, so that a client's wishes are documented and enforceable when they matter most." },
];

export default function Expertise() {
  const [selected, setSelected] = useState(null);

  // The overlay animates out after `selected` is cleared, so it still needs
  // the last selection to render against for the length of the exit.
  const lastShown = useRef(null);
  if (selected) lastShown.current = selected;
  const shown = selected ?? lastShown.current;

  return (
    <Reveal asChild>
      <section id="expertise" data-testid="expertise-section" className="relative section-y bg-cream">
        <div className="shell">
          <div className="max-w-3xl mb-16">
            <div className="eyebrow">
              <span className="eyebrow-label">Areas of Expertise</span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.05]">
              A method for <span className="italic text-brown">every stage</span> of a matter.
            </h1>
          </div>

          {/* The cell rules are drawn by the grid, not by each cell.
              They used to be per-item Tailwind classes computed from `idx % 3`
              while the grid is `md:grid-cols-2 lg:grid-cols-3` — so between
              768px and 1023px the arithmetic was reading against the wrong
              column count and items 1 and 3 drew a `border-r` on the grid's
              outer right edge, with the bottom row's suppression equally out of
              step.

              Now every cell draws the same two rules and the wrapper clips the
              trailing ones off the outer edges, which is column-count agnostic
              and cannot drift. The clip has to be a *parent* of the grid:
              `overflow-hidden` on the grid clips to the grid's own box, and the
              trailing rules sit exactly on that edge. */}
          <div className="overflow-hidden border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 -mr-px -mb-px">
            {items.map((it) => (
              <button key={it.n} type="button" onClick={() => setSelected(it)}
                data-testid={`expertise-item-${it.n}`}
                aria-haspopup="dialog"
                /* flex flex-col for the same reason as the practice cards: a
                   stretched <button> centres its content, so cell 3's number
                   sat 11px below cells 1 and 2 in the same row. */
                className="flex flex-col p-8 border-r border-b border-border hover:bg-white transition-colors duration-500 text-left cursor-pointer">
                <div className="text-brown font-serif text-3xl mb-4 tnum">{it.n}</div>
                <h2 className="font-serif text-2xl text-ink mb-3">{it.t}</h2>
                <p className="text-ink/70 text-sm leading-relaxed">{it.d}</p>
              </button>
            ))}
            </div>
          </div>
        </div>

        <Modal open={Boolean(selected)} onClose={() => setSelected(null)}>
          {({ titleId }) =>
            shown && (
              <>
                <div className="text-brown font-serif text-3xl mb-4 tnum">{shown.n}</div>
                <h2 id={titleId} className="font-serif text-3xl md:text-4xl text-ink mb-6">{shown.t}</h2>
                <p className="text-ink/80 text-base md:text-lg leading-relaxed">{shown.detail}</p>
              </>
            )
          }
        </Modal>

      </section>
    </Reveal>
  );
}