import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function replaceMetaContent(
  html: string,
  selectorAttr: string,
  selectorName: string,
  newContent: string
): string {
  const escapedContent = escapeHtmlAttr(newContent);
  const pattern = new RegExp(
    `(<meta\\b[^>]*${selectorAttr}=["']${selectorName}["'][^>]*\\bcontent=["'])([^"']*)(["'][^>]*>)`,
    'i'
  );
  return pattern.test(html) ? html.replace(pattern, `$1${escapedContent}$3`) : html;
}

function replaceTagById(
  html: string,
  tag: string,
  id: string,
  attr: string,
  newValue: string
): string {
  const escaped = escapeHtmlAttr(newValue);
  const pattern = new RegExp(
    `(<${tag}\\b[^>]*id=["']${id}["'][^>]*\\b${attr}=["'])([^"']*)(["'][^>]*>)`,
    'i'
  );
  return pattern.test(html) ? html.replace(pattern, `$1${escaped}$3`) : html;
}

function resolveDevRoute(pathname: string): 'home' | 'about' | 'services' | 'projects' | 'contact' | 'not-found' | null {
  const segments = pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  if (segments.length === 0) return 'home';
  if (segments.length === 2 && segments[0].toLowerCase() === 'projects') {
    return null;
  }
  const first = segments[0].toLowerCase();
  if (
    segments.length === 1 &&
    (first === 'about' || first === 'services' || first === 'projects' || first === 'contact')
  ) {
    return first;
  }
  return 'not-found';
}

function ksDevPrerenderPlugin(): Plugin {
  return {
    name: 'ks-dev-prerender',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET') return next();

        const url = req.originalUrl || req.url || '/';
        const pathname = url.split('?')[0].split('#')[0];
        const accept = req.headers.accept || '';

        if (
          pathname.startsWith('/@') ||
          pathname.startsWith('/src/') ||
          pathname.startsWith('/node_modules/') ||
          pathname.startsWith('/assets/') ||
          /\.[a-z0-9]+$/i.test(pathname) ||
          (!accept.includes('text/html') && !accept.includes('*/*'))
        ) {
          return next();
        }

        const route = resolveDevRoute(pathname);
        if (!route) return next();

        try {
          const templatePath = path.resolve(import.meta.dirname, 'index.html');
          const rawTemplate = fs.readFileSync(templatePath, 'utf8');
          let pageHtml = await server.transformIndexHtml(url, rawTemplate);

          const ssrModule = await server.ssrLoadModule('/src/entry-prerender.tsx');
          const rendered = ssrModule.prerenderRoute(route) as {
            appHtml: string;
            title: string;
            description: string;
            canonicalUrl: string;
            imageUrl: string;
            imageAlt: string;
            robotsContent: string;
            jsonLdString: string;
          };

          pageHtml = pageHtml.replace(
            /<title>[\s\S]*?<\/title>/i,
            () => `<title>${escapeHtmlText(rendered.title)}</title>`
          );
          pageHtml = replaceMetaContent(pageHtml, 'name', 'description', rendered.description);
          pageHtml = replaceMetaContent(pageHtml, 'name', 'robots', rendered.robotsContent);
          pageHtml = replaceMetaContent(pageHtml, 'name', 'googlebot', rendered.robotsContent);
          pageHtml = replaceMetaContent(pageHtml, 'name', 'bingbot', rendered.robotsContent);
          pageHtml = replaceTagById(pageHtml, 'link', 'canonical-url', 'href', rendered.canonicalUrl);
          pageHtml = replaceTagById(pageHtml, 'meta', 'og-url', 'content', rendered.canonicalUrl);
          pageHtml = replaceMetaContent(pageHtml, 'property', 'og:title', rendered.title);
          pageHtml = replaceMetaContent(pageHtml, 'property', 'og:description', rendered.description);
          pageHtml = replaceMetaContent(pageHtml, 'property', 'og:image', rendered.imageUrl);
          pageHtml = replaceMetaContent(pageHtml, 'property', 'og:image:secure_url', rendered.imageUrl);
          pageHtml = replaceMetaContent(pageHtml, 'property', 'og:image:alt', rendered.imageAlt);
          pageHtml = replaceMetaContent(pageHtml, 'name', 'twitter:title', rendered.title);
          pageHtml = replaceMetaContent(pageHtml, 'name', 'twitter:description', rendered.description);
          pageHtml = replaceMetaContent(pageHtml, 'name', 'twitter:image', rendered.imageUrl);
          pageHtml = replaceMetaContent(pageHtml, 'name', 'twitter:image:alt', rendered.imageAlt);

          const safeJsonLd = rendered.jsonLdString.replace(/<\/script/gi, '<\\/script');
          pageHtml = pageHtml.replace(
            /<script id="structured-data-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/i,
            () =>
              `<script id="structured-data-jsonld" type="application/ld+json">\n    ${safeJsonLd}\n    </script>`
          );
          pageHtml = pageHtml.replace(
            /<div id="root"><\/div>/i,
            () => `<div id="root">${rendered.appHtml}</div>`
          );

          res.statusCode = route === 'not-found' ? 404 : 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(pageHtml);
        } catch (err) {
          server.ssrFixStacktrace(err as Error);
          next(err);
        }
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), ksDevPrerenderPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'react-vendor',
                test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                priority: 20,
              },
            ],
          },
        },
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
