type DataLayerWindow = Window & { dataLayer?: unknown[] };

/**
 * Tells Google Tag Manager that a lead was accepted (custom event "generate_lead").
 * Only the form's name is sent: never add the visitor's name, number or city here.
 */
export function trackLead(formSource: string) {
  const w = window as DataLayerWindow;
  (w.dataLayer ??= []).push({ event: 'generate_lead', form_source: formSource });
}
