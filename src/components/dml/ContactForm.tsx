"use client";

import { useState, type FormEvent } from "react";
import styles from "@/components/dml/dml.module.css";

const destinations = [
  { value: "umum", label: "Informasi Umum" },
  { value: "oil-fuel", label: "Oil & Fuel" },
  { value: "ro-ro", label: "Ro-Ro Passenger" },
  { value: "media", label: "Media/Kemitraan" },
];

interface FormState {
  destination: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  consent: boolean;
}

type Errors = Partial<Record<keyof FormState, string>>;

export function ContactForm({ defaultSubject }: { defaultSubject?: string }) {
  const [values, setValues] = useState<FormState>({
    destination: defaultSubject && destinations.some((d) => d.value === defaultSubject) ? defaultSubject : "umum",
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Errors = {};
    if (!values.name.trim()) nextErrors.name = "Nama wajib diisi.";
    if (!values.email.trim()) nextErrors.email = "Email wajib diisi.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = "Format email tidak valid.";
    if (values.destination === "oil-fuel" && !values.company.trim()) {
      nextErrors.company = "Nama perusahaan wajib diisi untuk kebutuhan Oil & Fuel.";
    }
    if (!values.subject.trim()) nextErrors.subject = "Subjek wajib diisi.";
    if (!values.message.trim()) nextErrors.message = "Pesan wajib diisi.";
    if (!values.consent) nextErrors.consent = "Persetujuan privacy policy wajib dicentang.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.formNotice} role="status">
        <strong>Form ini belum terhubung ke sistem backend.</strong>
        <p style={{ margin: "8px 0 0" }}>
          Pesan Anda belum terkirim ke tim DML — integrasi backend akan diaktifkan pada rilis
          berikutnya.
        </p>
      </div>
    );
  }

  const isOilFuel = values.destination === "oil-fuel";

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Tujuan Kontak</label>
        <select
          className={styles.formSelect}
          value={values.destination}
          onChange={(e) => update("destination", e.target.value)}
        >
          {destinations.map((d) => (
            <option key={d.value} value={d.value}>{d.label}</option>
          ))}
        </select>
      </div>

      {isOilFuel && (
        <div className={styles.formNotice} style={{ marginTop: 0, marginBottom: 24 }}>
          Untuk kebutuhan quotation/charter Oil &amp; Fuel, gunakan{" "}
          <a href="/permintaan-informasi-bisnis?service=oil-fuel" style={{ color: "inherit", textDecoration: "underline" }}>
            form Permintaan Informasi Bisnis
          </a>{" "}
          yang lebih lengkap.
        </div>
      )}

      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Nama <span className={styles.formRequired}>*</span></label>
        <input className={styles.formInput} value={values.name} onChange={(e) => update("name", e.target.value)} />
        {errors.name && <p className={styles.formError}>{errors.name}</p>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Email <span className={styles.formRequired}>*</span></label>
        <input type="email" className={styles.formInput} value={values.email} onChange={(e) => update("email", e.target.value)} />
        {errors.email && <p className={styles.formError}>{errors.email}</p>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Nomor telepon</label>
        <input className={styles.formInput} value={values.phone} onChange={(e) => update("phone", e.target.value)} />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.formLabel}>
          Perusahaan {isOilFuel && <span className={styles.formRequired}>*</span>}
        </label>
        <input className={styles.formInput} value={values.company} onChange={(e) => update("company", e.target.value)} />
        {errors.company && <p className={styles.formError}>{errors.company}</p>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Subjek <span className={styles.formRequired}>*</span></label>
        <input className={styles.formInput} value={values.subject} onChange={(e) => update("subject", e.target.value)} />
        {errors.subject && <p className={styles.formError}>{errors.subject}</p>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Pesan <span className={styles.formRequired}>*</span></label>
        <textarea className={styles.formTextarea} value={values.message} onChange={(e) => update("message", e.target.value)} />
        {errors.message && <p className={styles.formError}>{errors.message}</p>}
      </div>

      <label className={styles.formCheckboxRow}>
        <input type="checkbox" checked={values.consent} onChange={(e) => update("consent", e.target.checked)} />
        <span>Saya menyetujui kebijakan privasi PT Dutabahari Menara Line. <span className={styles.formRequired}>*</span></span>
      </label>
      {errors.consent && <p className={styles.formError}>{errors.consent}</p>}

      <div className={styles.formActions}>
        <button type="submit" className={styles.ctaPrimary}>Kirim Pesan</button>
      </div>
    </form>
  );
}
