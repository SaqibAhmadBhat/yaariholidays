-- Initial verified business configuration seed for Yaari Holidays
-- Never inserts synthetic reviews, bookings, or customer data.

insert into public.business_settings (
  id,
  company_name,
  founder_name,
  sales_manager_name,
  primary_phone,
  secondary_phones,
  landline,
  address,
  latitude,
  longitude
)
values (
  1,
  'Yaari Holidays',
  'Mr. Ashiq Hussain',
  'Mr. Ruhaan Nazir Bhat',
  '+91 9797525630',
  array['+91 8899336617', '+91 9149472642'],
  '+91 1951 457824',
  'Near International Airport, Humhama, Srinagar, Jammu and Kashmir – 190021, India',
  34.032953,
  74.741196
)
on conflict (id) do nothing;
