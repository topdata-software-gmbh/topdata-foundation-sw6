import '@topdata-software-gmbh/design-tokens/tokens.css';
import '@topdata-software-gmbh/ui-kit-web-vue3/styles.css';
import { useTheme } from '@topdata-software-gmbh/ui-kit-web-vue3/core';

import './init/services.init';
import './app/component/topdata-plugin-intro';

// Apply the shared Topdata design-system theme (data-theme on <html>) so the
// banner tokens match the user's light/dark preference.
useTheme();
