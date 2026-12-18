"use client";

import { useState, type FormEvent } from "react";
import { getWhatsAppUrl } from "@/data/siteConfig";

export default function ContactForm() {
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      "Hello Bhadohi Carpet Centre, I have an inquiry:",
      `Name: ${fullname}`,
      `Phone/WhatsApp: ${phone}`,
      email ? `Email: ${email}` : null,
      specialty ? `Carpet Specialty: ${specialty}` : null,
      dimensions ? `Room Dimensions: ${dimensions}` : null,
      message ? `Details: ${message}` : null,
    ].filter(Boolean);

    const url = getWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const urgentWa = getWhatsAppUrl(
    "Hello Bhadohi Carpet Centre, I have an urgent carpet inquiry"
  );

  return (
    <div className="request-form-wrap">
      <form
        id="carpet_inquiry_form"
        className="form-horizontal"
        onSubmit={handleSubmit}
      >
        <div className="form-group row">
          <div className="col-md-6">
            <div className="form-item">
              <h4 className="form-title">Your Name *</h4>
              <input
                type="text"
                id="fullname"
                name="fullname"
                className="form-control"
                placeholder="Enter your full name"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-item">
              <h4 className="form-title">Phone / WhatsApp *</h4>
              <input
                type="text"
                id="phone"
                name="phone"
                className="form-control"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        <div className="form-group row">
          <div className="col-md-6">
            <div className="form-item">
              <h4 className="form-title">Email Address</h4>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="form-item">
              <h4 className="form-title">Carpet Specialty *</h4>
              <input
                type="text"
                id="specialty"
                name="specialty"
                className="form-control"
                placeholder="e.g. Kashmiri Silk, Custom Aada-Teda"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        <div className="form-group row">
          <div className="col-md-12">
            <div className="form-item">
              <h4 className="form-title">
                Room Dimensions / Size (e.g. 8x10 ft, or Curved Shape)
              </h4>
              <input
                type="text"
                id="dimensions"
                name="dimensions"
                className="form-control"
                placeholder="e.g. 9x12 ft or L-shape corridor"
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="form-group row">
          <div className="col-md-12">
            <div className="form-item message-item">
              <h4 className="form-title">Inquiry Details or Questions *</h4>
              <textarea
                id="message"
                name="message"
                cols={30}
                rows={4}
                className="form-control address"
                placeholder="Describe your room, color preferences, or request live video from looms.."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>
            </div>
          </div>
        </div>

        {submitted && (
          <div className="alert alert-success mb-3" role="status">
            Inquiry formatted! WhatsApp opened with your carpet details.
          </div>
        )}

        <div className="submit-btn d-flex flex-wrap gap-3 align-items-center">
          <button id="submit" className="tl-primary-btn" type="submit">
            Submit Inquiry
            <span className="icon">
              <i className="fa-regular fa-arrow-right"></i>
            </span>
          </button>
          <a
            href={urgentWa}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-success"
            style={{
              padding: "14px 24px",
              fontWeight: 600,
              fontSize: "15px",
              borderRadius: "4px",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            <i
              className="fa-brands fa-whatsapp me-2"
              style={{ fontSize: "18px" }}
            ></i>
            Instant WhatsApp
          </a>
        </div>
      </form>
    </div>
  );
}
