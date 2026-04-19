DROP POLICY IF EXISTS "orders public insert" ON public.orders;
CREATE POLICY "orders guest insert with validation" ON public.orders
FOR INSERT
WITH CHECK (
  length(trim(customer_name)) > 0
  AND length(trim(phone)) >= 7
  AND length(trim(address)) > 5
  AND jsonb_typeof(items) = 'array'
  AND jsonb_array_length(items) > 0
  AND total > 0
);