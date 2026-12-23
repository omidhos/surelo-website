# SURELO

A single-page introduction to a Sydney-based international trade and product sourcing business. The review version lives on [develop](https://github.com/omidhos/surelo-website/tree/develop). Reserve `main` for approved releases.

## Preview

The Netlify project should track `develop`. Use the stable project URL from the Netlify dashboard for reviews. Only a successful deployment replaces the current site. The preview has no custom domain and is marked noindex. Everything on it, including the contact details, is public.

## Local development

Use Node.js 24 and npm. No credentials or environment variables are required for local development.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run check` for type checking, ESLint and an optimised build. Use `npm start` to serve the build. The individual commands are `npm run typecheck`, `npm run lint` and `npm run build`.

## Content and assets

- Edit approved contacts and the typed management profiles in `src/config/business.ts`. Unset optional properties stay hidden. Omit a portrait filename to display initials.
- Edit navigation, service descriptions and enquiry types in `src/config/content.ts`. The form validates locally and prepares an email draft. The visitor sends it in their own email app. No enquiry data is stored or submitted to a server.
- Store only approved, metadata-free web images in `public/images`. Keep source portraits, documents and local environment files outside Git. The maritime scenes and Sydney view are generated illustrations. They do not depict business assets. The dotted globe uses [Natural Earth](https://www.naturalearthdata.com/) land outlines. Arcs are illustrative.
- The Maritime S logo and portraits belong to their respective owners. Public access to this repository does not grant permission to reuse them.

## Deployment

Connect the GitHub repository to a separate Netlify preview project. Set its deployment branch to `develop` and keep the Next.js runtime enabled. The root `netlify.toml` runs the checks and builds `.next`. Push reviewed updates to `develop` and check that the deployed commit matches the `site-revision` meta tag. Use the same project URL after every update.

Netlify provides the site URL and commit automatically. If a different host does not supply a URL, set `PREVIEW_URL` to the preview's public HTTPS origin. Keep `SITE_URL` empty on previews. See `.env.example`.

For a future production launch, approve the domain and contact details, merge the approved release into `main`, then attach that branch to a separate commercial hosting project. Set `SITE_URL` only there to the confirmed HTTPS origin. Verify the canonical URL, sitemap, robots, contact links and image delivery before switching DNS. No email delivery service is required for the draft workflow.

## Implementation

Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui components, Radix Dialog, Lucide, Motion and local Manrope and Inter fonts. The Glass component and its rendering dependencies from [Glisse 1.0.2](https://github.com/0kzh/glisse) are included under their MIT licence in `src/vendor/glisse`. The stylesheet is limited to the used surface. Component and font licences are included alongside the files. Design review followed [Unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky.
