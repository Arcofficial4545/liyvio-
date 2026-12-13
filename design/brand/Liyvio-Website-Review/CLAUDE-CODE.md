# Apply the approved Liyvio identity

Work in D:/lvyio/lvyio/website. Use only the selected rounded upright-cursor identity in design/brand/Liyvio-Website-Review. Open Preview.html there for the visual reference. The user has chosen this version. Preserve the original design folder and all previous logo and hero assets. Keep the changes local. Do not deploy, commit, discard other edits, change the hero content or redesign the navigation.

Read AGENTS.md, the local Next.js guides and the current components first. Check for changes since the preview was made.

## Put the approved files in new public paths

- Copy brand/*.svg to public/brand/liyvio-upright/. The full horizontal marks are liyvio-logo-on-light.svg and liyvio-logo-on-dark.svg. Each already contains the symbol and the outlined letters. Keep its 498 by 130 viewBox and exact colors. Use the on-light version on white and the on-dark version on dark backgrounds. Use liyvio-symbol-on-*.svg for icon-only placements and liyvio-small-on-*.svg below 32px.
- Copy the four SVG files from workflow/ into public/images/hero/feature-demo-upright/. Keep public/images/hero/feature-demo/ intact. The files in workflow/ are complete animated SVGs. Each already includes the new dial symbol and reply-card logo.
- The optional PNG and icon exports are for static uses. Use icons/liyvio-favicon.svg to update the existing app/icon.svg metadata icon with a reversible change. Keep the old icon available in a backup outside app/. Do not create conflicting metadata icons.

## Use the logo throughout the site

Update the existing Wordmark and any actual IconMark usage in components/brand/wordmark.tsx. Preserve its API or update all call sites. Replace the temporary text-based branding and old pulsing dot. Reuse this shared component in components/marketing/site-nav.tsx for the desktop header and the mobile drawer and in components/marketing/site-footer.tsx. Check every other existing header, navbar, footer, auth and branded entry screen across all routes and locales, including sticky and scrolled states. Keep ordinary Liyvio text, speaker names and partner logos as they are.

Use the current html[data-theme] and pre-paint theme logic in app/[locale]/layout.tsx. Switch on the actual surface color in CSS. Keep the logo upright and left-to-right in every locale. Aim for about 120 by 31px in the desktop navbar and 100 by 26px on a narrow screen. Reserve space before loading to prevent layout shift. Keep existing home links, accessible names, focus rings, nav height and menu behavior. Avoid duplicated alt text, a second wordmark, color filters and theme flashes.

## Change the hero workflow

In app/globals.css change only the four image paths for .liyvio-product-art from /images/hero/feature-demo/ to /images/hero/feature-demo-upright/. Keep the existing 480px container query, light/dark selectors, mix-blend modes, sizes and reduced-motion support. Keep the hero structure and accessibility description in components/home/hero.tsx. Update stale source comments. Do not import the sample embed.css over the existing site styles or use the review HTML, GIF or video as the hero.

## Implement the preloader

Use preloader/LiyvioIntro.tsx.txt as the source for components/brand/LiyvioIntro.tsx and put preloader/intro.css beside it. The .txt suffix keeps the review outside the TypeScript build. Import the CSS once. Mount LiyvioIntro once as the first body child in app/[locale]/layout.tsx. Append the logic in preloader/boot.txt inside the existing before-paint script without changing existing theme, locale or announcement behavior. If the layout has changed, adapt this to the shared document entry point. Ensure the site can paint normally without JavaScript, sessionStorage or animation support.

The three pieces assemble and the wordmark reveals once on the first eligible visit per tab session. It fades out by 1080ms with a 1250ms safety cutoff. Do not add a minimum wait, lock scrolling, take focus or delay fetching the page. Skip it for reduced motion, subsequent route changes and back/forward restoration. Do not obscure initial keyboard navigation or the hero's entrance. Do not add the preview's theme, replay or layout controls to the live page.

## Verify the result

Run npm run typecheck and lint the changed files. Test the site locally in both themes at 320, 390, 768 and 1440px and on both sides of the 480px artwork breakpoint. Check the logo in the navbar, mobile menu and footer, the two branding placements in the workflow, and light/dark switching with no flash. Verify first load, refresh, internal navigation, reduced motion and a blocked storage fallback. Check the first visible hero state, keyboard focus and browser console. Report the changed paths, checks, screenshots and any outstanding issues. Leave deployment to me.
