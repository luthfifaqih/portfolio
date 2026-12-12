/** Situs berada di subfolder GitHub Pages: https://luthfifaqih.github.io/portfolio/ */
export const basePath = "/portfolio";
export const siteUrl = `https://luthfifaqih.github.io${basePath}`;

/** Alamat berkas di folder `public/`, lengkap dengan basePath. */
export const asset = (path: `/${string}`) => `${basePath}${path}`;
