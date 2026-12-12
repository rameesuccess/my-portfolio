import { useState, type FormEvent } from "react";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [statusMessage, setStatusMessage] = useState<{
    type: string;
    text: string;
  } | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const email = "remedanusuleyman@gmail.com";
  const phone = "0915651281";

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);

    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};

    if (!formData.name.trim()) {
      errs.name = "Please enter your name";
    }

    if (!formData.email.trim()) {
      errs.email = "Please enter your email address";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      errs.subject = "Please enter a subject";
    }

    if (!formData.message.trim()) {
      errs.message = "Please enter your message";
    }

    return errs;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage(null);
      return;
    }

    setErrors({});

    const mailtoSubject = encodeURIComponent(
      `[Portfolio Contact] ${formData.subject}`,
    );

    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );

    const mailtoLink = `mailto:${email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    window.location.href = mailtoLink;

    setStatusMessage({
      type: "info",
      text: `Opening your email client with your message drafted to ${email}. If your email app did not open automatically, you can email directly at ${email}.`,
    });
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-lg border px-3.5 py-2.5 text-sm
    bg-[var(--section-bg)] text-[var(--text-primary)]
    placeholder:text-[var(--text-muted)]
    outline-none transition-all duration-200
    focus:ring-2 focus:ring-orange-500/30
    ${
      hasError
        ? "border-red-500 focus:border-red-500"
        : "border-[var(--border-color)] focus:border-orange-500"
    }`;

  const labelClass =
    "block text-xs font-medium text-[var(--text-secondary)] mb-1.5";

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 sm:py-20"
      style={{
        backgroundColor: "var(--section-bg)",
        backgroundImage: `
          linear-gradient(var(--grid-line) 1px, transparent 1px),
          linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)
        `,
        backgroundSize: "36px 36px",
      }}
    >
      {/* Background Accent */}
      <div
        className="pointer-events-none absolute left-0 top-20 h-64 w-64"
        style={{
          background:
            "radial-gradient(circle, rgba(249, 115, 22, 0.05), transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-500 mb-3">
            GET IN TOUCH
          </p>

          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Let's <span className="text-orange-500">Connect</span>
          </h2>

          <div className="w-12 h-1 bg-gradient-to-r from-orange-500 to-amber-400 mx-auto rounded-full mb-5" />

          <p
            className="text-sm sm:text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            I'm open to learning opportunities, internships, collaborations, and
            conversations about software development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Contact Information */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h3
                className="text-lg font-bold mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                Contact Information
              </h3>

              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "var(--text-secondary)" }}
              >
                Feel free to reach out directly via email, phone, or connect
                through my developer profiles.
              </p>

              {/* Email */}
              <div
                className="p-4 rounded-xl border flex items-center justify-between gap-3 mb-3 transition-colors"
                style={{
                  backgroundColor: "var(--card-bg)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>

                  <div className="overflow-hidden">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Email Address
                    </p>

                    <a
                      href={`mailto:${email}`}
                      className="text-xs sm:text-sm font-medium block truncate text-[var(--text-primary)] hover:text-orange-500 transition-colors"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyToClipboard(email, "email")}
                  className="p-2 rounded-lg text-[var(--text-muted)] hover:text-orange-500 hover:bg-orange-500/10 transition-colors shrink-0"
                  title="Copy email to clipboard"
                  aria-label="Copy email"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-orange-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div
                className="p-4 rounded-xl border flex items-center justify-between gap-3 mb-7 transition-colors"
                style={{
                  backgroundColor: "var(--card-bg)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Phone Number
                    </p>

                    <a
                      href={`tel:${phone}`}
                      className="text-sm font-medium text-[var(--text-primary)] hover:text-orange-500 transition-colors"
                    >
                      {phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyToClipboard(phone, "phone")}
                  className="p-2 rounded-lg text-[var(--text-muted)] hover:text-orange-500 hover:bg-orange-500/10 transition-colors shrink-0"
                  title="Copy phone number"
                  aria-label="Copy phone number"
                >
                  {copiedPhone ? (
                    <Check className="w-4 h-4 text-orange-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Social Profiles */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                  Social & Developer Profiles
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://github.com/rameesuccess"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg border flex items-center justify-between group transition-all duration-200 hover:border-orange-500/50 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: "var(--card-bg)",
                      borderColor: "var(--border-color)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <Github className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-orange-500 transition-colors" />

                      <span className="text-xs font-semibold text-[var(--text-primary)]">
                        GitHub
                      </span>
                    </div>

                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-orange-500 transition-colors" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/remedan-usleyman-b79656412"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg border flex items-center justify-between group transition-all duration-200 hover:border-orange-500/50 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: "var(--card-bg)",
                      borderColor: "var(--border-color)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <Linkedin className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-orange-500 transition-colors" />

                      <span className="text-xs font-semibold text-[var(--text-primary)]">
                        LinkedIn
                      </span>
                    </div>

                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-orange-500 transition-colors" />
                  </a>
                </div>
              </div>
            </div>

            {/* Time Zone */}
            <div
              className="mt-8 pt-5 border-t text-xs text-[var(--text-muted)]"
              style={{ borderColor: "var(--border-color)" }}
            >
              Current local time zone: East Africa Time (EAT, UTC+3)
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div
              className="rounded-2xl border p-5 sm:p-7 shadow-xl"
              style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--border-color)",
              }}
            >
              <h3
                className="text-lg font-bold mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                Send a Message
              </h3>

              <p
                className="text-xs sm:text-sm mb-6 leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                Fill out the form below. Submitting will draft an email directly
                to my inbox via your preferred mail application.
              </p>

              {/* Status Message */}
              {statusMessage && (
                <div className="mb-5 p-3.5 rounded-lg bg-orange-500/10 border border-orange-500/30 text-xs sm:text-sm text-[var(--text-primary)] flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />

                  <p>{statusMessage.text}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Your Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          name: e.target.value,
                        })
                      }
                      placeholder="e.g. Abebe Bikila"
                      className={inputClass(!!errors.name)}
                    />

                    {errors.name && (
                      <p className="text-[11px] text-red-500 mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Your Email Address <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.target.value,
                        })
                      }
                      placeholder="e.g. name@example.com"
                      className={inputClass(!!errors.email)}
                    />

                    {errors.email && (
                      <p className="text-[11px] text-red-500 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className={labelClass}>
                    Subject <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        subject: e.target.value,
                      })
                    }
                    placeholder="e.g. Software Internship Inquiry"
                    className={inputClass(!!errors.subject)}
                  />

                  {errors.subject && (
                    <p className="text-[11px] text-red-500 mt-1">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className={labelClass}>
                    Message <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        message: e.target.value,
                      })
                    }
                    placeholder="Write your message here..."
                    className={`${inputClass(!!errors.message)} resize-none`}
                  />

                  {errors.message && (
                    <p className="text-[11px] text-red-500 mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-semibold text-sm text-white bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />

                    <span>Send Message (via Email)</span>
                  </button>
                </div>

                <p className="text-[11px] text-[var(--text-muted)] text-center pt-1">
                  Client-side verified. No backend or third-party tracking
                  required.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
