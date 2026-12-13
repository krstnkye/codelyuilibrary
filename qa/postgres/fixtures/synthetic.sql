INSERT INTO codely_accounts (id, email, name, role, password_hash)
VALUES
  ('11111111-1111-4111-8111-111111111111', 'alice@qa.invalid', 'Synthetic Alice', 'user', 'synthetic-not-for-login'),
  ('22222222-2222-4222-8222-222222222222', 'bob@qa.invalid', 'Synthetic Bob', 'user', 'synthetic-not-for-login')
ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, name = EXCLUDED.name;
