"use client";

import { useState, type FormEvent } from "react";
import styles from "@/components/dml/dml.module.css";

interface FormState {
  picName: string;
  companyName: string;
  email: string;
  phone: string;
  position: string;
  needType: string;
  cargoType: string;
  volume: string;
  loadLocation: string;
  unloadLocation: string;
  startDate: string;
  frequency: string;
  vesselType: string;
  message: string;
  consent: boolean;
}

const initialState: FormState = {
  picName: "",
  companyName: "",
  email: "",
  phone: "",
  position: "",
  needType: "",
  cargoType: "",
  volume: "",
  loadLocation: "",
  unloadLocation: "",
  startDate: "",
  frequency: "",
  vesselType: "",
  message: "",
  consent: false,
};

type Errors = Partial<Record<keyof FormState, string>>;

function validateStep(step: number, values: FormState): Errors {
  const errors: Errors = {};
  if (step === 1) {
    if (!values.picName.trim()) errors.picName = "Nama PIC wajib diisi.";
    if (!values.companyName.trim()) errors.companyName = "Nama perusahaan wajib diisi.";
    if (!values.email.trim()) errors.email = "Email bisnis wajib diisi.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Format email tidak valid.";
    if (!values.phone.trim()) errors.phone = "Nomor telepon/WhatsApp wajib diisi.";
  }
  if (step === 2) {
    if (!values.needType) errors.needType = "Jenis kebutuhan wajib dipilih.";
    if (!values.cargoType.trim()) errors.cargoType = "Jenis muatan/fuel wajib diisi.";
    if (!values.volume.trim()) errors.volume = "Estimasi volume dan unit wajib diisi.";
    if (!values.loadLocation.trim()) errors.loadLocation = "Lokasi muat wajib diisi.";
    if (!values.unloadLocation.trim()) errors.unloadLocation = "Lokasi bongkar wajib diisi.";
    if (!values.startDate.trim()) errors.startDate = "Periode/tanggal mulai wajib diisi.";
  }
  if (step === 3) {
    if (!values.message.trim()) errors.message = "Pesan/keterangan wajib diisi.";
    if (!values.consent) errors.consent = "Persetujuan privacy policy wajib dicentang.";
  }
  return errors;
}

export function BusinessInquiryForm({ defaultService }: { defaultService?: string }) {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState<FormState>({
    ...initialState,
    cargoType: defaultService === "oil-fuel" ? "" : initialState.cargoType,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const goNext = () => {
    const stepErrors = validateStep(step, values);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length === 0) setStep((s) => Math.min(3, s + 1));
  };

  const goBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const stepErrors = validateStep(3, values);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length === 0) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.formNotice} role="status">
        <strong>Form ini belum terhubung ke sistem penerima inquiry.</strong>
        <p style={{ margin: "8px 0 0" }}>
          Data yang Anda isi belum terkirim ke tim sales DML — backend penerima inquiry akan
          diaktifkan pada rilis berikutnya. Untuk saat ini, silakan hubungi tim DML langsung
          melalui halaman <a href="/kontak" style={{ color: "inherit", textDecoration: "underline" }}>Kontak</a>.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <p className={styles.formProgress}>Langkah {step} dari 3</p>

      {step === 1 && (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="sr-only">Identitas dan kontak</legend>
          <Field label="Nama PIC" required error={errors.picName}>
            <input className={styles.formInput} value={values.picName} onChange={(e) => update("picName", e.target.value)} />
          </Field>
          <Field label="Nama perusahaan" required error={errors.companyName}>
            <input className={styles.formInput} value={values.companyName} onChange={(e) => update("companyName", e.target.value)} />
          </Field>
          <Field label="Email bisnis" required error={errors.email}>
            <input type="email" className={styles.formInput} value={values.email} onChange={(e) => update("email", e.target.value)} />
          </Field>
          <Field label="Nomor telepon/WhatsApp" required error={errors.phone}>
            <input className={styles.formInput} value={values.phone} onChange={(e) => update("phone", e.target.value)} />
          </Field>
          <Field label="Jabatan">
            <input className={styles.formInput} value={values.position} onChange={(e) => update("position", e.target.value)} />
          </Field>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="sr-only">Kebutuhan layanan</legend>
          <Field label="Jenis kebutuhan" required error={errors.needType}>
            <select className={styles.formSelect} value={values.needType} onChange={(e) => update("needType", e.target.value)}>
              <option value="">Pilih jenis kebutuhan</option>
              <option value="freight-charter">Freight charter</option>
              <option value="time-charter">Time charter</option>
              <option value="kontrak-distribusi">Kontrak distribusi</option>
              <option value="lainnya">Lainnya</option>
            </select>
          </Field>
          <Field label="Jenis muatan/fuel" required error={errors.cargoType}>
            <input className={styles.formInput} value={values.cargoType} onChange={(e) => update("cargoType", e.target.value)} />
          </Field>
          <Field label="Estimasi volume dan unit" required error={errors.volume}>
            <input className={styles.formInput} placeholder="mis. 5.000 KL" value={values.volume} onChange={(e) => update("volume", e.target.value)} />
          </Field>
          <Field label="Lokasi muat" required error={errors.loadLocation}>
            <input className={styles.formInput} value={values.loadLocation} onChange={(e) => update("loadLocation", e.target.value)} />
          </Field>
          <Field label="Lokasi bongkar" required error={errors.unloadLocation}>
            <input className={styles.formInput} value={values.unloadLocation} onChange={(e) => update("unloadLocation", e.target.value)} />
          </Field>
          <Field label="Periode/tanggal mulai" required error={errors.startDate}>
            <input type="date" className={styles.formInput} value={values.startDate} onChange={(e) => update("startDate", e.target.value)} />
          </Field>
          <Field label="Durasi/frekuensi">
            <input className={styles.formInput} value={values.frequency} onChange={(e) => update("frequency", e.target.value)} />
          </Field>
          <Field label="Jenis atau ukuran kapal">
            <input className={styles.formInput} value={values.vesselType} onChange={(e) => update("vesselType", e.target.value)} />
          </Field>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="sr-only">Detail tambahan</legend>
          <Field label="Pesan/keterangan" required error={errors.message}>
            <textarea className={styles.formTextarea} value={values.message} onChange={(e) => update("message", e.target.value)} />
          </Field>
          <Field label="Upload dokumen spesifikasi (opsional)">
            <input type="file" className={styles.formInput} accept=".pdf,.doc,.docx" />
          </Field>
          <label className={styles.formCheckboxRow}>
            <input
              type="checkbox"
              checked={values.consent}
              onChange={(e) => update("consent", e.target.checked)}
              aria-describedby={errors.consent ? "consent-error" : undefined}
            />
            <span>
              Saya menyetujui kebijakan privasi PT Dutabahari Menara Line terkait data yang saya
              berikan. <span className={styles.formRequired}>*</span>
            </span>
          </label>
          {errors.consent && <p id="consent-error" className={styles.formError}>{errors.consent}</p>}
        </fieldset>
      )}

      <div className={styles.formActions}>
        {step > 1 && (
          <button type="button" className={styles.ctaSecondary} onClick={goBack}>
            Kembali
          </button>
        )}
        {step < 3 && (
          <button type="button" className={styles.ctaPrimary} onClick={goNext}>
            Lanjut
          </button>
        )}
        {step === 3 && (
          <button type="submit" className={styles.ctaPrimary}>
            Kirim Permintaan
          </button>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.formGroup}>
      <label className={styles.formLabel}>
        {label} {required && <span className={styles.formRequired}>*</span>}
      </label>
      {children}
      {error && <p className={styles.formError}>{error}</p>}
    </div>
  );
}
