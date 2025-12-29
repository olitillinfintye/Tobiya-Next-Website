"use client";

import React, {
    useState,
    useCallback,
} from "react";
import { addToast } from "@heroui/react";

import { ContactFormData, ContactPageState } from "@/components/contact/types";
import { PageHeader } from "@/components/page-header";
import { ContactCard } from "@/components/contact/contact-card";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactMap } from "@/components/contact/contact-map";
import { DATA } from "@/data";

const EMAIL_CONFIG = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

const ContactPage: React.FC = () => {
  const [state, setState] = useState<ContactPageState>({
    isSubmitting: false,
    isSuccess: false,
    error: null,
  });

  const handleSubmit = useCallback(
    async (formData: ContactFormData): Promise<void> => {
      setState((prev) => ({ ...prev, isSubmitting: true, error: null }));

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        const data = await res.json();

        if (res.ok && data.ok) {
          setState((prev) => ({ ...prev, isSuccess: true }));
          addToast({
            title: "Message Sent Successfully",
            description: "Thank you for your message! We'll get back to you soon.",
            color: "success",
          });
        } else {
          // If the server reports SMTP not configured, fallback to mailto
          if (data?.error === "SMTP configuration missing") {
            const to = DATA.contact.email ?? "oliyadtesfaye2020@gmail.com";
            const subject = formData.subject || "Website contact";
            const body = `${formData.message}\n\nFrom: ${formData.name} <${formData.email}>`;
            const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
              body,
            )}`;

            addToast({
              title: "Using mail client fallback",
              description: "Server SMTP is not configured — opening your mail client to send the message.",
              color: "warning",
            });

            if (typeof window !== "undefined") window.open(mailto);
          } else {
            const errorMessage = data?.error || "Failed to send message. Please try again later.";
            setState((prev) => ({ ...prev, error: errorMessage }));
            addToast({ title: "Failed to Send Message", description: errorMessage, color: "danger" });
          }
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Failed to send message. Please try again later.";
        setState((prev) => ({ ...prev, error: errorMessage }));
        addToast({ title: "Failed to Send Message", description: errorMessage, color: "danger" });
      } finally {
        setState((prev) => ({ ...prev, isSubmitting: false }));
      }
    },
    [],
  );

  const handleReset = useCallback(() => {
    setState({
      isSubmitting: false,
      isSuccess: false,
      error: null,
    });
  }, []);

  return (
    <section className="py-20">
      <PageHeader texts={DATA.morphingTexts.contact} />
      <div className="container mx-auto px-4">
        <ContactCard heading={DATA.contact.heading}>
          <ContactMap src={DATA.contact.location.mapSrc} />
          <ContactForm
            isSubmitting={state.isSubmitting}
            isSuccess={state.isSuccess}
            onReset={handleReset}
            onSubmit={handleSubmit}
          />
        </ContactCard>

        {state.error && (
          <div className="mt-6 p-4 bg-danger-50 border border-danger-200 rounded-lg">
            <p className="text-danger-700 text-sm">{state.error}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContactPage;