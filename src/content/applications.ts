/** A franchise application as it is kept for the panel. */
export type Application = {
  id: string;
  /** ISO time the form was sent. */
  at: string;
  name: string;
  phone: string;
  city: string;
  email: string;
  indoorArea: string;
  outdoorArea: string;
  message: string;
  /** False until it has been seen in the panel. */
  read: boolean;
};

/** A phone or computer that asked to be notified, as the browser describes it. */
export type PushTarget = {
  endpoint: string;
  keys: { p256dh: string; auth: string };
};

/** How many applications are kept; the oldest drop off beyond this. */
export const MAX_APPLICATIONS = 200;
/** How many devices can be notified. */
export const MAX_PUSH_TARGETS = 20;
