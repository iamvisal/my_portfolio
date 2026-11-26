import Image from "next/image";
import { ArrowUpRight, Eye, ShieldCheck } from "lucide-react";
import { formatMonthYear } from "@/lib/utils";
import type { Certification } from "@/types";
export function CertificationCard({ certification }: { certification: Certification }) {
  const {
    id,
    name,
    issuer,
    credentialId,
    issueDate,
    expirationDate,
    certificateImage,
    viewUrl,
    verificationUrl,
  } = certification;

  const viewHref = viewUrl ?? certificateImage?.src;

  const meta = [
    credentialId,
    expirationDate
      ? `valid through ${formatMonthYear(expirationDate)}`
      : issueDate
        ? `issued ${formatMonthYear(issueDate)}`
        : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      aria-labelledby={`certification-${id}-title`}
      className="flex h-full flex-col gap-4 rounded-card border border-border bg-background p-5 transition-[border-color,box-shadow] duration-200 hover:border-accent/30 hover:shadow-card-hover motion-reduce:transition-none"
    >
      {certificateImage && viewHref ? (
        <a
          href={viewHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${name} certificate (opens in a new tab)`}
          className="block overflow-hidden rounded-control border border-border bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Image
            src={certificateImage.src}
            alt={certificateImage.alt ?? `${name} certificate`}
            width={800}
            height={600}
            sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 100vw"
            className="aspect-[4/3] w-full object-contain"
          />
        </a>
      ) : (
        <span
          aria-hidden="true"
          className="flex aspect-[4/3] w-full items-center justify-center rounded-control border border-border bg-accent-soft text-accent"
        >
          <ShieldCheck className="size-10" />
        </span>
      )}

      <div className="grid min-w-0 gap-2">
        <div>
          <h4
            id={`certification-${id}-title`}
            className="break-words text-base font-semibold leading-snug tracking-tight"
          >
            {name}
          </h4>
          <p className="mt-1 text-sm text-muted">{issuer}</p>
        </div>

        {meta && (
          <p className="font-mono text-xs not-italic leading-relaxed text-muted">{meta}</p>
        )}
        {(viewHref || verificationUrl) && (
          <ul aria-label={`${name} resources`} className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {viewHref && (
              <li>
                <a
                  href={viewHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${name} certificate (opens in a new tab)`}
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Eye className="size-4" aria-hidden="true" />
                  View
                </a>
              </li>
            )}

            {verificationUrl && (
              <li>
                <a
                  href={verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Verify ${name} credential (opens in a new tab)`}
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Verify credential
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </li>
            )}
          </ul>
        )}
      </div>
    </article>
  );
}