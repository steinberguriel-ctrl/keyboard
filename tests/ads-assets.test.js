const fs = require('fs');
const path = require('path');
const vm = require('vm');

describe('ads assets config', () => {
    const projectRoot = path.join(__dirname, '..');

    function loadAdsConfig() {
        const source = fs.readFileSync(path.join(projectRoot, 'ads-config.js'), 'utf8');
        const context = { window: {} };
        vm.createContext(context);
        vm.runInContext(source, context);
        return context.window.adsConfig;
    }

    test('all local ad image paths exist', () => {
        const adsConfig = loadAdsConfig();

        expect(Array.isArray(adsConfig)).toBe(true);
        expect(adsConfig.length).toBeGreaterThan(0);

        adsConfig.forEach((ad) => {
            expect(typeof ad.image).toBe('string');
            const isRemoteImage = /^https?:\/\//i.test(ad.image);
            if (!isRemoteImage) {
                const imagePath = path.join(projectRoot, ad.image);
                expect(fs.existsSync(imagePath)).toBe(true);
            }
        });
    });

    test('all local ad links exist', () => {
        const adsConfig = loadAdsConfig();

        adsConfig.forEach((ad) => {
            expect(typeof ad.href).toBe('string');
            const isExternalLink = /^https?:\/\//i.test(ad.href);
            if (!isExternalLink) {
                const hrefPath = path.join(projectRoot, ad.href);
                expect(fs.existsSync(hrefPath)).toBe(true);
            }
        });
    });
});
