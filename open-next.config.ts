import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

// Pages are built once per deploy and served from the build output (nothing revalidates on a timer).
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
