---
rule: clean-code/edge-functions
title: Edge Functions - Small, Stateless, Clear
category: clean-code
scope: [general]
priority: recommended
applies-to: [typescript, javascript]
tags: [edge-functions, supabase, deno, serverless, API, security]
---

# Edge Functions - Small, Stateless, Clear

**Goal**: Supabase/Deno functions that are reliable, secure, and maintainable.

---

## Core Principles

1. **Web APIs Only**: `Request`, `Response`, `URL`, `fetch`, `crypto.subtle`
2. **Stateless & Idempotent**: Design for retries; no in-memory caches
3. **Guard Upfront**: CORS, auth, method checks -> early returns
4. **Validate All Inputs**: Zod schemas; fail fast with 4xx
5. **RLS-First**: Per-request client with caller JWT

---

## Standard Handler Pattern

```typescript
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { corsHeaders } from '../_shared/cors.ts';
import { createClient } from '../_shared/supabase-client.ts';

serve(async (req: Request) => {
  // 1. CORS preflight (early return)
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // 2. Method check (early return)
  if (req.method !== 'POST') {
    return json(405, { error: 'Method Not Allowed' });
  }

  // 3. Auth check (early return)
  const token = bearer(req);
  if (!token) {
    return json(401, { error: 'Missing bearer token' });
  }

  try {
    // 4. Create per-request client (RLS!)
    const supabase = createClient(token);

    // 5. Validate input
    const body = await req.json();
    const parsed = InputSchema.safeParse(body);
    if (!parsed.success) {
      return json(400, { error: 'Invalid input', details: parsed.error });
    }

    // 6. Business logic
    const result = await processRequest(supabase, parsed.data);

    // 7. Success response
    return json(200, { data: result });

  } catch (error) {
    console.error('[ERROR]', error);
    return json(500, { error: 'Internal server error' });
  }
});
```

---

## CORS Headers (Use Shared!)

**ALWAYS import from `_shared/cors.ts`**. Never redefine!

```typescript
// BAD: Defining locally
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  // ...
};

// GOOD: Import shared
import { corsHeaders } from '../_shared/cors.ts';
```

**_shared/cors.ts**:
```typescript
export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'authorization,content-type,x-client-info,apikey',
};
```

---

## Response Helpers

```typescript
// Consistent JSON responses
function json(status: number, data: unknown): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  });
}

// Bearer token extraction
function bearer(req: Request): string | undefined {
  const auth = req.headers.get('authorization');
  return auth?.startsWith('Bearer ') ? auth.slice(7) : undefined;
}
```

---

## Input Validation with Zod

```typescript
import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts';

// Define schema
const InputSchema = z.object({
  userId: z.string().uuid(),
  action: z.enum(['init', 'save', 'submit']),
  data: z.record(z.unknown()).optional(),
});

// Validate in handler
const parsed = InputSchema.safeParse(body);
if (!parsed.success) {
  return json(400, {
    error: 'Validation failed',
    details: parsed.error.flatten(),
  });
}

// TypeScript now knows the type!
const { userId, action, data } = parsed.data;
```

---

## Per-Request Supabase Client (RLS!)

**CRITICAL**: Create client with user's JWT for RLS enforcement.

```typescript
// BAD: Shared client (bypasses RLS!)
import { supabase } from './client.ts';

// GOOD: Per-request client
import { createClient } from '../_shared/supabase-client.ts';

const supabase = createClient(req.headers.get('Authorization'));

// Now RLS policies apply to this user!
const { data, error } = await supabase
  .from('user_data')
  .select('*'); // Only returns user's own data
```

**_shared/supabase-client.ts**:
```typescript
import { createClient as supabaseCreateClient } from '@supabase/supabase-js';

export function createClient(authHeader: string | null) {
  return supabaseCreateClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_ANON_KEY')!,
    {
      global: {
        headers: authHeader ? { Authorization: authHeader } : {},
      },
    }
  );
}
```

---

## Structured Logging

```typescript
// Include request context
function log(level: 'INFO' | 'ERROR', message: string, context: object) {
  console.log(JSON.stringify({
    level,
    message,
    timestamp: new Date().toISOString(),
    ...context,
  }));
}

// Usage
log('INFO', 'Request received', { userId, action, requestId });
log('ERROR', 'Failed to save', { error: error.message, userId });
```

---

## Error Handling Pattern

```typescript
// Custom error types
class ValidationError extends Error {
  constructor(message: string, public details: unknown) {
    super(message);
  }
}

class AuthError extends Error {}

// Handler with error mapping
try {
  const result = await processRequest(input);
  return json(200, { data: result });

} catch (error) {
  if (error instanceof ValidationError) {
    return json(400, { error: error.message, details: error.details });
  }
  if (error instanceof AuthError) {
    return json(401, { error: 'Unauthorized' });
  }

  console.error('[UNEXPECTED]', error);
  return json(500, { error: 'Internal server error' });
}
```

---

## Secrets Management

```typescript
// Access secrets via Deno.env
const apiKey = Deno.env.get('OPENAI_API_KEY');
if (!apiKey) {
  throw new Error('OPENAI_API_KEY not configured');
}

// NEVER log secrets!
console.log(apiKey); // BAD

// NEVER return secrets in response!
return json(200, { key: apiKey }); // BAD
```

**Set secrets**:
```bash
supabase secrets set SECRET_NAME=value --linked
```

---

## Project Structure

```
supabase/functions/
  _shared/                    # Shared utilities
    supabase-client.ts        # Per-request client
    cors.ts                   # CORS headers
    utils.ts                  # Common helpers

  feature-init/               # Individual function
    index.ts                  # Entry point

  feature-save-response/
    index.ts
```

---

## Checklist

Before deploying edge functions:

- [ ] CORS preflight handled (early return)?
- [ ] Auth header validated (early return)?
- [ ] Input validated with Zod?
- [ ] Per-request Supabase client (not shared)?
- [ ] Structured error responses (4xx for client, 5xx for server)?
- [ ] No secrets logged or returned?
- [ ] Using shared `corsHeaders` (not redefined)?
- [ ] Structured logging with request context?
