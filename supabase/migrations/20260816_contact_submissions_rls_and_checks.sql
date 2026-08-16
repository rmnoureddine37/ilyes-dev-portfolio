-- Tighten privileges: anon/authenticated INSERT only
REVOKE ALL ON TABLE public.contact_submissions FROM anon, authenticated;
GRANT INSERT ON TABLE public.contact_submissions TO anon, authenticated;

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions FORCE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Deny public reads" ON public.contact_submissions;
DROP POLICY IF EXISTS "Allow anonymous inserts" ON public.contact_submissions;

CREATE POLICY contact_submissions_insert_anon
  ON public.contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- NOT VALID: existing rows include empty emails from before the column existed
ALTER TABLE public.contact_submissions
  DROP CONSTRAINT IF EXISTS contact_submissions_name_check;
ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_submissions_name_check
  CHECK (char_length(btrim(name)) BETWEEN 1 AND 100) NOT VALID;

ALTER TABLE public.contact_submissions
  DROP CONSTRAINT IF EXISTS contact_submissions_email_check;
ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_submissions_email_check
  CHECK (
    char_length(btrim(email)) BETWEEN 3 AND 254
    AND position('@' IN btrim(email)) > 1
  ) NOT VALID;

ALTER TABLE public.contact_submissions
  DROP CONSTRAINT IF EXISTS contact_submissions_message_check;
ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_submissions_message_check
  CHECK (char_length(btrim(message)) BETWEEN 1 AND 2000) NOT VALID;

ALTER TABLE public.contact_submissions
  DROP CONSTRAINT IF EXISTS contact_submissions_business_check;
ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_submissions_business_check
  CHECK (
    business IS NULL
    OR char_length(btrim(business)) = 0
    OR char_length(btrim(business)) <= 120
  ) NOT VALID;
