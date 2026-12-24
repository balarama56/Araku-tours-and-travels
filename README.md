# Araku Tours & Travels

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`. Open http://localhost:3000. The Windows configuration selects the installed Next.js WebAssembly compiler for machines that block native SWC. Both build and dev use Webpack.

## Deployment

Optional footer settings include NEXT_PUBLIC_EMAIL, NEXT_PUBLIC_ADDRESS and full HTTPS profile links in NEXT_PUBLIC_INSTAGRAM, NEXT_PUBLIC_FACEBOOK, NEXT_PUBLIC_YOUTUBE and NEXT_PUBLIC_X. Defaults in app/data.ts use the agency's published contact details. Review app/policies/page.tsx and supply the agency's policies before launch.

Set NEXT_PUBLIC_SITE_URL to the production origin without a trailing slash and NEXT_PUBLIC_PHONE to the verified WhatsApp number with country code, digits only. Set these before building. Run `npm run build` and `npm start` on a Node host with persistent private storage. Configure HTTPS. The default canonical origin is http://localhost:3000.

POST /api/enquire appends JSON lines to private/enquiries.jsonl. Only the site operator should have access to this file. Both enquiry forms notify the agency by email when the host has RESEND_API_KEY, ENQUIRY_FROM and ENQUIRY_TO set. Use a Resend sending key and an address on your verified domain. Set ENQUIRY_TO to the agency inbox. Keep all three in server environment variables and restart the server after updating them. Each local entry records emailStatus as accepted, failed or unconfigured. Check failed and unconfigured entries manually, since they are not retried automatically. On read-only hosts the form can still succeed if the provider accepts the email. Replace file storage with a database on ephemeral hosting. Add request limits, spam protection, backup and retention controls before public use. Reconfirm starting prices for two and inclusions against https://www.arakutourpackages.com/tour-packages and contacts against https://www.arakutourpackages.com/contact-us before launch. Replace the sample reviews with approved customer testimonials and photos. Check /contact.vcf after any business changes.

## Architecture

- app/layout.tsx and ui.tsx provide the shared header, navigation and journey markup.
- app/page.tsx assembles the homepage. app/style.css and sections.css control responsive layouts.
- app/scene.ts loads Three.js and GSAP for desktop and mobile motion. A projected relief mesh, GLSL water and haze, procedural birds and a train respond to camera movement and scroll. Phones defer scene loading until the hero decodes, use lighter geometry and fog, and limit drawing buffers to 430,000 pixels. Reduced motion and unavailable WebGL use posters.
- app/data.ts defines destinations and package routes. app/[slug]/page.tsx renders 15 static pages with original copy, metadata and structured data. cards.tsx renders reusable package lists.
- app/planner.tsx provides the illustrative map, gallery and enquiry form. app/api/enquire/route.ts validates submissions.
- app/sitemap.ts and robots.ts provide crawl metadata.
- public contains optimized images. The coast is generated artwork. Gallery credits link to each Commons original. Converted photos retain the linked CC BY-SA 4.0 license.

Run `node verify.cjs http://127.0.0.1:3000` against a running local instance with Chrome installed. The optional --save-test flag writes a dummy enquiry. For desktop and mobile screenshots create a sources directory and run `node test.cjs`.

## Production checks

Run the production server locally on port 3001. Run `node tests/crawl.cjs`, `node tests/final.cjs`, `node tests/mobile.cjs` and `node tests/quote.cjs` with Chrome and the project dependencies installed. Quote tests simulate a successful save and send an invalid date range to the local endpoint to verify rejection. After publishing, confirm canonical URLs and submit /sitemap.xml in Google Search Console and Bing Webmaster Tools.


