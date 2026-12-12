import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { SiteData } from '../types';
import {
  DEFAULT_HERO_IMAGE,
  FALLBACK_DATA_URL,
  resolveDataEndpoint,
  resolveImageUrl,
  safeUrl,
} from './utils';

export type FetchStatus = 'loading' | 'ready' | 'error';

export interface SiteContextValue {
  data: SiteData | null;
  status: FetchStatus;
  error: string | null;
  orderUrl: string;
  orderLabel: string;
  heroImageUrl: string;
  retry: () => void;
  resolveAssetUrl: (imageUrl: string | null | undefined) => string | null;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const CONFIGURED_DATA_URL = (import.meta.env.VITE_DATA_URL ?? '').trim();
const FETCH_ENDPOINT = resolveDataEndpoint(CONFIGURED_DATA_URL);

function isSiteData(value: unknown): value is SiteData {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.cafe === 'object' &&
    record.cafe !== null &&
    typeof record.links === 'object' &&
    record.links !== null &&
    Array.isArray(record.categories)
  );
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData | null>(null);
  const [status, setStatus] = useState<FetchStatus>('loading');
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError(null);

    fetch(FETCH_ENDPOINT, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Could not load café details (${response.status}).`);
        }
        const json: unknown = await response.json();
        if (!isSiteData(json)) {
          throw new Error('The café data format was unexpected.');
        }
        let merged: SiteData = json;
        if (FETCH_ENDPOINT !== FALLBACK_DATA_URL) {
          try {
            const localRes = await fetch(FALLBACK_DATA_URL, {
              signal: controller.signal,
              headers: { Accept: 'application/json' },
            });
            if (localRes.ok) {
              const local: unknown = await localRes.json();
              if (isSiteData(local)) {
                merged = {
                  ...json,
                  cafe: {
                    ...json.cafe,
                    address: local.cafe.address,
                    hours: local.cafe.hours,
                  },
                };
              }
            }
          } catch {
            // keep API values if site.json is unavailable
          }
        }
        if (!controller.signal.aborted) {
          setData(merged);
          setStatus('ready');
        }
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to load the menu right now.';
        setError(message);
        setStatus('error');
      });

    return () => {
      controller.abort();
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  const resolveAssetUrl = useCallback(
    (imageUrl: string | null | undefined) =>
      resolveImageUrl(imageUrl, CONFIGURED_DATA_URL),
    [],
  );

  const value = useMemo<SiteContextValue>(() => {
    const rawOrderUrl = data?.links.order?.url ?? '';
    const orderUrl = safeUrl(rawOrderUrl);
    const orderLabel = data?.links.order?.label?.trim() || 'Order now';
    const resolvedHero = resolveAssetUrl(data?.cafe.heroImage);
    const heroImageUrl = resolvedHero ?? DEFAULT_HERO_IMAGE;

    return {
      data,
      status,
      error,
      orderUrl,
      orderLabel,
      heroImageUrl,
      retry,
      resolveAssetUrl,
    };
  }, [data, status, error, retry, resolveAssetUrl]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error('useSite must be used inside a SiteProvider');
  }
  return context;
}