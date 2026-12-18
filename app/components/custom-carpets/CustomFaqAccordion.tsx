"use client";

import { useState } from "react";

const FAQS = [
  {
    id: "one",
    question: 'How do I measure an irregular ("Aada-Teda") curved room?',
    answer:
      "You do not need complex equipment. Draw a quick rough sketch on paper with wall lengths (in feet or inches), mark any pillars or curved areas, take a photo from your phone, and send it to our WhatsApp. Our team will verify the angles and prepare a loom template for you.",
  },
  {
    id: "two",
    question: "What carpet types can be made into custom shapes?",
    answer:
      "Hand-tufted New Zealand wool rugs, high-density shaggy carpets, machine-made wall-to-wall carpets, and even hand-knotted Kashmiri silk rugs can all be shaped to custom room layouts.",
  },
  {
    id: "three",
    question: "How long does custom weaving take from Bhadohi?",
    answer:
      "Hand-tufted custom rugs typically take between 2 to 3 weeks depending on size and pile complexity. Intricate hand-knotted silk carpets require 4 to 8 weeks. We share live progress photos from the Bhadohi looms while your piece is being woven.",
  },
  {
    id: "four",
    question: "Do you deliver custom carpets across India?",
    answer:
      "Yes! We ship all custom carpets directly from our Bhadohi facility across all major cities in India (Delhi NCR, Mumbai, Bengaluru, Hyderabad, Kolkata, Chennai, Lucknow, etc.) and worldwide, with heavy-duty waterproof export roll packaging.",
  },
];

export default function CustomFaqAccordion() {
  const [openId, setOpenId] = useState<string>("one");

  return (
    <div className="service-faq">
      <h3 className="faq-title">Frequently Asked Questions</h3>
      <div className="faq-accordion">
        <div className="accordion" id="accordionCustomCarpet">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button ${isOpen ? "" : "collapsed"}`}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : faq.id)}
                  >
                    {faq.question}
                  </button>
                </h2>
                <div
                  className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}
                >
                  <div className="accordion-body">{faq.answer}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
