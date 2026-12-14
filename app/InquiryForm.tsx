"use client";

import React, { useState } from "react";
import { submitForm, isDemoMode } from "./services/api";
import { logError } from "./services/logger";
import { useLang } from "./i18n";

const fields = [
  { name: "name", label: "Your name", type: "text", required: true, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "topic", label: "How can we help?", type: "select", required: true, options: ["Plan a visit", "Membership", "Sacraments and services", "Sunday school and youth", "Volunteering", "Prayer request", "Other"] },
  { name: "message", label: "Message", type: "textarea", required: true },
];

export default function InquiryForm() {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const { t } = useLang();

  function validate() {
    const next = {};
    fields.forEach((f) => {
      const v = (values[f.name] || "").trim();
      if (f.required && !v) next[f.name] = "This field is required.";
      else if (f.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) next[f.name] = "Enter a valid email address.";
    });
    return next;
  }

  async function onSubmit(event) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("sending");
    try {
      await submitForm("inquiry", values);
      setStatus("done");
      setValues({});
    } catch (error) {
      logError(error, { form: "inquiry" });
      setStatus("error");
    }
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit} noValidate aria-labelledby="inquiry-title">
      <h3 id="inquiry-title">{t("Send us a message")}</h3>
      {fields.map((f) => {
        const id = `inquiry-${f.name}`;
        const common = {
          id, name: f.name, value: values[f.name] || "", autoComplete: f.autoComplete,
          "aria-invalid": Boolean(errors[f.name]), "aria-describedby": errors[f.name] ? `${id}-error` : undefined,
          onChange: (e) => setValues({ ...values, [f.name]: e.target.value }),
        };
        return (
          <div className="form-field" key={f.name}>
            <label htmlFor={id}>{t(f.label)}</label>
            {f.type === "textarea" ? <textarea rows={5} {...common} />
              : f.type === "select" ? (
                <select {...common}><option value="">{t("Choose a topic")}</option>{f.options.map((o) => <option key={o} value={o}>{t(o)}</option>)}</select>
              ) : <input type={f.type} {...common} />}
            {errors[f.name] && <span className="form-error" id={`${id}-error`}>{t(errors[f.name])}</span>}
          </div>
        );
      })}
      <button className="button button-dark" type="submit" disabled={status === "sending"}>{t(status === "sending" ? "Sending…" : "Send message")}</button>
      {status === "done" && (
        <p className="form-status" role="status">
          {t(isDemoMode ? "Thank you. This form is in demo mode, so your message was not sent. Please call or email the church directly." : "Thank you. We received your message and will be in touch.")}
        </p>
      )}
      {status === "error" && <p className="form-status form-status-error" role="alert">{t("Something went wrong. Please try again or call the church.")}</p>}
    </form>
  );
}
