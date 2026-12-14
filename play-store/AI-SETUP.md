# StudySmart AI setup (adult-assisted)

The StudySmart website is published, but its in-app AI tutor and quiz generator need a separate Cloudflare Worker. The canonical Worker source is `worker/index.js`.

## Adult-managed setup

1. A parent or guardian must own and manage the Cloudflare account and review the current age, terms, privacy, and usage requirements.
2. Review current Workers AI pricing, free quotas, and model availability before enabling anything. Do not add a payment method, upgrade, or spend money without the adult's approval.
3. In the adult-managed Cloudflare dashboard, create a Worker and copy the complete contents of `worker/index.js`.
4. Add a Workers AI binding named `AI` to the Worker.
5. Deploy on a plan the adult has reviewed. The Worker currently uses `@cf/zai-org/glm-4.7-flash`; confirm this model is currently available to the account before deployment.
6. Test with a harmless school question and verify the response in StudySmart.
7. In StudySmart's Home tab, enter the deployed HTTPS `.workers.dev` URL, save it, and test the connection.

## Current status

- Worker source is in the repository; it is not deployed by this project.
- No Cloudflare account, AI binding, or deployed Worker has been configured.
- The website has a field to save the Worker URL locally on the device.
- Do not claim in-app AI is active until an adult deploys the Worker, enters its URL, and successfully tests both tutor and quiz requests.

## Request contract

POST JSON to the Worker:
- Tutor: `{"mode":"tutor","text":"Explain photosynthesis in simple steps"}`
- Quiz: `{"mode":"quiz","text":"Paste school notes here"}`

The Worker only allows browser requests from the StudySmart GitHub Pages origin, limits text length, and asks for age-appropriate educational responses. Origin restrictions are not authentication or full abuse protection; the adult must monitor usage.

## Privacy

Do not submit names, school names, addresses, contact details, passwords, private messages, or other identifying information. Review Cloudflare's current data handling and retention terms before enabling the service.
