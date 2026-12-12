import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildMapEmbedUrl, buildWhatsAppUrl, safeUrl } from '../lib/utils';
import { Button } from './Button';
import { SectionHeading } from './SectionHeading';

export interface VisitSectionProps {
  name: string;
  address: string;
  hours: string;
  phone: string;
  whatsapp: string;
  directionsUrl: string;
  instagramUrl: string;
}

export function VisitSection({
  name,
  address,
  hours,
  phone,
  whatsapp,
  directionsUrl,
  instagramUrl,
}: VisitSectionProps) {
  const mapUrl = buildMapEmbedUrl(address, name);
  const safeDirections = safeUrl(directionsUrl);
  const safeInstagram = safeUrl(instagramUrl);
  const hasWhatsApp = Boolean(whatsapp.trim());
  const whatsAppHref = hasWhatsApp ? buildWhatsAppUrl(whatsapp, '') : '#';

  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="bg-mist py-16 sm:py-24 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              id="visit-heading"
              title="Come hang out with us"
              subtitle="Drop in for a table or find us on the map."
            />

            <dl className="divide-y divide-navy/10 border-t border-b border-navy/10">
              {address ? (
                <div className="py-5 flex items-start gap-4">
                  <MapPin
                    className="h-5 w-5 text-brand mt-1 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <dt className="font-display text-lg font-bold text-navy">
                      Address
                    </dt>
                    <dd className="text-base text-ink/85 leading-relaxed max-w-[36ch]">
                      {address}
                    </dd>
                  </div>
                </div>
              ) : null}

              {hours ? (
                <div className="py-5 flex items-start gap-4">
                  <Clock
                    className="h-5 w-5 text-brand mt-1 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <dt className="font-display text-lg font-bold text-navy">
                      Hours
                    </dt>
                    <dd className="text-base text-ink/85">{hours}</dd>
                  </div>
                </div>
              ) : null}

              {phone ? (
                <div className="py-5 flex items-start gap-4">
                  <Phone
                    className="h-5 w-5 text-brand mt-1 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <dt className="font-display text-lg font-bold text-navy">
                      Phone
                    </dt>
                    <dd className="text-base text-ink/85 tabular-nums">
                      {phone}
                    </dd>
                  </div>
                </div>
              ) : null}
            </dl>

            {safeDirections !== '#' ||
            (hasWhatsApp && whatsAppHref !== '#') ||
            safeInstagram !== '#' ? (
              <div className="flex flex-wrap items-center gap-3">
                {safeDirections !== '#' ? (
                  <Button
                    href={safeDirections}
                    external
                    variant="primary"
                    size="md"
                  >
                    <span>Get directions</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                ) : null}

                {hasWhatsApp && whatsAppHref !== '#' ? (
                  <Button
                    href={whatsAppHref}
                    external
                    variant="outlineDark"
                    size="md"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </Button>
                ) : null}

                {safeInstagram !== '#' ? (
                  <Button
                    href={safeInstagram}
                    external
                    variant="outlineDark"
                    size="md"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    <span>Instagram</span>
                  </Button>
                ) : null}
              </div>
            ) : null}
          </div>

          {mapUrl ? (
            <div className="lg:col-span-7 overflow-hidden rounded-[2rem] border border-navy/10 bg-sky min-h-[300px] sm:min-h-[380px] shadow-[0_8px_28px_rgba(14,34,71,0.08)]">
              <iframe
                title={`Map showing ${name || 'the café'} at ${address}`}
                src={mapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[300px] sm:min-h-[380px] border-0"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
