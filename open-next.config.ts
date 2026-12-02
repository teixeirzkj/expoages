import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// O app não usa revalidate/ISR: o cache somente leitura dos assets estáticos basta (sem R2).
// A interceptação serve as páginas estáticas (○) direto do cache, sem renderizar (economiza CPU).
// Só é segura porque o build da Cloudflare desliga cacheComponents/PPR (ver next.config.ts):
// com PPR ela entregaria apenas o "shell" pré-renderizado.
export default defineCloudflareConfig({
	incrementalCache: staticAssetsIncrementalCache,
	enableCacheInterception: true,
});
