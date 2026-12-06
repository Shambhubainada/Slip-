# Moisture Slip

## Publish and install
1. Upload every file and folder in this ZIP to the **root** of a GitHub repository.
2. In GitHub, open Settings → Pages and publish the `main` branch from `/ (root)`.
3. Wait until GitHub Pages shows the live site URL. Open that **https://...github.io/.../** URL in Chrome (not the repository Code page and not a downloaded local HTML file).
4. Refresh the page. Tap the small download/install icon beside the MOISTURE SLIP heading, or use Chrome ⋮ → Install app / Add to Home screen.

If Chrome says the app cannot be installed, verify the site is HTTPS and that `manifest.webmanifest`, `sw.js`, and the `icons` folder were uploaded at the same repository path as `index.html`. Allow the page a few seconds after opening, then refresh.

## App behavior
- Update Weather requests current temperature and humidity only when tapped, then updates the slip preview. No manual weather editor opens.
- Date-wise Moisture Slip is a green strip at the bottom of the home page. Open it to access Select Date and All Slips.
- History is stored in the current browser/device local storage and does not automatically sync to other phones.
