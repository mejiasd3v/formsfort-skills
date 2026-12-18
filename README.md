# FormsFort for coding agents

Add an email contact form, quote request or waitlist to a static website. Your agent prepares the code and checks activation. You confirm by email and keep the private inbox key.

[Setup guide](https://www.formsfort.com/agents/) · [Pricing](https://www.formsfort.com/pricing/) · [Privacy](https://www.formsfort.com/privacy/) · [Support](https://www.formsfort.com/help/)

## Install the skill

From your project directory, run the following command and choose your coding agent.

```sh
npx skills add mejiasd3v/formsfort-skills
```

You can also read [SKILL.md](skills/formsfort-form-setup/SKILL.md) directly. Try this request.

> Add an accessible contact form that matches my site. Reuse an existing endpoint. If we need a new one, ask me before sending an approval email. Check activation and test the form locally without sending real data.

## Connect over MCP

Choose Streamable HTTP and enter `https://www.formsfort.com/mcp`. No npm token, password or local server is needed.

| Tool | Purpose |
| --- | --- |
| `create_form` | Reserve a draft with email approval. Pass the site domain, email, UUID v4 requestId and ownerConsent only after permission. |
| `get_form_status` | Look up a public slug. Wait for active before publishing. |
| `get_form_snippet` | Supply a slug and choose html, astro, react or nextjs and contact, quote or waitlist. No test message is sent. |

## Use the terminal

From this repository with Node 22+, run signup once, with your own email and website hostname. Keep the returned requestId. If DNS verification is required, publish the exact TXT record returned and repeat the same command with `--request-id UUID`. Check the form ID in your email, approve it and save your recovery key in a password manager.

```sh
node bin/formsfort.mjs signup --email owner@example.org --domain example.org --approve-email
node bin/formsfort.mjs status ff_PUBLIC_ID
```

Use [the HTTP API](https://www.formsfort.com/auth.md) to integrate with another tool. Drafts expire in 24 hours. An owner may have one free workspace. Never paste recovery keys, approval links or payment details into an agent.

## Working examples

Replace `REPLACE_WITH_PUBLIC_SLUG` with the public slug beginning with `ff_`. These examples use a native form POST and the hosted success page. There is no client-side dependency. Keep the hidden botcheck field empty.

| Project | Where to put the file |
| --- | --- |
| [Plain HTML and GitHub Pages](examples/html/index.html) | Copy the form into a static page. |
| [React](examples/react/ContactForm.jsx) | Import ContactForm and render it inside your page. |
| [Next.js](examples/nextjs/page.jsx) | Place in app/contact/page.jsx in an App Router project. |
| [Astro](examples/astro/contact.astro) | Place in src/pages/contact.astro. |

For a waitlist keep the email field and remove the message. For a quote request change the message label to “Project details” and add a text input named budget. Check the form locally with a mock. Every real submission consumes quota and may send email or trigger a webhook.

## Choosing a backend

The free hosted plan includes one endpoint, up to 250 submissions each month, a 30-day inbox and email notifications with a footer. Pro at $9 per month or Founder at $29 once adds unlimited forms, JSON webhooks and emails without a promotional footer. Email safety limits apply. FormsFort accepts text fields and JSON up to 32 KiB. Choose another service for attachments, sensitive data or a self-hosting requirement.

Maintained by the FormsFort developer with AI assistance. This repository contains the setup skill and examples. Report integration issues without posting any private form data.
