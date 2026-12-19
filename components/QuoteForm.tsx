"use client";

import { FormEvent, useMemo, useState } from "react";
import { sectors } from "@/data/site";

const steps = [
  "Project type",
  "Location",
  "Wall size",
  "Surface type",
  "Deadline",
  "Budget range",
  "Wall photo",
  "Contact details",
];

const surfaces = ["Masonry", "Render", "Concrete", "Metal", "Timber", "Interior plaster", "Other"];
const budgets = [
  "Under $5,000 AUD",
  "$5,000 to $15,000 AUD",
  "$15,000 to $30,000 AUD",
  "$30,000 to $60,000 AUD",
  "$60,000+ AUD",
  "Not sure yet",
];

type FormState = {
  projectType: string;
  location: string;
  width: string;
  height: string;
  surface: string;
  deadline: string;
  budget: string;
  photoName: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

const initial: FormState = {
  projectType: "",
  location: "",
  width: "",
  height: "",
  surface: "",
  deadline: "",
  budget: "",
  photoName: "",
  name: "",
  email: "",
  phone: "",
  notes: "",
};

export function QuoteForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initial);
  const [done, setDone] = useState(false);

  const canContinue = useMemo(() => {
    switch (step) {
      case 0:
        return Boolean(form.projectType);
      case 1:
        return form.location.trim().length > 1;
      case 2:
        return Number(form.width) > 0 && Number(form.height) > 0;
      case 3:
        return Boolean(form.surface);
      case 4:
        return Boolean(form.deadline);
      case 5:
        return Boolean(form.budget);
      case 6:
        return true;
      case 7:
        return Boolean(form.name && form.email);
      default:
        return false;
    }
  }, [form, step]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (step < steps.length - 1) {
      if (canContinue) setStep((current) => current + 1);
      return;
    }
    if (canContinue) setDone(true);
  }

  if (done) {
    return (
      <div className="border border-line bg-card px-6 py-12 text-center md:px-12">
        <p className="text-xs uppercase tracking-[0.18em] text-accent">Enquiry received</p>
        <h2 className="mt-4 font-serif text-4xl">Thank you</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted leading-8">
          Thank you. Katie will follow up with concept questions and a quote.
        </p>
        <dl className="mx-auto mt-8 max-w-md space-y-2 text-left text-sm">
          <div className="flex justify-between gap-4 border-b border-line py-2">
            <dt className="text-muted">Project</dt>
            <dd>{form.projectType}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-line py-2">
            <dt className="text-muted">Location</dt>
            <dd>{form.location}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-line py-2">
            <dt className="text-muted">Wall</dt>
            <dd>
              {form.width} m x {form.height} m
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-line py-2">
            <dt className="text-muted">Contact</dt>
            <dd>{form.email}</dd>
          </div>
        </dl>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-line bg-card p-6 md:p-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">
          Step {step + 1} of {steps.length}
        </p>
        <p className="text-sm">{steps[step]}</p>
      </div>
      <div className="mb-8 h-1 bg-line">
        <div
          className="h-1 w-full origin-left bg-accent transition-transform duration-300"
          style={{ transform: `scaleX(${(step + 1) / steps.length})` }}
        />
      </div>

      {step === 0 ? (
        <fieldset>
          <legend className="font-serif text-3xl">What type of project is this?</legend>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {sectors.map((sector) => (
              <button
                key={sector.slug}
                type="button"
                onClick={() => update("projectType", sector.name)}
                className={`border px-4 py-4 text-left ${
                  form.projectType === sector.name ? "border-foreground bg-background" : "border-line"
                }`}
              >
                {sector.name}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {step === 1 ? (
        <label className="block">
          <span className="font-serif text-3xl">Where is the wall?</span>
          <input
            className="mt-6 w-full border border-line bg-background px-4 py-3"
            value={form.location}
            onChange={(event) => update("location", event.target.value)}
            placeholder="Suburb, city or region"
            required
          />
        </label>
      ) : null}

      {step === 2 ? (
        <fieldset>
          <legend className="font-serif text-3xl">Wall size in metres</legend>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              Width
              <input
                type="number"
                min="0.1"
                step="0.1"
                className="mt-2 w-full border border-line bg-background px-4 py-3"
                value={form.width}
                onChange={(event) => update("width", event.target.value)}
                required
              />
            </label>
            <label className="block text-sm">
              Height
              <input
                type="number"
                min="0.1"
                step="0.1"
                className="mt-2 w-full border border-line bg-background px-4 py-3"
                value={form.height}
                onChange={(event) => update("height", event.target.value)}
                required
              />
            </label>
          </div>
        </fieldset>
      ) : null}

      {step === 3 ? (
        <fieldset>
          <legend className="font-serif text-3xl">What is the surface?</legend>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {surfaces.map((surface) => (
              <button
                key={surface}
                type="button"
                onClick={() => update("surface", surface)}
                className={`border px-4 py-4 text-left ${
                  form.surface === surface ? "border-foreground bg-background" : "border-line"
                }`}
              >
                {surface}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {step === 4 ? (
        <label className="block">
          <span className="font-serif text-3xl">When do you need it finished?</span>
          <input
            type="date"
            className="mt-6 w-full border border-line bg-background px-4 py-3"
            value={form.deadline}
            onChange={(event) => update("deadline", event.target.value)}
            required
          />
        </label>
      ) : null}

      {step === 5 ? (
        <fieldset>
          <legend className="font-serif text-3xl">Budget range</legend>
          <div className="mt-6 grid gap-3">
            {budgets.map((budget) => (
              <button
                key={budget}
                type="button"
                onClick={() => update("budget", budget)}
                className={`border px-4 py-4 text-left ${
                  form.budget === budget ? "border-foreground bg-background" : "border-line"
                }`}
              >
                {budget}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {step === 6 ? (
        <label className="block">
          <span className="font-serif text-3xl">Upload a wall photo</span>
          <p className="mt-3 text-sm text-muted">Optional. A photo of the wall helps with the first conversation.</p>
          <input
            type="file"
            accept="image/*"
            className="mt-6 w-full border border-line bg-background px-4 py-3"
            onChange={(event) => update("photoName", event.target.files?.[0]?.name ?? "")}
          />
          {form.photoName ? <p className="mt-3 text-sm">Selected: {form.photoName}</p> : null}
        </label>
      ) : null}

      {step === 7 ? (
        <fieldset>
          <legend className="font-serif text-3xl">How can Katie reach you?</legend>
          <div className="mt-6 grid gap-4">
            <input
              className="w-full border border-line bg-background px-4 py-3"
              placeholder="Name"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              required
            />
            <input
              type="email"
              className="w-full border border-line bg-background px-4 py-3"
              placeholder="Email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              required
            />
            <input
              className="w-full border border-line bg-background px-4 py-3"
              placeholder="Phone"
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
            />
            <textarea
              className="min-h-28 w-full border border-line bg-background px-4 py-3"
              placeholder="Anything else about the wall or site"
              value={form.notes}
              onChange={(event) => update("notes", event.target.value)}
            />
          </div>
        </fieldset>
      ) : null}

      <div className="mt-10 flex items-center justify-between gap-4">
        <button
          type="button"
          className="text-sm text-muted disabled:opacity-30"
          onClick={() => setStep((current) => Math.max(0, current - 1))}
          disabled={step === 0}
        >
          Back
        </button>
        <button
          type="submit"
          disabled={!canContinue}
          className="bg-accent px-6 py-3 text-sm tracking-[0.16em] text-accent-ink disabled:opacity-40"
        >
          {step === steps.length - 1 ? "Send enquiry" : "Continue"}
        </button>
      </div>
    </form>
  );
}
