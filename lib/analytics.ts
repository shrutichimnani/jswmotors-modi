type DataLayerWindow = Window & { dataLayer?: unknown[] };

/**
 * Tells Google Tag Manager that a lead was accepted (custom event "generate_lead").
 * Only the form's name and purpose are sent: never add the visitor's details here.
 */
export function trackLead(formSource: string, purpose: string) {
  const w = window as DataLayerWindow;
  (w.dataLayer ??= []).push({ event: 'generate_lead', form_source: formSource, form_purpose: purpose });
}
