import { TdButton, TdIcon } from '@topdata-software-gmbh/ui-kit-web-vue3/core';
import logoUrl from '@topdata-software-gmbh/ui-kit-web-vue3/topdata-logo-horizontal.svg?url';
import template from './template.twig';
import './style.scss';

const { Component } = Shopware;

/**
 * Base URL of the Topdata documentation site.
 *
 * The manual URL of a plugin is derived from its class name, because that is how the docs
 * site derives the slug: the last segment of `extra.shopware-plugin-class`
 * (`TopdataTopFeedSW6`) lowercased (`topdatatopfeedsw6`). Keep this in sync with the docs
 * site when the domain moves.
 */
const DOC_BASE_URL = 'https://docs-v2.topinfra.de';
const WEBSITE_URL = 'https://www.topdata.de/';

Component.register('topdata-plugin-intro', {
    template,

    components: {
        TdButton,
        TdIcon,
    },

    props: {
        pluginName: {
            type: String,
            required: false,
            default: '',
        },
        docUrl: {
            type: String,
            required: false,
            default: '',
        },
    },

    data() {
        return {
            visible: true,
            logoUrl,
            websiteUrl: WEBSITE_URL,
        };
    },

    computed: {
        isGerman(): boolean {
            const session = Shopware.State.get('session');
            if (!session || !session.currentLocale) {
                return true;
            }
            return session.currentLocale.startsWith('de-');
        },

        resolvedDocUrl(): string {
            if (this.docUrl) {
                return this.docUrl;
            }
            if (this.pluginName) {
                return `${DOC_BASE_URL}/manuals/${this.pluginName.toLowerCase()}/`;
            }
            return `${DOC_BASE_URL}/`;
        },
    },

    methods: {
        /**
         * Opens an external URL in a new browser tab.
         */
        openLink(url: string): void {
            window.open(url, '_blank', 'noopener,noreferrer');
        },

        /**
         * Hides the banner (and its now empty card wrapper) for the current view.
         */
        dismiss(): void {
            this.visible = false;

            const cardWrapper = this.$el?.closest('.sw-card') || this.$el?.closest('.mt-card');
            if (cardWrapper) {
                cardWrapper.style.display = 'none';
            }
        },
    },

    mounted() {
        const cardWrapper = this.$el.closest('.sw-card') || this.$el.closest('.mt-card');
        if (cardWrapper) {
            cardWrapper.style.boxShadow = 'none';
            cardWrapper.style.border = 'none';
            cardWrapper.style.background = 'transparent';
            cardWrapper.style.padding = '0';

            // The banner brings its own title, so hide the card header (e.g. "Topdata")
            // that the plugin's config.xml may declare for the surrounding card.
            const cardHeader =
                cardWrapper.querySelector('.sw-card__header') ||
                cardWrapper.querySelector('.mt-card__header');
            if (cardHeader) {
                cardHeader.style.display = 'none';
            }

            const cardContent =
                cardWrapper.querySelector('.sw-card__content') ||
                cardWrapper.querySelector('.mt-card__content');
            if (cardContent) {
                cardContent.style.padding = '0';
            }
        }
    },
});
