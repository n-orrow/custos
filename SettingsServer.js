/**
 * @function      doGet
 * @description   Serves the settings page. This is the web app entry point,
 *                requires a deployment (Deploy > New deployment > Web app).
 */
function doGet() {
    return HtmlService.createTemplateFromFile('Settings')
        .evaluate()
        .setTitle('Custos Settings')
        .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * @function      include
 * @description   Server-side include, called from scriptlets in Settings.html
 *                (e.g. <?!= include('Stylesheet'); ?>) to pull in Stylesheet.html
 *                and JavaScript.html as raw content at template-evaluation time.
 */
function include(filename) {
    return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * @function      getSettingsData
 * @description   Called from Settings.html via google.script.run. Returns
 *                every rule's schema plus its current (stored-or-default)
 *                config, so the page can render itself without knowing
 *                anything about individual rules.
 */
function getSettingsData() {
    return CUSTOS_RULES.map(rule => ({
        id: rule.id,
        label: rule.label,
        description: rule.description,
        fields: rule.fields,
        config: getRuleConfig_(rule.id)
    }));
}

/**
 * @function      saveRuleConfig
 * @description   Called from Settings.html on save. Persists the submitted
 *                values and returns the reconciled config back to the page.
 */
function saveRuleConfig(ruleId, values) {
    setRuleConfig_(ruleId, values);
    return getRuleConfig_(ruleId);
}