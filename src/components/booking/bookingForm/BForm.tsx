"use client";

import {
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
} from "react";
import { Button } from "@/components/buttonlink/buttonlink";
import { Icon } from "@/components/Icon/Icon";
import { CBookingReq } from "@/lib/campers";
import styles from "./BForm.module.css";

const DEFAULT_MESSAGE = "Stay connected! We are always ready to help you.";
const FULL_NAME_PATTERN = /^\p{L}+(?:\s+\p{L}+)+$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = "name" | "email";
type FormErrors = Partial<Record<FieldName, string>>;

function validateField(name: FieldName, value: string) {
  const normalizedValue = value.trim();

  if (name === "name" && !FULL_NAME_PATTERN.test(normalizedValue)) {
    return "Please enter your full name.";
  }

  if (name === "email" && !EMAIL_PATTERN.test(normalizedValue)) {
    return "Please enter your email.";
  }

  return "";
}

interface BookingFormProps {
  camperId: string;
}

export function BForm({ camperId }: BookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState(DEFAULT_MESSAGE);
  const [errors, setErrors] = useState<FormErrors>({});

  function handleBlur(event: FocusEvent<HTMLInputElement>) {
    const fieldName = event.currentTarget.name as FieldName;
    const error = validateField(fieldName, event.currentTarget.value);

    setErrors((currentErrors) => ({
      ...currentErrors,
      [fieldName]: error,
    }));
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const fieldName = event.currentTarget.name as FieldName;

    if (!errors[fieldName]) {
      return;
    }

    const error = validateField(fieldName, event.currentTarget.value);

    setErrors((currentErrors) => ({
      ...currentErrors,
      [fieldName]: error,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const nextErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
    };

    if (nextErrors.name || nextErrors.email) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    setMessage(DEFAULT_MESSAGE);

    try {
      const response = await CBookingReq(camperId, { email, name });
      setMessage(response.message || "Your booking request was sent.");
      setErrors({});
      form.reset();
    } catch {
      setMessage("Unable to send your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className={styles.form} noValidate onSubmit={handleSubmit}>
      <h2 className={styles.heading}>Book your campervan now</h2>
      <p className={styles.message} aria-live="polite">
        {message}
      </p>

      <div className={styles.fields}>
        <div className={styles.field}>
          <div className={styles.inputWrap}>
            <label
              className={errors.name ? styles.errorLabel : "visually-hidden"}
              htmlFor="booking-name"
            >
              Name*
            </label>
            <input
              aria-describedby={errors.name ? "booking-name-error" : undefined}
              aria-invalid={Boolean(errors.name)}
              autoComplete="name"
              className={`${styles.input} ${
                errors.name ? styles.invalidInput : ""
              }`}
              disabled={isSubmitting}
              id="booking-name"
              name="name"
              onBlur={handleBlur}
              onChange={handleChange}
              placeholder="Name*"
              required
              type="text"
            />
            {errors.name ? (
              <Icon
                className={styles.errorIcon}
                name="err"
                size={24}
              />
            ) : null}
          </div>
          {errors.name ? (
            <p className={styles.errorMessage} id="booking-name-error">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className={styles.field}>
          <div className={styles.inputWrap}>
            <label
              className={errors.email ? styles.errorLabel : "visually-hidden"}
              htmlFor="booking-email"
            >
              Email*
            </label>
            <input
              aria-describedby={
                errors.email ? "booking-email-error" : undefined
              }
              aria-invalid={Boolean(errors.email)}
              autoComplete="email"
              className={`${styles.input} ${
                errors.email ? styles.invalidInput : ""
              }`}
              disabled={isSubmitting}
              id="booking-email"
              name="email"
              onBlur={handleBlur}
              onChange={handleChange}
              placeholder="Email*"
              required
              type="email"
            />
            {errors.email ? (
              <Icon
                className={styles.errorIcon}
                name="err"
                size={24}
              />
            ) : null}
          </div>
          {errors.email ? (
            <p className={styles.errorMessage} id="booking-email-error">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <Button
        className={styles.submitButton}
        disabled={isSubmitting}
        fullWidth
        type="submit"
      >
        {isSubmitting ? "Sending..." : "Send"}
      </Button>
    </form>
  );
}
