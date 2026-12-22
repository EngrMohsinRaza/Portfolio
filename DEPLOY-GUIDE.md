# Publishing this portfolio

The existing Vercel project is `engr-mohsin-raza/portfolio`. Its public address is https://portfolio-swart-omega-81.vercel.app/. Keep the existing project and domain aliases.

## Syncing GitHub after a direct Vercel release

A direct deployment does not update the connected GitHub source. Pushing an old copy of the site to the production branch can replace the redesign.

1. Start with a clean local clone of `EngrMohsinRaza/Portfolio` and create a branch. This redesign was based on commit `7fee662f`. Review any newer changes before merging.
2. Replace the entire `src` directory with this version so the obsolete components are removed. Copy the included public assets, dependency files, configuration and documentation to the matching paths. Preserve the repository’s own hidden Git directory and any local configuration.
3. Run `npm ci`, `npm run lint` and `npm run build`. Inspect the diff, including deletions. Keep credentials, local environment files, dependencies and build output out of Git.
4. Push the branch, review the Vercel preview and merge when ready. Verify the main address and CV on a phone.

## Direct Vercel deployment

From this folder run `vercel link --scope engr-mohsin-raza --project portfolio`. Check that the CLI selected the existing project. Use `vercel deploy` for a preview. After testing it, use `vercel deploy --prod` for production. The project uses the standard Next.js preset. The page does not require additional hosted services.

If you need to revert a release, open the project’s Deployments page and select the last working production deployment for rollback. Confirm the public address afterward and reconcile the repository before the next release.
