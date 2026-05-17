/**
 * @name DiscordOrbVideoBypass
 * @author gooki
 * @authorId 1105066216869085276
 * @version 2.9.3
 * @description fng shop
 */

const config = {
    info: {
        name: "DiscordOrbVideoBypass",
        authors: [
            {
                name: "gooki",
                discord_id: "1105066216869085276",
                github_username: "",
            }
        ],
        version: "2.9.3",
        description: "made by goo1ki",
        github: "",
        github_raw: ""
    }
};

module.exports = class DiscordOrbVideoBypass {
        constructor() {
            this.pluginName = config.info.name;
            this.api = typeof BdApi === "function" ? new BdApi(this.pluginName) : null;
            try {
                this.defaultSettings = {
                    textMappings: [{ original: "", fake: "" }],
                    dateMappings: [
                        { original: "", fake: "" },
                        { original: "Mar 11, 2025", fake: "Jan 6, 2017" }
                    ],
                    imageMappings: [{ original: "", fake: "" }],
                    badgeTextMappings: [
                        { original: "", fake: "" },
                        { original: "Server boosting since Nov 17, 2024", fake: "Early Verified Bot Developer" },
                        { original: "Server boosting since Mar 8, 2025", fake: "Early Supporter" }
                    ],
                    emailMappings: [
                        { original: "", fake: "" },
                        { original: "@proton.me", fake: "@cia.gov" }
                    ],
                    originalBadges: [],
                    fakeBadges: []
                };
                this.originalBadges = [];
                this.fakeBadges = [];
                this.githubRepo = "mezotv/discord-badges";
                this.githubBranch = "main";
                this.githubAssetPath = "assets";
                this.scrapeInterval = null;
                this.knownOriginalBadgeNames = [
                    "Discord Staff",
                    "Partnered Server Owner",
                    "HypeSquad Events",
                    "Bug Hunter",
                    "Early Supporter",
                    "HypeSquad Bravery House",
                    "HypeSquad Brilliance House",
                    "HypeSquad Balance House",
                    "Early Verified Bot Developer",
                    "Active Developer",
                    "Nitro Subscriber",
                    "Server Booster",
                    "Quest Completer",
                    "Orb Collector",
                    "Legacy Username",
                    "Moderator Programs Alumni"
                ];
                this.badgeNameMap = {
                    '2895086c18d5531d499862e41d1155a6.png': 'Nitro Subscriber',
                    'df199d2050d3ed4ebf84d64ae83989f8.png': 'Server Booster',
                    '7d9ae358c8c5e118768335dbe68b4fb8.png': 'Quest Completer',
                    '83d8a1eb09a8d64e59233eec5d4d5c2d.png': 'Orb Collector',
                    'discordmod.png': 'Moderator Programs Alumni',
                    'staff.png': 'Discord Staff',
                    'partner.png': 'Partnered Server Owner',
                    'hypesquad_events.png': 'HypeSquad Events',
                    'bug_hunter_level_1.png': 'Bug Hunter',
                    'bug_hunter_level_2.png': 'Bug Hunter',
                    'early_supporter.png': 'Early Supporter',
                    'hypesquad_bravery.png': 'HypeSquad Bravery House',
                    'hypesquad_brilliance.png': 'HypeSquad Brilliance House',
                    'hypesquad_balance.png': 'HypeSquad Balance House',
                    'early_verified_bot_developer.png': 'Early Verified Bot Developer',
                    'verified_bot_developer.png': 'Verified Bot Developer',
                    'active_developer.png': 'Active Developer',
                    'certified_moderator.png': 'Moderator Programs Alumni',
                    'new_member.png': 'New Server Member',
                    'boost_month_1.png': 'Server Booster (1 Month)',
                    'boost_month_2.png': 'Server Booster (2 Months)',
                    'boost_month_3.png': 'Server Booster (3 Months)',
                    'boost_month_6.png': 'Server Booster (6 Months)',
                    'boost_month_9.png': 'Server Booster (9 Months)',
                    'boost_month_12.png': 'Server Booster (12 Months)',
                    'boost_month_18.png': 'Server Booster (18 Months)',
                    'boost_month_24.png': 'Server Booster (24 Months)',
                    'nitro_bronze.png': 'Nitro Subscriber (Bronze)',
                    'nitro_silver.png': 'Nitro Subscriber (Silver)',
                    'nitro_gold.png': 'Nitro Subscriber (Gold)',
                    'nitro_platinum.png': 'Nitro Subscriber (Platinum)',
                    'nitro_diamond.png': 'Nitro Subscriber (Diamond)',
                    'nitro_emerald.png': 'Nitro Subscriber (Emerald)',
                    'nitro_ruby.png': 'Nitro Subscriber (Ruby)',
                    'nitro_opal.png': 'Nitro Subscriber (Opal)',
                    'quest_badge.png': 'Quest Badge',
                    'orbs_apprentice.png': 'Orbs Apprentice',
                    'legacy_username.png': 'Legacy Username',
                    'clown_badge.png': 'Clown Badge',
                    'supports_commands.png': 'Supports Commands',
                    'premium_app.png': 'Premium App',
                    'uses_automod.png': 'Uses AutoMod',
                    'server_booster_badge.png': 'Server Booster (Member List)',
                    'owner_crown.png': 'Owner Crown',
                    'activedeveloper.svg': 'Active Developer',
                    'automod.svg': 'Uses AutoMod',
                    'discordbotdev.svg': 'Early Verified Bot Developer',
                    'discordbughunter1.svg': 'Bug Hunter',
                    'discordbughunter2.svg': 'Bug Hunter',
                    'discordearlysupporter.svg': 'Early Supporter',
                    'discordmod.svg': 'Moderator Programs Alumni',
                    'discordnitro.svg': 'Nitro Subscriber',
                    'discordpartner.svg': 'Partnered Server Owner',
                    'discordstaff.svg': 'Discord Staff',
                    'hypesquadbalance.svg': 'HypeSquad Balance House',
                    'hypesquadbravery.svg': 'HypeSquad Bravery House',
                    'hypesquadbrilliance.svg': 'HypeSquad Brilliance House',
                    'hypesquadevents.svg': 'HypeSquad Events',
                    'olddiscordmod.svg': 'Discord Certified Moderator',
                    'olddiscordpartner.png': 'Discord Partner',
                    'orb.svg': 'Orbs Apprentice',
                    'premiumbot.png': 'Premium App',
                    'quest.png': 'Quest Completer',
                    'supportscommands.svg': 'Supports Commands',
                    'username.png': 'Legacy Username'
                };
                this.settings = this.loadSettings();
                this.originalBadges = this.settings.originalBadges || [];
                this.fakeBadges = this.settings.fakeBadges || [];
            } catch (err) {
                console.error("Error in constructor:", err);
            }
        }

        getName() { return config.info.name; }
        getAuthor() { return config.info.authors.map(a => a.name).join(", "); }
        getDescription() { return config.info.description; }
        getVersion() { return config.info.version; }

        loadSettings() {
            try {
                const savedSettings = this.api?.Data
                    ? this.api.Data.load("settings")
                    : BdApi.Data.load(this.pluginName, "settings");
                return {
                    ...this.defaultSettings,
                    ...(savedSettings || {})
                };
            } catch (err) {
                console.error("Error loading settings:", err);
                return { ...this.defaultSettings };
            }
        }

        saveSettings() {
            try {
                if (this.api?.Data) {
                    this.api.Data.save("settings", this.settings);
                } else {
                    BdApi.Data.save(this.pluginName, "settings", this.settings);
                }
            } catch (err) {
                console.error("Error saving settings:", err);
            }
        }

        showToast(content, options) {
            if (this.api?.UI?.showToast) return this.api.UI.showToast(content, options);
            if (BdApi.UI?.showToast) return BdApi.UI.showToast(content, options);
            return BdApi.showToast(content, options);
        }

        getCurrentUser() {
            try {
                const webpack = this.api?.Webpack || BdApi.Webpack;
                return webpack?.Stores?.UserStore?.getCurrentUser?.()
                    || webpack?.getStore?.("UserStore")?.getCurrentUser?.()
                    || null;
            } catch (err) {
                console.error("Error getting current user:", err);
                return null;
            }
        }

        start() {
            try {
                this.settings = this.loadSettings();
                if (!this.settings || Object.keys(this.settings).length === 0) {
                    this.settings = { ...this.defaultSettings };
                    this.saveSettings();
                }
                this.originalBadges = this.settings.originalBadges || [];
                this.fakeBadges = this.settings.fakeBadges || [];

                this.replaceContent();
                this.observeMutations();
                this.fetchBadgeLists();
                if (this.originalBadges.length === 0) {
                    this.detectBadges();
                }
                this.scrapeInterval = setInterval(() => this.fetchBadgeLists(), 24 * 60 * 60 * 1000);
            } catch (err) {
                console.error("Error in start:", err);
                this.showToast("Error starting plugin: " + err.message, { type: "error" });
            }
        }

        stop() {
            try {
                try {
                    (this.api?.Patcher || BdApi.Patcher).unpatchAll(this.pluginName);
                } catch (_) {
                    (this.api?.Patcher || BdApi.Patcher).unpatchAll();
                }
                if (this.observer) this.observer.disconnect();
                if (this.scrapeInterval) clearInterval(this.scrapeInterval);
                if (this.replaceInterval) clearInterval(this.replaceInterval);
            } catch (err) {
                console.error("Error in stop:", err);
            }
        }

        async fetchBadgeLists() {
            try {
                const badges = await this.fetchBadgeAssets();
                if (!badges.length) throw new Error("No badge assets were found in the repo.");

                const uniqueBadges = badges.filter(b => !this.fakeBadges.some(fb => fb.url === b.url));
                this.fakeBadges = [...this.fakeBadges, ...uniqueBadges];
                this.settings.fakeBadges = this.fakeBadges;
                this.saveSettings();
                this.showToast(`Scraped ${uniqueBadges.length} new fake badges from GitHub! Total: ${this.fakeBadges.length}`, { type: "success" });
            } catch (err) {
                console.error("Error in fetchBadgeLists:", err);
                this.showToast("Error scraping badges: " + err.message + ". No changes made.", { type: "warning" });
            }
        }

        async fetchJson(url) {
            const response = await fetch(url, {
                headers: {
                    "Accept": "application/json"
                }
            });

            if (!response.ok) {
                throw new Error(`${response.status} ${response.statusText || "fetch failed"} from ${url}`);
            }

            return response.json();
        }

        async fetchBadgeAssets() {
            const errors = [];
            const sources = [
                () => this.fetchBadgesFromJsDelivr(),
                () => this.fetchBadgesFromGitTree(),
                () => this.fetchBadgesFromGitContents()
            ];

            for (const source of sources) {
                try {
                    const badges = await source();
                    if (badges.length) return badges;
                } catch (err) {
                    errors.push(err.message);
                    console.error("Badge source failed:", err);
                }
            }

            throw new Error(errors.join(" | ") || "All badge sources failed");
        }

        async fetchBadgesFromJsDelivr() {
            const data = await this.fetchJson(`https://data.jsdelivr.com/v1/package/gh/${this.githubRepo}@${this.githubBranch}/flat`);
            return (data.files || [])
                .map(file => String(file.name || "").replace(/^\//, ""))
                .filter(path => path.startsWith(`${this.githubAssetPath}/`) && this.isBadgeAsset(path))
                .map(path => ({
                    url: `https://cdn.jsdelivr.net/gh/${this.githubRepo}@${this.githubBranch}/${path}`,
                    name: this.getBadgeNameFromFilename(this.getFilenameFromPath(path))
                }));
        }

        async fetchBadgesFromGitTree() {
            const data = await this.fetchJson(`https://api.github.com/repos/${this.githubRepo}/git/trees/${this.githubBranch}?recursive=1`);
            return (data.tree || [])
                .filter(file => file.type === "blob" && file.path?.startsWith(`${this.githubAssetPath}/`) && this.isBadgeAsset(file.path))
                .map(file => ({
                    url: `https://raw.githubusercontent.com/${this.githubRepo}/${this.githubBranch}/${file.path}`,
                    name: this.getBadgeNameFromFilename(this.getFilenameFromPath(file.path))
                }));
        }

        async fetchBadgesFromGitContents() {
            const badges = [];

            const scrapePath = async (path = "") => {
                const encodedPath = path.split("/").map(part => encodeURIComponent(part)).join("/");
                const files = await this.fetchJson(`https://api.github.com/repos/${this.githubRepo}/contents/${encodedPath}?ref=${this.githubBranch}`);

                for (const file of files) {
                    if (file.type === "dir") {
                        await scrapePath(file.path);
                    } else if (file.type === "file" && this.isBadgeAsset(file.name)) {
                        const rawUrl = file.download_url || `https://raw.githubusercontent.com/${this.githubRepo}/${this.githubBranch}/${file.path}`;
                        const name = this.getBadgeNameFromFilename(file.name);
                        badges.push({ url: rawUrl, name });
                    }
                }
            };

            await scrapePath(this.githubAssetPath);
            return badges;
        }

        isBadgeAsset(filename) {
            return /\.(png|svg|webp|gif)$/i.test(filename);
        }

        getFilenameFromPath(path) {
            return String(path || "").split("/").pop() || "";
        }

        getBadgeNameFromFilename(filename) {
            const baseName = filename.replace(/\.(png|svg|webp|gif)$/i, '').replace(/-/g, ' ').replace(/_/g, ' ');
            const words = baseName.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
            return this.badgeNameMap[filename] || words.join(' ') || 'Unknown Badge';
        }

        normalizeUrl(url) {
            try {
                const parsedUrl = new URL(url, window.location.href);
                parsedUrl.search = "";
                parsedUrl.hash = "";
                return parsedUrl.href;
            } catch (_) {
                return String(url || "").split("?")[0].split("#")[0];
            }
        }

        getFilenameFromUrl(url) {
            try {
                const parsedUrl = new URL(url, window.location.href);
                return decodeURIComponent(parsedUrl.pathname.split("/").pop() || "");
            } catch (_) {
                return String(url || "").split("?")[0].split("#")[0].split("/").pop() || "";
            }
        }

        badgeUrlsMatch(actual, original) {
            if (!actual || !original) return false;
            if (actual === original) return true;

            if (this.isLabelBadgeUrl(actual) || this.isLabelBadgeUrl(original)) {
                return this.badgeNamesMatch(this.getNameFromLabelBadgeUrl(actual), this.getNameFromLabelBadgeUrl(original));
            }

            const normalizedActual = this.normalizeUrl(actual);
            const normalizedOriginal = this.normalizeUrl(original);
            if (normalizedActual === normalizedOriginal) return true;

            const actualFilename = this.getFilenameFromUrl(actual);
            const originalFilename = this.getFilenameFromUrl(original);
            return Boolean(actualFilename && originalFilename && actualFilename === originalFilename);
        }

        isLabelBadgeUrl(value) {
            return String(value || "").startsWith("badge-label:");
        }

        createLabelBadgeUrl(name) {
            return `badge-label:${encodeURIComponent(this.normalizeBadgeName(name))}`;
        }

        getNameFromLabelBadgeUrl(value) {
            if (!this.isLabelBadgeUrl(value)) return value || "";

            try {
                return decodeURIComponent(String(value).slice("badge-label:".length));
            } catch (_) {
                return String(value).slice("badge-label:".length);
            }
        }

        normalizeBadgeName(name) {
            return String(name || "")
                .replace(/\s+/g, " ")
                .trim()
                .toLowerCase();
        }

        badgeNamesMatch(actual, expected) {
            const normalizedActual = this.normalizeBadgeName(actual);
            const normalizedExpected = this.normalizeBadgeName(expected);
            return Boolean(normalizedActual && normalizedExpected && normalizedActual === normalizedExpected);
        }

        isIgnoredBadgeLabel(label) {
            const normalized = this.normalizeBadgeName(label);
            return !normalized || normalized === "user badges" || normalized === "badges";
        }

        hasBadgeLikeClass(elem) {
            const className = String(elem?.className?.baseVal || elem?.className || "");
            return /\bbadge|badges|badgeList|profileBadges/i.test(className);
        }

        isInsideBadgeContainer(elem) {
            return Boolean(elem?.closest?.('div[aria-label="User Badges"], [class*="profileBadges"], [class*="ProfileBadges"], [class*="badge"], [class*="Badge"], [class*="badges"], [class*="Badges"], [class*="badgeList"], [class*="BadgeList"]'));
        }

        isDefinitelyNotBadge(elem) {
            const src = elem?.currentSrc || elem?.src || elem?.getAttribute?.("src") || "";
            const label = this.normalizeBadgeName(elem?.getAttribute?.("aria-label") || elem?.getAttribute?.("title") || elem?.getAttribute?.("alt"));
            const className = String(elem?.className?.baseVal || elem?.className || "").toLowerCase();

            if (/\/avatars\/|\/avatar-decoration-presets\/|\/banners\/|\/icons\//i.test(src)) return true;
            if (/avatar|banner|user-avatar|profile-avatar/.test(className)) return true;
            if (/avatar|profile picture|user avatar|guild icon|server icon/.test(label)) return true;

            return false;
        }

        getProfileRoot(elem) {
            return elem?.closest?.('[class*="userProfile"], [class*="UserProfile"], [class*="userPopout"], [class*="UserPopout"], [class*="profile"], [class*="Profile"], [role="dialog"]') || null;
        }

        getOwnProfileNames() {
            const currentUser = this.getCurrentUser();
            const names = [
                currentUser?.username,
                currentUser?.globalName,
                currentUser?.displayName,
                currentUser?.tag
            ];

            (this.settings?.textMappings || []).forEach(mapping => {
                names.push(mapping.original, mapping.fake);
            });

            return [...new Set(names
                .map(name => String(name || "").trim())
                .filter(name => name.length >= 2)
            )];
        }

        escapeRegExp(value) {
            return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        }

        profileTextContainsName(profileText, name) {
            const normalizedProfileText = this.normalizeBadgeName(profileText);
            const normalizedName = this.normalizeBadgeName(name);
            if (!normalizedProfileText || !normalizedName) return false;

            return new RegExp(`(^|[^a-z0-9_])${this.escapeRegExp(normalizedName)}($|[^a-z0-9_])`, "i").test(normalizedProfileText);
        }

        isOwnProfileElement(elem) {
            const root = this.getProfileRoot(elem);
            if (!root) return false;

            const currentUser = this.getCurrentUser();
            const rootText = root.textContent || "";
            const rootHtml = String(root.outerHTML || "");

            if (currentUser?.id && rootHtml.includes(currentUser.id)) return true;

            return this.getOwnProfileNames().some(name => {
                return this.profileTextContainsName(rootText, name);
            });
        }

        getBadgeByUrl(url, badges) {
            return (badges || []).find(badge => this.badgeUrlsMatch(url, badge.url));
        }

        getMappingBadgeName(url, badges) {
            if (this.isLabelBadgeUrl(url)) return this.getNameFromLabelBadgeUrl(url);
            return this.getBadgeByUrl(url, badges)?.name || this.getBadgeNameFromUrl(url);
        }

        getFallbackOriginalBadges() {
            return this.knownOriginalBadgeNames.map(name => ({
                url: this.createLabelBadgeUrl(name),
                name
            }));
        }

        getElementBadgeLabel(elem) {
            const labels = [
                elem.getAttribute?.("aria-label"),
                elem.getAttribute?.("title"),
                elem.getAttribute?.("alt"),
                elem.closest?.("[aria-label]")?.getAttribute("aria-label"),
                elem.closest?.("[title]")?.getAttribute("title")
            ].filter(label => !this.isIgnoredBadgeLabel(label));

            return labels[0] || "";
        }

        getElementImageUrls(elem) {
            const urls = [];

            if (elem.tagName === "IMG") {
                urls.push(elem.currentSrc, elem.src, elem.getAttribute("src"));
                urls.push(...this.extractSrcsetUrls(elem.getAttribute("srcset")));
            }

            const style = window.getComputedStyle(elem);
            ["backgroundImage", "maskImage", "webkitMaskImage"].forEach(prop => {
                urls.push(...this.extractCssUrls(style[prop]));
            });

            return urls.filter(Boolean);
        }

        mappingMatchesElement(elem, original) {
            if (this.getElementImageUrls(elem).some(url => this.badgeUrlsMatch(url, original))) return true;

            const originalBadgeName = this.getMappingBadgeName(original, this.originalBadges);
            const elementBadgeLabel = this.getElementBadgeLabel(elem);
            return this.badgeNamesMatch(elementBadgeLabel, originalBadgeName);
        }

        isVisibleBadgeCandidate(elem) {
            if (!elem) return false;
            if (this.isDefinitelyNotBadge(elem)) return false;
            if (!this.hasBadgeLikeClass(elem) && !this.isInsideBadgeContainer(elem)) return false;

            const style = window.getComputedStyle(elem);
            if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return false;

            const rect = elem.getBoundingClientRect?.();
            if (!rect) return false;

            const width = rect.width || parseFloat(style.width) || 0;
            const height = rect.height || parseFloat(style.height) || 0;
            if (width < 8 || height < 8 || width > 40 || height > 40) return false;

            const ratio = width / height;
            if (ratio < 0.5 || ratio > 2) return false;

            return true;
        }

        getProfileBadgeCandidates() {
            const selectors = [
                'div[aria-label="User Badges"] img',
                'div[aria-label="User Badges"] svg',
                'div[aria-label="User Badges"] [aria-label]',
                'div[class*="profileBadges"] img',
                'div[class*="profileBadges"] svg',
                'div[class*="profileBadges"] [aria-label]',
                'div[class*="ProfileBadges"] img',
                'div[class*="ProfileBadges"] svg',
                'div[class*="ProfileBadges"] [aria-label]',
                '[class*="badge"] img',
                '[class*="badge"] svg',
                '[class*="badge"][aria-label]',
                '[class*="Badge"] img',
                '[class*="Badge"] svg',
                '[class*="Badge"][aria-label]'
            ];

            return [...document.querySelectorAll(selectors.join(","))]
                .filter(elem => !elem.hasAttribute?.("data-discord-orb-extra-badge"))
                .filter(elem => !elem.closest?.("[data-discord-orb-extra-badge]"))
                .filter(elem => !this.isIgnoredBadgeLabel(elem.getAttribute?.("aria-label")))
                .filter(elem => this.isOwnProfileElement(elem))
                .filter(elem => this.isVisibleBadgeCandidate(elem))
                .filter((elem, index, elems) => elems.indexOf(elem) === index);
        }

        getProfileBadgeContainer(candidates = []) {
            const explicitContainer = [...document.querySelectorAll('div[aria-label="User Badges"], div[class*="profileBadges"], div[class*="ProfileBadges"], [class*="badgeList"], [class*="BadgeList"]')]
                .find(container => this.isOwnProfileElement(container));
            if (explicitContainer) return explicitContainer;

            const firstCandidate = candidates[0];
            const container = firstCandidate?.closest?.('div[aria-label="User Badges"], [class*="profileBadges"], [class*="ProfileBadges"], [class*="badgeList"], [class*="BadgeList"]') || firstCandidate?.parentElement || null;
            return container && this.isOwnProfileElement(container) ? container : null;
        }

        getExtraBadgeSize(candidates = []) {
            const sizes = candidates
                .map(candidate => {
                    const rect = candidate.getBoundingClientRect?.();
                    const style = window.getComputedStyle(candidate);
                    const width = rect?.width || parseFloat(style.width) || 0;
                    const height = rect?.height || parseFloat(style.height) || 0;
                    return Math.max(width, height);
                })
                .filter(size => size >= 10 && size <= 40);

            if (!sizes.length) return 20;

            return Math.round(Math.max(18, sizes.reduce((sum, size) => sum + size, 0) / sizes.length));
        }

        syncExtraBadges(extraMappings, candidates = []) {
            const container = this.getProfileBadgeContainer(candidates);
            if (!container) return;

            const existing = [...container.querySelectorAll('[data-discord-orb-extra-badge="true"]')];
            const needed = extraMappings.length;
            const badgeSize = this.getExtraBadgeSize(candidates);

            for (let i = needed; i < existing.length; i++) {
                existing[i].remove();
            }

            extraMappings.forEach(({ fake }, index) => {
                let badge = existing[index];
                if (!badge) {
                    badge = document.createElement("img");
                    badge.setAttribute("data-discord-orb-extra-badge", "true");
                    badge.setAttribute("aria-label", "Spoofed Badge");
                    badge.alt = "Spoofed Badge";
                    badge.draggable = false;
                    badge.style.objectFit = "contain";
                    badge.style.display = "inline-block";
                    badge.style.flex = "0 0 auto";
                    badge.style.marginLeft = "2px";
                    badge.style.verticalAlign = "middle";
                    container.appendChild(badge);
                }

                badge.style.width = `${badgeSize}px`;
                badge.style.height = `${badgeSize}px`;

                if (badge.getAttribute("src") !== fake) {
                    badge.src = fake;
                    badge.setAttribute("src", fake);
                }
            });
        }

        applyBadgeSpoofToElement(elem, fake) {
            if (!elem || !fake) return;

            const tagName = String(elem.tagName || "").toUpperCase();
            if (tagName === "IMG") {
                elem.src = fake;
                elem.setAttribute("src", fake);
                elem.removeAttribute("srcset");
                elem.setAttribute("data-discord-orb-badge-spoofed", "true");
                return;
            }

            if (tagName === "SVG") {
                try {
                    elem.querySelectorAll("*").forEach(child => {
                        child.style.opacity = "0";
                    });
                    elem.style.backgroundImage = `url(${fake})`;
                    elem.style.backgroundRepeat = "no-repeat";
                    elem.style.backgroundPosition = "center";
                    elem.style.backgroundSize = "contain";
                    elem.setAttribute("data-discord-orb-badge-spoofed", "true");
                    return;
                } catch (err) {
                    console.error("Error replacing SVG badge:", err);
                }
            }

            const style = window.getComputedStyle(elem);
            const rect = elem.getBoundingClientRect?.();
            const width = rect?.width || parseFloat(style.width) || 16;
            const height = rect?.height || parseFloat(style.height) || 16;

            if (style.display === "inline") elem.style.display = "inline-block";
            if (!rect?.width || rect.width < 4) elem.style.width = `${width}px`;
            if (!rect?.height || rect.height < 4) elem.style.height = `${height}px`;

            elem.style.backgroundImage = `url(${fake})`;
            elem.style.backgroundRepeat = "no-repeat";
            elem.style.backgroundPosition = "center";
            elem.style.backgroundSize = "contain";
            elem.setAttribute("data-discord-orb-badge-spoofed", "true");

            elem.querySelectorAll?.("img, svg").forEach(child => {
                child.style.opacity = "0";
            });
        }

        extractCssUrls(value) {
            const urls = [];
            String(value || "").replace(/url\((["']?)(.*?)\1\)/g, (_, _quote, url) => {
                if (url) urls.push(url);
                return "";
            });
            return urls;
        }

        extractSrcsetUrls(value) {
            return String(value || "")
                .split(",")
                .map(candidate => candidate.trim().split(/\s+/)[0])
                .filter(Boolean);
        }

        getBadgeNameFromUrl(url) {
            const filename = this.getFilenameFromUrl(url);
            const baseName = filename.replace(/\.(png|svg|webp|gif)$/i, '').replace(/-|_/g, ' ');
            const words = baseName.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
            return this.badgeNameMap[filename] || words.join(' ') || 'Unknown Badge';
        }

        detectBadges() {
            try {
                const detected = [];
                const addDetectedBadge = (url, fallbackName) => {
                    if (!url) return;
                    const hasBadgeIconPath = url.includes("/badge-icons/");
                    const hasUsefulLabel = !this.isIgnoredBadgeLabel(fallbackName);
                    if (!hasBadgeIconPath && (!hasUsefulLabel || !this.isBadgeAsset(this.getFilenameFromUrl(url)))) return;
                    const normalizedUrl = this.normalizeUrl(url);
                    const name = fallbackName || this.getBadgeNameFromUrl(normalizedUrl);
                    if (name && !detected.some(b => this.badgeUrlsMatch(b.url, normalizedUrl))) {
                        detected.push({ url: normalizedUrl, name });
                    }
                };

                const addDetectedBadgeLabel = (label) => {
                    if (this.isIgnoredBadgeLabel(label)) return;
                    const url = this.createLabelBadgeUrl(label);
                    if (!detected.some(b => this.badgeUrlsMatch(b.url, url))) {
                        detected.push({ url, name: label.trim() });
                    }
                };

                document.querySelectorAll('img[src*="/badge-icons/"], img[srcset*="/badge-icons/"], div[aria-label="User Badges"] img, div[class*="userProfileInner"] [class*="badge"] img, div[class*="profileBadges"] img').forEach(img => {
                    addDetectedBadge(img.currentSrc || img.src, img.getAttribute("aria-label") || img.alt || img.title);
                    this.extractSrcsetUrls(img.getAttribute("srcset")).forEach(url => addDetectedBadge(url));
                });

                document.querySelectorAll('div[aria-label="User Badges"] [aria-label], div[class*="userProfileInner"] [class*="badge"][aria-label], div[class*="profileBadges"] [aria-label]').forEach(elem => {
                    const fallbackName = elem.getAttribute("aria-label");
                    addDetectedBadgeLabel(fallbackName);
                    elem.querySelectorAll?.('img').forEach(img => {
                        addDetectedBadge(img.currentSrc || img.src, fallbackName || img.alt || img.title);
                    });
                });

                document.querySelectorAll('div[aria-label="User Badges"] *, div[class*="userProfileInner"] [class*="badge"], div[class*="userProfileInner"] [class*="badge"] *, div[class*="profileBadges"] *').forEach(elem => {
                    addDetectedBadgeLabel(elem.getAttribute("aria-label") || elem.title);
                    const style = window.getComputedStyle(elem);
                    ["backgroundImage", "maskImage", "webkitMaskImage"].forEach(prop => {
                        this.extractCssUrls(style[prop]).forEach(url => addDetectedBadge(url, elem.getAttribute("aria-label") || elem.title));
                    });
                });

                let fallbackUsed = false;
                if (detected.length > 0) {
                    this.originalBadges = [...this.originalBadges, ...detected].filter((badge, index, badges) => {
                        return index === badges.findIndex(other => this.badgeUrlsMatch(other.url, badge.url));
                    });
                    this.settings.originalBadges = this.originalBadges;
                    this.saveSettings();
                } else if (this.originalBadges.length === 0) {
                    this.originalBadges = this.getFallbackOriginalBadges();
                    this.settings.originalBadges = this.originalBadges;
                    this.saveSettings();
                    fallbackUsed = true;
                }
                this.showToast(fallbackUsed ? `Detected 0 real badges. Loaded ${this.originalBadges.length} common badge options.` : `Detected ${detected.length} real badges!`, { type: "info" });
                console.log("Detected badges:", detected);
            } catch (err) {
                console.error("Error in detectBadges:", err);
            }
        }

        getSettingsPanel() {
            try {
                const panel = document.createElement("div");
                panel.style.cssText = `
                    padding: 24px;
                    background: var(--background-secondary, #2f3136);
                    border-radius: 12px;
                    color: #fff;
                    max-width: 600px;
                    margin: 32px auto;
                    box-shadow: 0 2px 16px 0 rgba(0,0,0,0.25);
                    font-family: var(--font-primary);
                `;

                const renderCustomDropdown = (id, options, selectedValue) => {
                    const selectedName = selectedValue ? options.find(o => o.url === selectedValue)?.name || 'Select' : 'Select';
                    const optionsHtml = options.length
                        ? options.map(o => `<div data-value="${this.escapeHtml(o.url)}" style="padding: 8px; cursor: pointer; transition: background 0.2s ease; background: #2f3136; color: #fff;">${this.escapeHtml(o.name)}</div>`).join('')
                        : `<div style="padding: 8px; color: var(--text-muted); background: #2f3136;">No badges detected</div>`;
                    return `
                        <div id="${id}-wrapper" style="position: relative; flex: 1;">
                            <div id="${id}-selected" style="padding: 8px; border-radius: 4px; background: var(--background-secondary, #2f3136); color: #fff; border: 1px solid var(--background-tertiary); cursor: pointer; display: flex; justify-content: space-between; align-items: center;">
                                <span>${this.escapeHtml(selectedName)}</span>
                                <span>▼</span>
                            </div>
                            <div id="${id}-options" style="position: absolute; z-index: 1000; top: 100%; left: 0; width: 100%; max-height: 200px; overflow-y: auto; background: var(--background-secondary, #2f3136); border: 1px solid var(--background-tertiary); border-radius: 4px; display: none; margin-top: 4px;">
                                ${optionsHtml}
                            </div>
                        </div>
                    `;
                };

                const renderMappings = () => {
                    try {
                        const textMappingsHtml = this.settings.textMappings.map((map, i) => `
                            <div style="display: flex; gap: 8px; margin-bottom: 12px; align-items: center;">
                                <input type="text" data-index="${i}" data-field="original" data-type="text" value="${this.escapeHtml(map.original || '')}" 
                                    placeholder="Original username" style="flex: 1; padding: 8px; border-radius: 4px; background: var(--background-primary); color: #fff; border: 1px solid var(--background-tertiary);">
                                <span style="color: var(--text-muted);">→</span>
                                <input type="text" data-index="${i}" data-field="fake" data-type="text" value="${this.escapeHtml(map.fake || '')}" 
                                    placeholder="Spoofed username" style="flex: 1; padding: 8px; border-radius: 4px; background: var(--background-primary); color: #fff; border: 1px solid var(--background-tertiary);">
                                <button data-remove="${i}" data-type="text" style="background: #ff5555; color: white; border: none; border-radius: 4px; width: 28px; height: 28px; font-weight: bold; cursor: pointer; flex-shrink: 0;">−</button>
                            </div>
                        `).join("");

                        const dateMappingsHtml = this.settings.dateMappings.map((map, i) => `
                            <div style="display: flex; gap: 8px; margin-bottom: 12px; align-items: center;">
                                <input type="text" data-index="${i}" data-field="original" data-type="date" value="${this.escapeHtml(map.original || '')}" 
                                    placeholder="Original creation date (e.g., 21 Aug 2024)" style="flex: 1; padding: 8px; border-radius: 4px; background: var(--background-primary); color: #fff; border: 1px solid var(--background-tertiary);">
                                <span style="color: var(--text-muted);">→</span>
                                <input type="text" data-index="${i}" data-field="fake" data-type="date" value="${this.escapeHtml(map.fake || '')}" 
                                    placeholder="Spoofed creation date (e.g., 15 Jan 2020)" style="flex: 1; padding: 8px; border-radius: 4px; background: var(--background-primary); color: #fff; border: 1px solid var(--background-tertiary);">
                                <button data-remove="${i}" data-type="date" style="background: #ff5555; color: white; border: none; border-radius: 4px; width: 28px; height: 28px; font-weight: bold; cursor: pointer; flex-shrink: 0;">−</button>
                            </div>
                        `).join("");

                        const imageMappingsHtml = this.settings.imageMappings.map((map, i) => `
                            <div style="display: flex; gap: 8px; margin-bottom: 12px; align-items: center;">
                                ${renderCustomDropdown(`original-${i}`, this.originalBadges, map.original)}
                                <span style="color: var(--text-muted);">→</span>
                                ${renderCustomDropdown(`fake-${i}`, this.fakeBadges, map.fake)}
                                <button data-remove="${i}" data-type="image" style="background: #ff5555; color: white; border: none; border-radius: 4px; width: 28px; height: 28px; font-weight: bold; cursor: pointer; flex-shrink: 0;">−</button>
                            </div>
                        `).join("");

                        const badgeTextMappingsHtml = this.settings.badgeTextMappings.map((map, i) => `
                            <div style="display: flex; gap: 8px; margin-bottom: 12px; align-items: center;">
                                <input type="text" data-index="${i}" data-field="original" data-type="badgeText" value="${this.escapeHtml(map.original || '')}" 
                                    placeholder="Original badge text (e.g., Server boosting since Nov 17, 2024)" style="flex: 1; padding: 8px; border-radius: 4px; background: var(--background-primary); color: #fff; border: 1px solid var(--background-tertiary);">
                                <span style="color: var(--text-muted);">→</span>
                                <input type="text" data-index="${i}" data-field="fake" data-type="badgeText" value="${this.escapeHtml(map.fake || '')}" 
                                    placeholder="Spoofed badge text (e.g., Early Verified Bot Developer)" style="flex: 1; padding: 8px; border-radius: 4px; background: var(--background-primary); color: #fff; border: 1px solid var(--background-tertiary);">
                                <button data-remove="${i}" data-type="badgeText" style="background: #ff5555; color: white; border: none; border-radius: 4px; width: 28px; height: 28px; font-weight: bold; cursor: pointer; flex-shrink: 0;">−</button>
                            </div>
                        `).join("");

                        const emailMappingsHtml = this.settings.emailMappings.map((map, i) => `
                            <div style="display: flex; gap: 8px; margin-bottom: 12px; align-items: center;">
                                <input type="text" data-index="${i}" data-field="original" data-type="email" value="${this.escapeHtml(map.original || '')}" 
                                    placeholder="Original email domain (e.g., @proton.me)" style="flex: 1; padding: 8px; border-radius: 4px; background: var(--background-primary); color: #fff; border: 1px solid var(--background-tertiary);">
                                <span style="color: var(--text-muted);">→</span>
                                <input type="text" data-index="${i}" data-field="fake" data-type="email" value="${this.escapeHtml(map.fake || '')}" 
                                    placeholder="Spoofed email domain (e.g., @cia.gov)" style="flex: 1; padding: 8px; border-radius: 4px; background: var(--background-primary); color: #fff; border: 1px solid var(--background-tertiary);">
                                <button data-remove="${i}" data-type="email" style="background: #ff5555; color: white; border: none; border-radius: 4px; width: 28px; height: 28px; font-weight: bold; cursor: pointer; flex-shrink: 0;">−</button>
                            </div>
                        `).join("");

                        panel.innerHTML = `
                            <h3 style="margin-bottom: 18px; font-size: 1.5em; font-weight: 700; color: var(--header-primary); text-align: center;">
                                Username Spoofing
                            </h3>
                            <div id="text-mappings-container" style="margin-bottom: 20px;">
                                ${textMappingsHtml}
                            </div>
                            <button id="add-text-mapping" style="width: 100%; padding: 10px; background: #5865f2; color: #fff; border: none; border-radius: 6px; margin-bottom: 16px; cursor: pointer;">
                                + Add Username Mapping
                            </button>
                            <h3 style="margin-bottom: 18px; font-size: 1.5em; font-weight: 700; color: var(--header-primary); text-align: center;">
                                Creation Date Spoofing
                            </h3>
                            <div id="date-mappings-container" style="margin-bottom: 20px;">
                                ${dateMappingsHtml}
                            </div>
                            <button id="add-date-mapping" style="width: 100%; padding: 10px; background: #5865f2; color: #fff; border: none; border-radius: 6px; margin-bottom: 16px; cursor: pointer;">
                                + Add Creation Date Mapping
                            </button>
                            <h3 style="margin-bottom: 18px; font-size: 1.5em; font-weight: 700; color: var(--header-primary); text-align: center;">
                                Badge Spoofing
                            </h3>
                            <div style="display: flex; gap: 8px; margin-bottom: 16px;">
                                <button id="scrape-badges" style="flex: 1; padding: 10px; background: #5865f2; color: #fff; border: none; border-radius: 6px; cursor: pointer;">
                                    Scrape Fake Badges from GitHub
                                </button>
                                <button id="detect-badges" style="flex: 1; padding: 10px; background: #5865f2; color: #fff; border: none; border-radius: 6px; cursor: pointer;">
                                    Detect Real Badges
                                </button>
                                <button id="clear-original-badges" style="flex: 1; padding: 10px; background: #ff5555; color: #fff; border: none; border-radius: 6px; cursor: pointer;">
                                    Clear Real Badges
                                </button>
                            </div>
                            <div id="image-mappings-container" style="margin-bottom: 20px;">
                                ${imageMappingsHtml}
                            </div>
                            <button id="add-image-mapping" style="width: 100%; padding: 10px; background: #5865f2; color: #fff; border: none; border-radius: 6px; margin-bottom: 16px; cursor: pointer;">
                                + Add Badge Mapping
                            </button>
                            <h3 style="margin-bottom: 18px; font-size: 1.5em; font-weight: 700; color: var(--header-primary); text-align: center;">
                                Badge Text Spoofing
                            </h3>
                            <div id="badge-text-mappings-container" style="margin-bottom: 20px;">
                                ${badgeTextMappingsHtml}
                            </div>
                            <button id="add-badge-text-mapping" style="width: 100%; padding: 10px; background: #5865f2; color: #fff; border: none; border-radius: 6px; margin-bottom: 16px; cursor: pointer;">
                                + Add Badge Text Mapping
                            </button>
                            <h3 style="margin-bottom: 18px; font-size: 1.5em; font-weight: 700; color: var(--header-primary); text-align: center;">
                                Email Domain Spoofing
                            </h3>
                            <div id="email-mappings-container" style="margin-bottom: 20px;">
                                ${emailMappingsHtml}
                            </div>
                            <button id="add-email-mapping" style="width: 100%; padding: 10px; background: #5865f2; color: #fff; border: none; border-radius: 6px; margin-bottom: 16px; cursor: pointer;">
                                + Add Email Domain Mapping
                            </button>
                            <button id="save-settings" style="width: 100%; padding: 12px; background: linear-gradient(90deg, #5865f2 0%, #4752c4 100%); color: #fff; font-weight: 600; border: none; border-radius: 6px; cursor: pointer;">
                                Save & Apply
                            </button>
                            <div style="margin-top: 20px; padding: 12px; background: rgba(255,186,73,0.12); color: #ffba49; border-radius: 6px; font-size: 0.95em; text-align: center; border: 1px solid rgba(255,186,73,0.25);">
                                <strong>Tip:</strong> Spoofs work everywhere — messages, profiles, modals, etc. No refresh needed!
                            </div>
                        `;

                        panel.querySelectorAll("[data-remove]").forEach(btn => {
                            btn.addEventListener("click", (e) => {
                                e.preventDefault();
                                const idx = parseInt(btn.dataset.remove);
                                const type = btn.dataset.type;
                                if (type === "text") {
                                    this.settings.textMappings.splice(idx, 1);
                                } else if (type === "date") {
                                    this.settings.dateMappings.splice(idx, 1);
                                } else if (type === "image") {
                                    this.settings.imageMappings.splice(idx, 1);
                                } else if (type === "badgeText") {
                                    this.settings.badgeTextMappings.splice(idx, 1);
                                } else if (type === "email") {
                                    this.settings.emailMappings.splice(idx, 1);
                                }
                                renderMappings();
                            });
                        });

                        panel.querySelectorAll("input").forEach(input => {
                            input.addEventListener("input", (e) => {
                                const idx = parseInt(e.target.dataset.index);
                                const field = e.target.dataset.field;
                                const type = e.target.dataset.type;
                                if (type === "text" && this.settings.textMappings[idx]) {
                                    this.settings.textMappings[idx][field] = e.target.value;
                                } else if (type === "date" && this.settings.dateMappings[idx]) {
                                    this.settings.dateMappings[idx][field] = e.target.value;
                                } else if (type === "image" && this.settings.imageMappings[idx]) {
                                    this.settings.imageMappings[idx][field] = e.target.value;
                                } else if (type === "badgeText" && this.settings.badgeTextMappings[idx]) {
                                    this.settings.badgeTextMappings[idx][field] = e.target.value;
                                } else if (type === "email" && this.settings.emailMappings[idx]) {
                                    this.settings.emailMappings[idx][field] = e.target.value;
                                }
                            });
                        });

                        panel.querySelector("#add-text-mapping")?.addEventListener("click", (e) => {
                            e.preventDefault();
                            this.settings.textMappings.push({ original: "", fake: "" });
                            renderMappings();
                        });

                        panel.querySelector("#add-date-mapping")?.addEventListener("click", (e) => {
                            e.preventDefault();
                            this.settings.dateMappings.push({ original: "", fake: "" });
                            renderMappings();
                        });

                        panel.querySelector("#add-image-mapping")?.addEventListener("click", (e) => {
                            e.preventDefault();
                            this.settings.imageMappings.push({ original: "", fake: "" });
                            renderMappings();
                        });

                        panel.querySelector("#add-badge-text-mapping")?.addEventListener("click", (e) => {
                            e.preventDefault();
                            this.settings.badgeTextMappings.push({ original: "", fake: "" });
                            renderMappings();
                        });

                        panel.querySelector("#add-email-mapping")?.addEventListener("click", (e) => {
                            e.preventDefault();
                            this.settings.emailMappings.push({ original: "", fake: "" });
                            renderMappings();
                        });

                        panel.querySelector("#scrape-badges")?.addEventListener("click", async (e) => {
                            e.preventDefault();
                            await this.fetchBadgeLists();
                            renderMappings();
                        });

                        panel.querySelector("#detect-badges")?.addEventListener("click", (e) => {
                            e.preventDefault();
                            this.detectBadges();
                            renderMappings();
                        });

                        panel.querySelector("#clear-original-badges")?.addEventListener("click", (e) => {
                            e.preventDefault();
                            this.originalBadges = [];
                            this.settings.originalBadges = [];
                            this.saveSettings();
                            this.showToast("Real badges cleared!", { type: "success" });
                            renderMappings();
                        });

                        panel.querySelector("#save-settings")?.addEventListener("click", (e) => {
                            e.preventDefault();
                            this.settings.textMappings = this.settings.textMappings.filter(m => (m.original || '').trim() && (m.fake || '').trim());
                            this.settings.dateMappings = this.settings.dateMappings.filter(m => (m.original || '').trim() && (m.fake || '').trim());
                            this.settings.imageMappings = this.settings.imageMappings.filter(m => (m.original || '').trim() && (m.fake || '').trim());
                            this.settings.badgeTextMappings = this.settings.badgeTextMappings.filter(m => (m.original || '').trim() && (m.fake || '').trim());
                            this.settings.emailMappings = this.settings.emailMappings.filter(m => (m.original || '').trim() && (m.fake || '').trim());
                            this.saveSettings();
                            this.showToast("Settings saved! Applying spoofs...", { type: "success" });
                            this.replaceContent();
                        });

                        panel.querySelectorAll('[id$="-wrapper"]').forEach(wrapper => {
                            try {
                                const selected = wrapper.querySelector('[id$="-selected"]');
                                const optionsDiv = wrapper.querySelector('[id$="-options"]');
                                if (!selected || !optionsDiv) return;

                                selected.addEventListener('click', (e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    optionsDiv.style.display = optionsDiv.style.display === 'block' ? 'none' : 'block';
                                });

                                optionsDiv.querySelectorAll('div[data-value]').forEach(opt => {
                                    opt.addEventListener('click', (e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        const value = opt.dataset.value;
                                        const name = opt.textContent.trim();
                                        selected.querySelector('span').textContent = name;
                                        const parts = wrapper.id.split('-');
                                        const idx = parseInt(parts[1]);
                                        const field = parts[0];
                                        if (field === 'original' || field === 'fake') {
                                            if (!this.settings.imageMappings[idx]) this.settings.imageMappings[idx] = { original: '', fake: '' };
                                            this.settings.imageMappings[idx][field] = value;
                                        }
                                        optionsDiv.style.display = 'none';
                                    });
                                    opt.addEventListener('mouseover', () => {
                                        opt.style.background = 'var(--background-modifier-hover, #40444b)';
                                    });
                                    opt.addEventListener('mouseout', () => {
                                        opt.style.background = '#2f3136';
                                    });
                                });

                                document.addEventListener('click', (e) => {
                                    if (!wrapper.contains(e.target)) {
                                        optionsDiv.style.display = 'none';
                                    }
                                }, { once: true });
                            } catch (err) {
                                console.error('Dropdown init error:', err);
                            }
                        });
                    } catch (err) {
                        console.error('Render mappings error:', err);
                        panel.innerHTML = `<p style="color: #ff5555; text-align: center;">Error loading settings: ${err.message}. Check console for details.</p>`;
                    }
                };

                renderMappings();
                return panel;
            } catch (err) {
                console.error('getSettingsPanel error:', err);
                const panel = document.createElement("div");
                panel.innerHTML = `<p style="color: #ff5555; padding: 20px; text-align: center;">Failed to load settings panel: ${err.message}</p>`;
                return panel;
            }
        }

        escapeHtml(str) {
            if (!str) return '';
            return str.toString().replace(/[&<>"']/g, (m) => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            }[m]));
        }

        replaceContent() {
            try {
                const textMappings = this.settings.textMappings.filter(m => m.original && m.fake);
                const dateMappings = this.settings.dateMappings.filter(m => m.original && m.fake);
                const imageMappings = this.settings.imageMappings.filter(m => m.original && m.fake);
                const badgeTextMappings = this.settings.badgeTextMappings.filter(m => m.original && m.fake);
                const emailMappings = this.settings.emailMappings.filter(m => m.original && m.fake);

                // Replace usernames, email domains, creation dates, and badge text in text nodes
                document.querySelectorAll('*:not(script):not(style)').forEach(element => {
                    if (element.childNodes.length) {
                        element.childNodes.forEach(node => {
                            if (node.nodeType === Node.TEXT_NODE && node.nodeValue.trim()) {
                                let text = node.nodeValue;
                                let changed = false;

                                // Username replacements
                                for (const { original, fake } of textMappings) {
                                    if (text.includes(original)) {
                                        text = text.replace(new RegExp(original, 'g'), fake);
                                        changed = true;
                                    }
                                }

                                // Email domain replacements
                                for (const { original, fake } of emailMappings) {
                                    if (text.includes(original)) {
                                        text = text.replace(new RegExp(original.replace('.', '\\.'), 'g'), fake);
                                        changed = true;
                                    }
                                }

                                // Creation date replacements
                                for (const { original, fake } of dateMappings) {
                                    if (text.includes(original)) {
                                        text = text.replace(new RegExp(`\\b${original}\\b`, 'g'), fake);
                                        changed = true;
                                    }
                                }

                                // Badge text replacements (inspired by ReplaceTextAndImages.plugin.js)
                                for (const { original, fake } of badgeTextMappings) {
                                    if (text.includes(original)) {
                                        text = text.replace(new RegExp(original, 'g'), fake);
                                        changed = true;
                                    }
                                }

                                if (changed) {
                                    node.nodeValue = text;
                                }
                            }
                        });
                    }
                });

                // Replace badge images and labeled badge elements
                const directlyMatchedElements = new Set();
                const placedMappingIndexes = new Set();
                document.querySelectorAll('img[src*="/badge-icons/"], img[srcset*="/badge-icons/"], div[aria-label="User Badges"] img, div[aria-label="User Badges"] svg, div[aria-label="User Badges"] [aria-label], div[class*="profileBadges"] img, div[class*="profileBadges"] svg, div[class*="profileBadges"] [aria-label], div[class*="ProfileBadges"] img, div[class*="ProfileBadges"] svg, div[class*="ProfileBadges"] [aria-label], [class*="badge"] img, [class*="badge"] svg, [class*="badge"][aria-label], [class*="Badge"] img, [class*="Badge"] svg, [class*="Badge"][aria-label]').forEach(elem => {
                    if (this.isDefinitelyNotBadge(elem)) return;
                    if (!this.isOwnProfileElement(elem)) return;
                    for (let mappingIndex = 0; mappingIndex < imageMappings.length; mappingIndex++) {
                        const { original, fake } = imageMappings[mappingIndex];
                        if (this.mappingMatchesElement(elem, original)) {
                            this.applyBadgeSpoofToElement(elem, fake);
                            directlyMatchedElements.add(elem);
                            placedMappingIndexes.add(mappingIndex);
                        }
                    }
                });

                // Fallback for Discord builds that hide badge URLs and labels from the badge nodes.
                const allProfileBadgeCandidates = this.getProfileBadgeCandidates();
                const profileBadgeCandidates = allProfileBadgeCandidates.filter(elem => !directlyMatchedElements.has(elem));
                let fallbackCandidateIndex = 0;
                imageMappings.forEach(({ fake }, index) => {
                    if (placedMappingIndexes.has(index)) return;
                    const candidate = profileBadgeCandidates[fallbackCandidateIndex++];
                    if (candidate) {
                        this.applyBadgeSpoofToElement(candidate, fake);
                        placedMappingIndexes.add(index);
                    }
                });
                this.syncExtraBadges(imageMappings.filter((_, index) => !placedMappingIndexes.has(index)), allProfileBadgeCandidates);

                // Replace badge background and mask images
                document.querySelectorAll('div[aria-label="User Badges"] *, div[class*="profileBadges"] *, div[class*="ProfileBadges"] *, [class*="badge"], [class*="Badge"], [data-discord-orb-badge-spoofed]').forEach(elem => {
                    if (this.isDefinitelyNotBadge(elem)) return;
                    if (!this.isOwnProfileElement(elem)) return;
                    const style = window.getComputedStyle(elem);
                    imageMappings.forEach(({ original, fake }) => {
                        const matchesMapping = this.mappingMatchesElement(elem, original);
                        if (matchesMapping && (this.extractCssUrls(style.backgroundImage).length || elem.getAttribute("aria-label"))) {
                            elem.style.backgroundImage = `url(${fake})`;
                        }
                        if (matchesMapping && this.extractCssUrls(style.maskImage).length) {
                            elem.style.maskImage = `url(${fake})`;
                        }
                        if (matchesMapping && this.extractCssUrls(style.webkitMaskImage).length) {
                            elem.style.webkitMaskImage = `url(${fake})`;
                        }
                    });
                });
            } catch (err) {
                console.error("Error in replaceContent:", err);
            }
        }

        observeMutations() {
            try {
                this.observer = new MutationObserver(() => this.replaceContent());
                this.observer.observe(document.body, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                    attributeFilter: ['src', 'srcset', 'style']
                });

                // Periodic check for missed mutations
                this.replaceInterval = setInterval(() => this.replaceContent(), 500);
            } catch (err) {
                console.error("Error in observeMutations:", err);
            }
        }
    };
