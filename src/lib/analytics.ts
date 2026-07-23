/**
 * Capa de analytics desacoplada. La UI solo llama a track(); el destino real
 * (GA4/GTM/Clarity) se conecta en fases posteriores implementando un
 * AnalyticsSink y registrándolo con setAnalyticsSink() — sin tocar la UI.
 * Nunca se envía información personal.
 */
export type AnalyticsEvent =
  | 'hero_cta_click'
  | 'nav_click'
  | 'world_select'
  | 'experience_open'
  | 'event_select'
  | 'article_select'
  | 'map_interaction'
  | 'visit_cta_click'
  | 'newsletter_intent'

export type AnalyticsProps = Record<string, string | number | boolean>

export interface AnalyticsSink {
  track(event: AnalyticsEvent, props?: AnalyticsProps): void
}

/** Sink por defecto: visible en desarrollo, silencioso en producción. */
const devSink: AnalyticsSink = {
  track(event, props) {
    if (import.meta.env.DEV) console.debug('[analytics]', event, props ?? {})
  },
}

let sink: AnalyticsSink = devSink

export function setAnalyticsSink(next: AnalyticsSink): void {
  sink = next
}

export function track(event: AnalyticsEvent, props?: AnalyticsProps): void {
  try {
    sink.track(event, props)
  } catch {
    /* analytics nunca debe romper la UI */
  }
}
