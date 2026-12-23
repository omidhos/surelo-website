"use client";

import { useState, useRef, type FormEvent } from "react";
import { ArrowUpRight, Copy, Mail } from "lucide-react";
import { contact } from "@/config/business";
import { enquiryTypes } from "@/config/content";
import { fields, prepareEnquiry, type Errors } from "@/lib/enquiry";
import { Button } from "./ui/button";
import { Field, FieldGroup, FieldLabel, Input, NativeSelect, Textarea } from "./ui/field";

type Draft = NonNullable<ReturnType<typeof prepareEnquiry>["draft"]>;
type CopyState = "idle" | "copying" | "copied" | "manual";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<Draft>();
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const preview = useRef<HTMLTextAreaElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = prepareEnquiry(new FormData(form));
    setErrors(result.errors);
    setDraft(result.draft);
    setCopyState("idle");
    const firstError = Object.keys(result.errors)[0];
    requestAnimationFrame(() => {
      if (firstError) form.querySelector<HTMLElement>('[name="' + firstError + '"]')?.focus();
      else preview.current?.focus();
    });
  }

  async function copyDraft() {
    if (!draft) return;
    setCopyState("copying");
    try {
      await navigator.clipboard.writeText(draft.text);
      setCopyState("copied");
    } catch {
      setCopyState("manual");
      preview.current?.focus();
      preview.current?.select();
    }
  }

  return (
    <form className="enquiry" onSubmit={submit} noValidate aria-label="Business enquiry">
      <FieldGroup>
        {fields.map(({ name, label, autoComplete, limit }) => {
          const error = errors[name];
          const props = {
            name, id: name, autoComplete, required: true,
            onChange: () => {
              setErrors(current => ({ ...current, [name]: undefined }));
              setDraft(undefined);
            },
            "aria-invalid": !!error, "aria-describedby": error ? name + "-error" : undefined,
          };
          return (
            <Field key={name} className={name === "message" || name === "type" ? "sm:col-span-2" : ""}>
              <FieldLabel htmlFor={name}>{label}</FieldLabel>
              {name === "type" ? (
                <NativeSelect {...props} defaultValue="">
                  <option value="" disabled>Choose an enquiry type</option>
                  {enquiryTypes.map(type => <option key={type}>{type}</option>)}
                </NativeSelect>
              ) : name === "message" ? (
                <Textarea {...props} maxLength={limit} rows={5} />
              ) : (
                <Input {...props} type={name === "email" ? "email" : "text"} maxLength={limit} />
              )}
              {error && <p role="alert" id={name + "-error"} className="text-sm text-destructive">{error}</p>}
            </Field>
          );
        })}
      </FieldGroup>
      {draft ? (
        <div className="mt-6 flex flex-col gap-4">
          <Field>
            <FieldLabel htmlFor="draft">Your email draft</FieldLabel>
            <Textarea id="draft" ref={preview} readOnly rows={8} value={draft.text} aria-describedby="draft-info" />
          </Field>
          <p id="draft-info" role="status">Your draft is ready. Send it from your email app to {contact.email}.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild><a href={draft.href}><Mail aria-hidden />Open email app</a></Button>
            <Button type="button" variant="secondary" disabled={copyState === "copying"} onClick={copyDraft}>
              <Copy aria-hidden />{copyState === "copying" ? "Copying…" : "Copy draft"}
            </Button>
          </div>
          <p role="status">
            {copyState === "copied" && "Draft copied. Paste it into your email app to send it."}
            {copyState === "manual" && "Copy the selected draft manually and paste it into your email app."}
          </p>
        </div>
      ) : (
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button type="submit">Prepare email <ArrowUpRight aria-hidden /></Button>
          <p className="text-sm text-muted-foreground">Review your draft before sending it from your email app.</p>
        </div>
      )}
    </form>
  );
}
