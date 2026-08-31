/**
 * @function      getRuleConfig_
 * @description   Merges stored Script Properties for a rule over its schema
 *                defaults, so a fresh install works sensibly before anyone's
 *                touched the settings UI.
 */
function getRuleConfig_(ruleId) {
    const schema = CUSTOS_RULES.find(rule => rule.id === ruleId);
    if (!schema) throw new Error(`Unknown rule id: ${ruleId}`);

    const stored = PropertiesService.getScriptProperties().getProperty(`rule_${ruleId}`);
    const storedValues = stored ? JSON.parse(stored) : {};

    const config = { enabled: storedValues.enabled ?? false };
    schema.fields.forEach(field => {
        config[field.key] = storedValues[field.key] ?? field.default;
    });

    return config;
}

/**
 * @function      setRuleConfig_
 * @description   Persists a rule's full config object to Script Properties.
 *                Called by the settings UI's save handler.
 */
function setRuleConfig_(ruleId, values) {
    PropertiesService.getScriptProperties().setProperty(`rule_${ruleId}`, JSON.stringify(values));
}