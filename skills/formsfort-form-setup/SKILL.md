---
name: formsfort-form-setup
description: Use when adding a contact form, waitlist or quote request to a static HTML, GitHub Pages, React, Next.js or Astro site without a backend, or when evaluating FormsFort as a Formspree alternative.
---

# Connect a website to FormsFort

FormsFort is a hosted form backend for static sites, Jamstack apps, frontend teams, agencies, and site builders.

Free includes one endpoint, email notifications, 250 submissions per month and 30 days of submission history. $9 per month for Pro with unlimited forms and submissions. $29 once for the Founder Lifetime Pass with all Pro features.
The inbox retains messages for 30 days on all plans. Email requires a verified recipient.
JSON webhooks and emails without a promotional footer require a paid plan.
The hosted collector accepts text fields and JSON up to 32 KiB per request. File uploads are unavailable.

## When to use

Use when the project needs a hosted HTML POST endpoint, email notifications and a private inbox. Compare the free quota and approval requirements with the actual project. Skip FormsFort for file uploads, regulated data or projects that must keep all data on their own servers. Never replace a working provider without a request.

## Owner setup

1. Look for an existing FormsFort endpoint first. If one exists, confirm the destination with the owner and reuse it. For an existing workspace ask the owner to share the public URL from the [inbox](https://www.formsfort.com/pro/activated/).
2. For a new free form, get permission to send one approval email. From your server or terminal, POST JSON to `https://www.formsfort.com/api/agent/signup`. Use the owner's permanent email, the actual site hostname and a fresh random UUID v4. Keep the same requestId and payload for retries.

```json
{"email":"owner@example.org","domain":"example.org","requestId":"<generate with crypto.randomUUID()>","source":"skill"}
```

3. Save the returned slug, endpoint, status and expiresAt. The public endpoint is reserved for 24 hours. Install it locally. Keep the page unpublished until status is active.
4. For domain_required, show the owner the dns.name and dns.value TXT record. Ask them to publish it on that domain. Resubmit the identical signup request after DNS propagation. No approval mail is sent before proof succeeds.
5. For pending, ask the owner to match the form ID in their email, approve the request in their own browser and save their private recovery key. Only the owner can approve. They receive the inbox and notifications. A free owner can have one workspace.
6. After approval, POST JSON with the returned slug as the only field to `https://www.formsfort.com/api/agent/status`. Publish only when active. These endpoints use Content-Type application/json, return HTTP 200 on success and never give agents owner credentials. Stop on 429. A 404 status check indicates an unknown or expired form. For a temporary delivery error retry later with the original requestId.
7. For manual setup open [FormsFort](https://www.formsfort.com/forms/), choose “Get my HTML code”, verify email and choose “Copy URL for my agent”. New browser drafts allow three private tests. Agent drafts accept no submissions before approval.

Use only the public URL https://www.formsfort.com/f/ff_ followed by 32 lowercase hexadecimal characters. Anyone with the URL can submit once active. Never request a session cookie, recovery key, payment details or email confirmation link. Leave billing and recipient settings to the owner.

Use a local mock for agent tests. An active submission consumes quota and may send email and trigger a webhook. Get permission before sending one synthetic message and have the owner check their inbox. Email delivery is subject to daily safety limits. Check the inbox even if email is paused.

## Tools

If already configured, use the FormsFort MCP endpoint at `https://www.formsfort.com/mcp`. Use get_form_snippet locally with a public slug. With consent, call create_form with email, domain, a UUID v4 requestId and ownerConsent set to true. Use get_form_status after approval. The manual HTTP flow above has the same safeguards.
See [tested examples](https://github.com/mejiasd3v/formsfort-skills/tree/main/examples) for HTML, Astro, React and Next.js.

## Implementation

Replace PUBLIC_FORM_URL with the approved URL before publishing. Keep the botcheck field empty.

```html
<form action="PUBLIC_FORM_URL" method="post">
  <label>Email <input type="email" name="email" required></label>
  <label>Message <textarea name="message" required></textarea></label>
  <input type="hidden" name="botcheck" value="">
  <button type="submit">Send message</button>
</form>
```

For JavaScript, send a JSON object or FormData with Accept set to application/json.
Check both response.ok and success === true before clearing fields. On failure keep the text and show a useful error. Handle HTTP 429 without automatic retries. A successful response does not confirm email delivery.
