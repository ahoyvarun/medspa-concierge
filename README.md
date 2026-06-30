# After-Hours Booking Concierge — deploy guide

This folder is a complete, hostable version of the demo. Once it's live, you get a public link
you can paste into your outreach emails ("talk to it here: …"). The same files re-skin for any
client by editing one paragraph.

## Files
```
medspa-concierge/
├── index.html      ← the widget (front-end). The clinic's brief lives near the bottom in SYSTEM_BRIEF.
└── api/
    └── chat.js     ← the server proxy that holds your API key safely
```

## What you need
1. A free Anthropic API key — console.anthropic.com → API keys.
2. A free host that runs serverless functions. **Vercel** is the simplest for this layout.

## Deploy on Vercel (≈10 minutes)
1. Go to vercel.com, sign up, click **Add New → Project**.
2. Either drag this whole `medspa-concierge` folder in, or push it to a GitHub repo and import it.
3. Before (or right after) the first deploy, open **Settings → Environment Variables** and add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: *your key* — you paste it here, in Vercel's own dashboard. It never goes in the code.
4. Deploy. You'll get a URL like `https://medspa-concierge.vercel.app`. **That's your demo link.**

## Re-skinning for a new client (the productized part)
1. Open `index.html`, find `const SYSTEM_BRIEF = ...` near the bottom.
2. Replace the clinic facts (name, treatments, hours, pricing ranges) with the new client's.
3. Change the name/initial in the header and the colors at the top (`--plum`, `--champagne`) if you want.
4. Re-deploy (or deploy a second copy). Two minutes of work per client.

## Cost
On the `claude-haiku-4-5` model set in `chat.js`, a typical full conversation costs a fraction
of a cent. A busy clinic doing hundreds of chats a month is still a couple of dollars. Swap to
`claude-sonnet-4-6` if a client wants richer answers and can absorb a bit more cost.

## One safety note
The API key is yours and lives only in your host's environment settings. Don't paste it into the
code, don't commit it to GitHub, and don't share it. If a key ever leaks, rotate it in the console.
