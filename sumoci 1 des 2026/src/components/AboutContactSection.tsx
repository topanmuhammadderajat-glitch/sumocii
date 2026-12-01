import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { Language, MENU_TRANSLATIONS_EN, UI_COPY } from '../data/i18n';
import {
  ABOUT_IMAGE,
  BRAND_LOGO,
  CONTACT_EMAIL,
  GOOGLE_MAPS_URL,
  MenuCategory,
  STORE_ADDRESS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/storeData';
import { ResilientImage } from './ResilientImage';

interface AboutContactSectionProps {
  lang: Language;
  inquirySubjectPrefill: string;
  totalItems: number;
  onOpenCart: () => void;
  onSelectMenu: (category: MenuCategory, itemId?: string) => void;
  onSelectPartnership: (title: string) => void;
}

type SendStatus = 'idle' | 'sending' | 'sent' | 'needs_activation' | 'fallback';

export function AboutContactSection({
  lang,
  inquirySubjectPrefill,
  totalItems,
  onOpenCart,
  onSelectMenu,
  onSelectPartnership,
}: AboutContactSectionProps) {
  const t = UI_COPY[lang].about;
  const heroWaPrefill = UI_COPY[lang].hero.waPrefill;

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState<string>(UI_COPY[lang].about.subjectDefault);
  const [messageBody, setMessageBody] = useState('');
  const [sendStatus, setSendStatus] = useState<SendStatus>('idle');
  const [statusError, setStatusError] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'body' | null>(null);

  useEffect(() => {
    if (inquirySubjectPrefill) {
      setSubject(inquirySubjectPrefill);
      setSendStatus('idle');
      setStatusError('');
    }
  }, [inquirySubjectPrefill]);

  useEffect(() => {
    setSubject((prev) => {
      if (
        prev === UI_COPY.id.about.subjectDefault ||
        prev === UI_COPY.en.about.subjectDefault ||
        prev.trim() === ''
      ) {
        return UI_COPY[lang].about.subjectDefault;
      }
      return prev;
    });
  }, [lang]);

  const directWaUrl = buildWhatsAppUrl(heroWaPrefill);

  const cleanName =
    senderName.trim() || (lang === 'en' ? 'Prospective Partner / Customer' : 'Calon Mitra / Pelanggan');
  const cleanEmail = senderEmail.trim();
  const cleanSubject = subject.trim() || t.subjectDefault;
  const cleanBody =
    messageBody.trim() ||
    (lang === 'en'
      ? 'Hello Sumoci, I would like to inquire about bulk snack box orders or an event partnership in Pandeglang.'
      : 'Halo Sumoci, saya ingin menanyakan detail pesanan jumlah besar atau kerjasama acara di Pandeglang.');

  const fullBody = [
    `${lang === 'en' ? 'Name' : 'Nama'}: ${cleanName}`,
    cleanEmail ? `${lang === 'en' ? 'Reply Email' : 'Email Balasan'}: ${cleanEmail}` : null,
    '',
    cleanBody,
    '',
    lang === 'en'
      ? 'Sent from the official Sumoci Pandeglang website.'
      : 'Dikirim dari website resmi Sumoci Pandeglang.',
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT_EMAIL
  )}&su=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(fullBody)}`;

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    cleanSubject
  )}&body=${encodeURIComponent(fullBody)}`;

  const handleCopy = async (text: string, field: 'email' | 'body') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleEmailSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!messageBody.trim()) {
      setStatusError(t.emptyMsgErr);
      return;
    }

    setStatusError('');
    setSendStatus('sending');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail || 'pelanggan@sumoci-pandeglang.id',
          _subject: cleanSubject,
          message: fullBody,
          _template: 'table',
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      if (response.ok && (result?.success === true || result?.success === 'true')) {
        setSendStatus('sent');
        setMessageBody('');
        return;
      }

      const rawMessage = (result?.message || '').toLowerCase();
      if (rawMessage.includes('activat')) {
        setSendStatus('needs_activation');
        return;
      }

      setSendStatus('fallback');
    } catch {
      setSendStatus('fallback');
    }
  };

  const footerMenuItems: Array<{ category: MenuCategory; id: string; idLabel: string }> = [
    { category: 'sushi', id: 'sushi-telur-sosis', idLabel: 'Sushi Roll Telur Sosis' },
    { category: 'sushi', id: 'sushi-salmon-cheese', idLabel: 'Sushi Salmon Cheese Roll' },
    { category: 'sushi', id: 'sushi-temari-mini', idLabel: 'Temari Sushi Bola Mini' },
    { category: 'mochi', id: 'mochi-klasik-manis', idLabel: 'Mochi Cokelat & Kacang' },
    { category: 'mochi', id: 'mochi-mangga-lumer', idLabel: 'Mochi Mangga Krim Lumer' },
    { category: 'mochi', id: 'mochi-box-komplit', idLabel: 'Box Mochi Campur (Isi 9)' },
  ];

  return (
    <>
      {/* Bagian F: Tentang Kami (Editorial 2 Kolom) */}
      <section
        id="tentang"
        className="bg-[#FDF4EF] py-16 transition-colors duration-300 dark:bg-[#14100E] sm:py-24"
      >
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#241C18] bg-[#FAF0EA] p-3 transition-colors dark:border-[#FAF3E6]/20 dark:bg-[#221A16]">
              <ResilientImage
                src={ABOUT_IMAGE}
                alt={
                  lang === 'en'
                    ? 'Assorted homemade soft mochi from Sumoci Pandeglang'
                    : 'Aneka mochi lembut warna-warni buatan Sumoci Pandeglang'
                }
                fallbackLabel="Mochi Sumoci Pandeglang"
                className="aspect-[4/3.5] w-full rounded-2xl object-cover object-center"
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="flex items-center gap-4">
              <span className="h-16 w-16 shrink-0 overflow-hidden rounded-full">
                <img
                  src={BRAND_LOGO}
                  alt="Logo resmi Sumoci"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#E85535] dark:text-[#F07356]">
                  {t.eyebrow}
                </p>
                <h2 className="font-display headline-tight mt-1 text-3xl font-extrabold text-[#241C18] dark:text-[#FAF3E6] sm:text-4xl">
                  {t.heading}
                </h2>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#5C4E47] dark:text-[#CFC3B8]">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#241C18]/12 pt-6 dark:border-[#FAF3E6]/12 sm:grid-cols-3">
              <div>
                <p className="font-display text-sm font-extrabold text-[#241C18] dark:text-[#FAF3E6]">
                  {t.pillar1Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C4E47] dark:text-[#CFC3B8]">
                  {t.pillar1Desc}
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-extrabold text-[#241C18] dark:text-[#FAF3E6]">
                  {t.pillar2Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C4E47] dark:text-[#CFC3B8]">
                  {t.pillar2Desc}
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-extrabold text-[#241C18] dark:text-[#FAF3E6]">
                  {t.pillar3Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C4E47] dark:text-[#CFC3B8]">
                  {t.pillar3Desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bagian G: Banner CTA Besar + Kontak & Google Maps */}
      <section
        id="lokasi"
        className="bg-[#FAF0EA] py-16 transition-colors duration-300 dark:bg-[#1A1411] sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Banner CTA Penutup */}
          <div className="rounded-3xl border border-[#241C18] bg-[#E85535] px-5 py-9 text-white dark:border-[#FAF3E6]/15 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-white/80">
                  {t.ctaEyebrow}
                </p>
                <h2 className="font-display headline-tight mt-2 text-3xl font-extrabold sm:text-4xl">
                  {t.ctaHeading}
                </h2>
                <p className="mt-3 text-base text-white/90">{t.ctaDesc}</p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#DCE35B] px-7 py-3.5 text-sm font-extrabold text-[#241C18] transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.ctaWa}</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-white bg-transparent px-6 py-3.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-white/10"
                >
                  <span>{t.ctaCart}</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3 Jalur Komunikasi & Peta Interaktif */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Jalur 1 & 2: WhatsApp + Form Email Inquiry */}
            <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
              {/* Jalur 1: WhatsApp Langsung */}
              <div className="rounded-3xl border border-[#241C18]/12 bg-[#FDF4EF] p-5 transition-colors dark:border-[#FAF3E6]/12 dark:bg-[#221A16] sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#241C18] bg-[#DCE35B] text-[#241C18]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-[#5C4E47] dark:text-[#CFC3B8]">
                    {t.waCardBadge}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-xl font-extrabold text-[#241C18] dark:text-[#FAF3E6]">
                  {t.waCardTitle}
                </h3>
                <p className="mt-1 text-sm text-[#5C4E47] dark:text-[#CFC3B8]">{t.waCardDesc}</p>
                <p className="font-display mt-3 text-lg font-extrabold tabular-nums text-[#E85535] dark:text-[#F07356]">
                  {WHATSAPP_DISPLAY}
                </p>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex max-w-full items-center justify-center rounded-full bg-[#241C18] px-5 py-3 text-center text-sm font-bold text-[#FDF4EF] transition-colors hover:bg-[#3A2E28] dark:bg-[#DCE35B] dark:text-[#241C18] dark:hover:bg-[#E7EE78] sm:px-6"
                >
                  {t.waCardBtn} ({WHATSAPP_DISPLAY})
                </a>
              </div>

              {/* Jalur 2: Kirim Email / Inquiry Kerjasama */}
              <div
                id="kontak-email"
                className="rounded-3xl border border-[#241C18]/12 bg-[#FDF4EF] p-5 transition-colors dark:border-[#FAF3E6]/12 dark:bg-[#221A16] sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#241C18]/20 bg-[#FAF0EA] text-[#E85535] dark:border-[#FAF3E6]/18 dark:bg-[#14100E] dark:text-[#F07356]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="min-w-0 break-all text-xs font-semibold text-[#5C4E47] underline decoration-[#241C18]/30 underline-offset-4 hover:text-[#241C18] dark:text-[#CFC3B8] dark:decoration-[#FAF3E6]/30 dark:hover:text-[#FAF3E6]"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>

                <h3 className="font-display mt-4 text-xl font-extrabold text-[#241C18] dark:text-[#FAF3E6]">
                  {t.emailTitle}
                </h3>
                <p className="mt-1 text-sm text-[#5C4E47] dark:text-[#CFC3B8]">{t.emailDesc}</p>

                <form onSubmit={handleEmailSubmit} className="mt-4 space-y-3">
                  <div>
                    <label htmlFor="inquiry-name" className="sr-only">
                      {t.namePlaceholder}
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full rounded-2xl border border-[#241C18]/20 bg-white px-4 py-2.5 text-sm text-[#241C18] placeholder:text-[#5C4E47]/60 focus:border-[#E85535] focus:outline-none dark:border-[#FAF3E6]/15 dark:bg-[#14100E] dark:text-[#FAF3E6] dark:placeholder:text-[#CFC3B8]/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-email" className="sr-only">
                      {t.emailPlaceholder}
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      className="w-full rounded-2xl border border-[#241C18]/20 bg-white px-4 py-2.5 text-sm text-[#241C18] placeholder:text-[#5C4E47]/60 focus:border-[#E85535] focus:outline-none dark:border-[#FAF3E6]/15 dark:bg-[#14100E] dark:text-[#FAF3E6] dark:placeholder:text-[#CFC3B8]/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-subject" className="sr-only">
                      {t.subjectPlaceholder}
                    </label>
                    <input
                      id="inquiry-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={t.subjectPlaceholder}
                      className="w-full rounded-2xl border border-[#241C18]/20 bg-white px-4 py-2.5 text-sm text-[#241C18] placeholder:text-[#5C4E47]/60 focus:border-[#E85535] focus:outline-none dark:border-[#FAF3E6]/15 dark:bg-[#14100E] dark:text-[#FAF3E6] dark:placeholder:text-[#CFC3B8]/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="inquiry-message" className="sr-only">
                      {t.msgPlaceholder}
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={3}
                      value={messageBody}
                      onChange={(e) => {
                        setMessageBody(e.target.value);
                        if (statusError) setStatusError('');
                      }}
                      placeholder={t.msgPlaceholder}
                      className="w-full rounded-2xl border border-[#241C18]/20 bg-white px-4 py-2.5 text-sm text-[#241C18] placeholder:text-[#5C4E47]/60 focus:border-[#E85535] focus:outline-none dark:border-[#FAF3E6]/15 dark:bg-[#14100E] dark:text-[#FAF3E6] dark:placeholder:text-[#CFC3B8]/50"
                    />
                  </div>

                  {statusError && (
                    <p className="text-xs font-semibold text-[#E85535] dark:text-[#F07356]" role="alert">
                      {statusError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sendStatus === 'sending'}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#241C18] bg-[#241C18] px-5 py-3 text-sm font-bold text-[#FDF4EF] transition-colors hover:border-[#E85535] hover:bg-[#E85535] disabled:opacity-60 dark:border-[#DCE35B] dark:bg-[#DCE35B] dark:text-[#241C18] dark:hover:border-[#E85535] dark:hover:bg-[#E85535] dark:hover:text-white"
                  >
                    {sendStatus === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>{t.sendingBtn}</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>{t.submitBtn}</span>
                      </>
                    )}
                  </button>

                  {/* Jalur cepat Gmail Web & salin alamat email */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                    <a
                      href={gmailComposeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-[#E85535] underline-offset-4 hover:underline dark:text-[#F07356]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.directGmail}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_EMAIL, 'email')}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#5C4E47] hover:text-[#241C18] dark:text-[#CFC3B8] dark:hover:text-[#FAF3E6]"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#241C18] dark:text-[#DCE35B]" aria-hidden="true" />
                          <span className="text-[#241C18] dark:text-[#DCE35B]">{t.emailCopied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.copyEmail}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Status hasil pengiriman & opsi alternatif */}
                {sendStatus === 'sent' && (
                  <div
                    role="status"
                    className="mt-4 rounded-2xl border border-[#241C18] bg-[#DCE35B] p-4 text-xs text-[#241C18]"
                  >
                    <p className="font-display text-sm font-extrabold">{t.sentTitle}</p>
                    <p className="mt-1 leading-relaxed">
                      {t.sentDesc} <span className="font-bold">{CONTACT_EMAIL}</span>. {t.sentDescEnd}
                    </p>
                  </div>
                )}

                {(sendStatus === 'needs_activation' || sendStatus === 'fallback') && (
                  <div
                    role="status"
                    className="mt-4 rounded-2xl border border-[#241C18]/20 bg-white p-4 text-xs text-[#241C18] dark:border-[#FAF3E6]/15 dark:bg-[#14100E] dark:text-[#FAF3E6]"
                  >
                    <p className="font-display text-sm font-extrabold">
                      {sendStatus === 'needs_activation' ? t.activationTitle : t.fallbackTitle}
                    </p>
                    <p className="mt-1 leading-relaxed text-[#5C4E47] dark:text-[#CFC3B8]">
                      {sendStatus === 'needs_activation'
                        ? `${t.activationDescPrefix} ${CONTACT_EMAIL}. ${t.activationDescSuffix}`
                        : `${t.fallbackDescPrefix} ${CONTACT_EMAIL} ${t.fallbackDescSuffix}`}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={gmailComposeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#E85535] px-4 py-2 font-bold text-white hover:bg-[#D44627]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.openGmailBtn}</span>
                      </a>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#241C18]/25 bg-[#FDF4EF] px-4 py-2 font-bold text-[#241C18] hover:bg-[#FAF0EA] dark:border-[#FAF3E6]/20 dark:bg-[#221A16] dark:text-[#FAF3E6] dark:hover:bg-[#2E231D]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.mailAppBtn}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(fullBody, 'body')}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#241C18]/25 bg-[#FDF4EF] px-4 py-2 font-bold text-[#241C18] hover:bg-[#FAF0EA] dark:border-[#FAF3E6]/20 dark:bg-[#221A16] dark:text-[#FAF3E6] dark:hover:bg-[#2E231D]"
                      >
                        {copiedField === 'body' ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.copiedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.copyBodyBtn}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Jalur 3: Kunjungi Toko Kami + Embed Google Maps Pandeglang */}
            <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-[#241C18]/12 bg-[#FDF4EF] p-5 transition-colors dark:border-[#FAF3E6]/12 dark:bg-[#221A16] sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#E85535] dark:text-[#F07356]">
                      {t.visitEyebrow}
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-extrabold text-[#241C18] dark:text-[#FAF3E6]">
                      {t.visitTitle}
                    </h3>
                  </div>

                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-full bg-[#E85535] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#D44627] sm:self-auto"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>{t.openMapsBtn}</span>
                  </a>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 border-y border-[#241C18]/10 py-4 dark:border-[#FAF3E6]/10 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#E85535] dark:text-[#F07356]"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-[#5C4E47] dark:text-[#CFC3B8]">{STORE_ADDRESS}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#E85535] dark:text-[#F07356]"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-medium text-[#241C18] dark:text-[#FAF3E6]">
                      {t.storeHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Embed Google Maps Interaktif */}
              <div className="mt-5 overflow-hidden rounded-2xl border border-[#241C18]/15 bg-[#FAF0EA] dark:border-[#FAF3E6]/15 dark:bg-[#14100E]">
                <iframe
                  title={
                    lang === 'en'
                      ? 'Sumoci Shop Location Map in Pandeglang, Banten'
                      : 'Peta Lokasi Kedai Sumoci di Pandeglang, Banten'
                  }
                  src="https://maps.google.com/maps?q=Pandeglang,+Banten&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="h-[320px] w-full border-0 dark:brightness-90 dark:contrast-105 sm:h-[380px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer 4-Kolom Berpola Lingkaran Geometris */}
      <footer className="relative overflow-hidden bg-[#241C18] text-[#FAF3E6] transition-colors duration-300 dark:bg-[#100C0A]">
        {/* Pola geometris lingkaran saling bertaut halus */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        >
          <defs>
            <pattern
              id="sumociShippouPattern"
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="28" cy="28" r="28" fill="none" stroke="#D4A65A" strokeWidth="1" />
              <circle cx="0" cy="0" r="28" fill="none" stroke="#D4A65A" strokeWidth="1" />
              <circle cx="56" cy="0" r="28" fill="none" stroke="#D4A65A" strokeWidth="1" />
              <circle cx="0" cy="56" r="28" fill="none" stroke="#D4A65A" strokeWidth="1" />
              <circle cx="56" cy="56" r="28" fill="none" stroke="#D4A65A" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#sumociShippouPattern)" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1240px] px-5 pt-14 pb-8 sm:px-8 sm:pt-16">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Kolom 1: Brand + Deskripsi + Tombol Pill WhatsApp */}
            <div className="lg:col-span-4">
              <a
                href="#beranda"
                className="inline-flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A65A]"
              >
                <span className="h-12 w-12 shrink-0 overflow-hidden rounded-full">
                  <img
                    src={BRAND_LOGO}
                    alt="Logo resmi sumoci"
                    className="h-full w-full object-contain"
                  />
                </span>
                <div>
                  <span className="font-wordmark block text-2xl font-extrabold leading-none lowercase text-[#FAF3E6]">
                    sumoci
                  </span>
                  <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4A65A]">
                    Sushi &bull; Mochi
                  </span>
                </div>
              </a>

              <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#FAF3E6]/75">
                {t.footerDesc}
              </p>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center whitespace-nowrap rounded-full border border-[#FAF3E6]/25 bg-[#241C18]/70 px-6 py-2.5 text-sm font-medium text-[#FAF3E6] transition-colors duration-150 hover:border-[#D4A65A] hover:text-[#D4A65A]"
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </div>

            {/* Kolom 2: Menu Pilihan */}
            <div className="lg:col-span-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C99B52]">
                {t.footerMenuHead}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF3E6]/85">
                {footerMenuItems.map((entry) => {
                  const label =
                    lang === 'en'
                      ? MENU_TRANSLATIONS_EN[entry.id]?.name ?? entry.idLabel
                      : entry.idLabel;
                  return (
                    <li key={entry.id}>
                      <button
                        type="button"
                        onClick={() => onSelectMenu(entry.category, entry.id)}
                        className="cursor-pointer text-left transition-colors hover:text-[#D4A65A]"
                      >
                        {label}
                      </button>
                    </li>
                  );
                })}
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectMenu('semua')}
                    className="cursor-pointer text-left font-medium text-[#FAF3E6] transition-colors hover:text-[#D4A65A]"
                  >
                    {t.footerAllProducts}
                  </button>
                </li>
              </ul>
            </div>

            {/* Kolom 3: Layanan */}
            <div className="lg:col-span-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C99B52]">
                {t.footerServicesHead}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF3E6]/85">
                <li>
                  <a href="#cara-pesan" className="transition-colors hover:text-[#D4A65A]">
                    {t.footerOrderGuide}
                  </a>
                </li>
                <li>
                  <a href="#lokasi" className="transition-colors hover:text-[#D4A65A]">
                    {t.footerFindStore}
                  </a>
                </li>
                <li>
                  <a href="#keunggulan" className="transition-colors hover:text-[#D4A65A]">
                    {t.footerFreshness}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPartnership(
                        lang === 'en'
                          ? 'Consignment / Reseller Partnership'
                          : 'Kerjasama Titip Jual / Mitra Reseller'
                      )
                    }
                    className="cursor-pointer text-left transition-colors hover:text-[#D4A65A]"
                  >
                    {t.footerReseller}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPartnership(
                        lang === 'en'
                          ? 'Event & Gathering Snack Box Partnership'
                          : 'Kerjasama Snack Box Acara & Arisan'
                      )
                    }
                    className="cursor-pointer text-left transition-colors hover:text-[#D4A65A]"
                  >
                    {t.footerSnackBox}
                  </button>
                </li>
                <li>
                  <a href="#tentang" className="transition-colors hover:text-[#D4A65A]">
                    {t.footerAboutTeam}
                  </a>
                </li>
                <li>
                  <a href="#testimoni" className="transition-colors hover:text-[#D4A65A]">
                    {t.footerTestimonials}
                  </a>
                </li>
              </ul>
            </div>

            {/* Kolom 4: Kedai & Kontak */}
            <div className="lg:col-span-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C99B52]">
                {t.footerContactHead}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF3E6]/85">
                <li>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#D4A65A]"
                  >
                    {t.footerStoreName}
                  </a>
                </li>
                <li>
                  <a href="#lokasi" className="transition-colors hover:text-[#D4A65A]">
                    {t.footerHoursShort}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="cursor-pointer text-left transition-colors hover:text-[#D4A65A]"
                  >
                    {t.footerCart} ({totalItems})
                  </button>
                </li>
                <li>
                  <a
                    href="#kontak-email"
                    className="break-all transition-colors hover:text-[#D4A65A]"
                  >
                    Email {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#D4A65A]"
                  >
                    {t.footerQuickWa}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Baris Hak Cipta & Catatan Harga */}
          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#FAF3E6]/10 pt-6 text-xs text-[#FAF3E6]/55 sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} {t.footerCopyright}
            </p>
            <p>{t.footerPriceNote}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
