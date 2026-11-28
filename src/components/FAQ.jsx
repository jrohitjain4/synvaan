import { useState } from 'react';

const faqs = [
  {
    q: 'What is Synvaan?',
    a: 'Synvaan brings practical HR software, staff expenses, and automated expense reimbursement together in one friendly platform. It helps growing teams look after employee records, time off, development, and expense claims without adding more admin.',
  },
  {
    q: 'How quickly does staff expense reimbursement work?',
    a: 'With an eligible connected payout partner such as Airwallex, Revolut, or Modulr, an approved staff expense claim can trigger automated expense reimbursement in seconds. The exact arrival time depends on the payment provider and receiving bank.',
  },
  {
    q: 'Can we use the HR software and Staff Expenses modules separately?',
    a: 'Yes. Start with the HR software or staff expenses tools your team needs today and add more as you grow. Synvaan is designed to work as one joined-up experience without forcing you into an all-or-nothing rollout.',
  },
  {
    q: 'How does Synvaan connect with Synvaan Accounts Payable?',
    a: 'Staff expenses and employee expense reimbursement claims flow into the same finance-ready ecosystem as supplier invoices and purchasing. Finance gets clearer spend visibility, cleaner records, and fewer disconnected handoffs.',
  },
  {
    q: 'Can Synvaan support our staff expense approval policies?',
    a: 'Yes. You can shape approval routes and staff expense rules around teams, roles, and spend levels, with AI checking receipts against your Rule Book before finance reviews them.',
  },
  {
    q: 'Is Synvaan HR software suitable for growing businesses?',
    a: 'That is exactly who it is built for. Synvaan replaces scattered HR spreadsheets and manual expense reimbursement runs with clear workflows that are easy for employees to adopt and simple for administrators to manage.',
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="HomePageNew_faqSection__POHhe HomePageNew_section___dLsA" id="faq">
      <div className="HomePageNew_shell__Q9l3Q HomePageNew_faqGrid__1li2W">
        <div className="HomePageNew_faqIntro__B0bh0">
          <p className="HomePageNew_eyebrow__jQgOh">Questions, answered</p>
          <h2>Everything you need to know about HR software &amp; staff expenses.</h2>
          <p>
            Still curious? We&apos;ll happily show you how Synvaan can fit the way your team
            manages HR, staff expenses, and expense reimbursement.
          </p>
          <a className="HomePageNew_button__ntAUI HomePageNew_buttonPrimary__td6Cc" href="mailto:contact@synvaan.com">
            <span>Book a demo</span>
            <svg aria-hidden="true" fill="none" height="19" viewBox="0 0 24 24" width="19" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </a>
        </div>

        <div className="HomePageNew_faqList__tc2QV">
          {faqs.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={i}
                className={`HomePageNew_faqItem__k5xgM ${isOpen ? 'HomePageNew_faqItemOpen__DmAJT' : ''}`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <i style={{ fontStyle: 'normal' }}>
                    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 24 24" width="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
                      {isOpen ? (
                        <path d="M5 12h14" />
                      ) : (
                        <path d="M12 5v14M5 12h14" />
                      )}
                    </svg>
                  </i>
                </button>
                {isOpen && (
                  <div className="HomePageNew_faqAnswer__d5mnM">
                    <p>{f.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
