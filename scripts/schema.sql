CREATE TABLE IF NOT EXISTS enquiry_delivery (
  ref text PRIMARY KEY, destination text NOT NULL,
  payload text, state text NOT NULL DEFAULT 'ready',
  attempts integer NOT NULL DEFAULT 0,
  due timestamptz NOT NULL DEFAULT now(),
  expires timestamptz NOT NULL,
  created timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS pending_enquiry ON enquiry_delivery(due) WHERE payload IS NOT NULL;
CREATE TABLE IF NOT EXISTS enquiry_rates (
  bucket text PRIMARY KEY, hits integer NOT NULL, expires timestamptz NOT NULL
);
