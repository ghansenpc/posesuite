"use client";

import { useState, type FormEvent } from "react";
import background from "../images/homepage-background.png";

const permissionText =
  "I give Garbero Photography permission to share portraits of me taken by Pose Suite at this wedding on the Pose Suite website and in social media posts as examples of its work.";

export default function SignInPage() {
  const [permission, setPermission] = useState(false);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    setSending(true);
    setStatus("");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/Gina@posesuite.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: "Pose Suite - Guest Portrait Registration",
            _template: "table",
            Name: data.get("name"),
            Email: data.get("email"),
            "Portfolio Permission": permission ? "YES" : "NO",
            "Permission Agreement": permission
              ? permissionText
              : "Not granted",
            Signature: permission
              ? data.get("signature")
              : "Not applicable",
            Date: new Date().toLocaleString("en-US", {
              timeZone: "America/Chicago",
            }),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || String(result.success) !== "true") {
        throw new Error("Submission failed");
      }

      form.reset();
      setPermission(false);
      setStatus("Thank you! Your registration has been submitted.");
    } catch {
      setStatus("Unable to submit. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100dvh",
        backgroundImage: `url(${background.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "24px 16px",
        boxSizing: "border-box",
        color: "#293126",
        fontFamily: "Georgia, Times New Roman, serif",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "440px",
          background: "rgba(248, 245, 237, 0.96)",
          padding: "30px 24px",
          boxSizing: "border-box",
          boxShadow: "0 8px 40px rgba(0,0,0,0.25)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "34px",
            fontWeight: "normal",
            letterSpacing: "4px",
            margin: "0",
          }}
        >
          POSE SUITE
        </h1>

        <p
          style={{
            textAlign: "center",
            fontSize: "10px",
            letterSpacing: "2px",
            margin: "8px 0 24px",
          }}
        >
          BY GARBERO PHOTOGRAPHY
        </p>

        <hr
          style={{
            border: 0,
            borderTop: "1px solid #a8ad9e",
          }}
        />

        <h2
          style={{
            textAlign: "center",
            fontSize: "23px",
            fontWeight: "normal",
            margin: "24px 0 16px",
          }}
        >
          Portrait Guest Sign-In
        </h2>

        <p style={{ fontSize: "15px", lineHeight: "1.6" }}>
          The couple has graciously invited me to try out
          Pose Suite at their wedding. Leave your name and
          email below and I’ll send you a link to the
          portrait gallery when it’s ready.
        </p>

        <form onSubmit={handleSubmit} autoComplete="off">
          <label htmlFor="name">Full Name *</label>

          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="off"
            style={inputStyle}
          />

          <label htmlFor="email">Email Address *</label>

          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="off"
            autoCapitalize="none"
            style={inputStyle}
          />

          <hr
            style={{
              border: 0,
              borderTop: "1px solid #a8ad9e",
              margin: "12px 0 20px",
            }}
          />

          <label
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
              fontSize: "14px",
              lineHeight: "1.6",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={permission}
              onChange={(e) =>
                setPermission(e.target.checked)
              }
              style={{
                width: "22px",
                height: "22px",
                flexShrink: 0,
                accentColor: "#394633",
              }}
            />

            <span>
              <strong>Optional portfolio permission.</strong>
              {" "}{permissionText}
            </span>
          </label>

          {permission && (
            <div style={{ marginTop: "20px" }}>
              <label htmlFor="signature">
                Electronic Signature *
              </label>

              <p
                style={{
                  fontSize: "12px",
                  lineHeight: "1.5",
                }}
              >
                Type your full name to electronically sign
                this permission agreement.
              </p>

              <input
                id="signature"
                name="signature"
                type="text"
                required
                autoComplete="off"
                style={inputStyle}
              />

              <p style={{ fontSize: "12px" }}>
                The date and time will be recorded automatically.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={sending}
            style={{
              width: "100%",
              padding: "16px",
              marginTop: "24px",
              background: "#394633",
              color: "#ffffff",
              border: "none",
              fontSize: "14px",
              letterSpacing: "2px",
              cursor: sending ? "wait" : "pointer",
              fontFamily: "inherit",
            }}
          >
            {sending ? "SUBMITTING..." : "SUBMIT"}
          </button>

          {status && (
            <p
              role="status"
              style={{
                textAlign: "center",
                fontSize: "15px",
                lineHeight: "1.5",
                marginTop: "18px",
              }}
            >
              {status}
            </p>
          )}
        </form>

        <p
          style={{
            textAlign: "center",
            fontSize: "12px",
            fontStyle: "italic",
            marginTop: "24px",
          }}
        >
          Guided. Editorial. Unforgettable.
        </p>
      </section>
    </main>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  marginTop: "6px",
  marginBottom: "18px",
  border: "1px solid #a8ad9e",
  borderRadius: "0",
  background: "#ffffff",
  color: "#293126",
  fontSize: "16px",
  boxSizing: "border-box" as const,
};
