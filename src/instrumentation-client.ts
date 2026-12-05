import posthog from 'posthog-js';

// Web analytics (PostHog Cloud EU, project "IT Connect").
// Cookieless: no cookies or local storage, so no consent banner is needed.
// The project key is public by design (it can only send events).
const POSTHOG_KEY = 'phc_xygejtC9f7hEN8Bzqu5sjJ5CHJcPiGCHsa8Tky5gRPNQ';
const PRIVATE_PATHS = ['/back-office', '/login'];

if (process.env.NODE_ENV === 'production') {
  posthog.init(POSTHOG_KEY, {
    api_host: 'https://eu.i.posthog.com',
    defaults: '2025-11-30',
    cookieless_mode: 'always',
    person_profiles: 'identified_only',
    disable_session_recording: true,
    before_send: (event) => {
      const path = event?.properties?.$pathname ?? window.location.pathname;
      return PRIVATE_PATHS.some((p) => path.startsWith(p)) ? null : event;
    },
  });
  posthog.register({ site: 'itconnect.community' });
}
