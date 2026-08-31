/**
 * @function      installTriggers
 * @description   Run once, manually, from the Apps Script editor after
 *                deploying. Sets up Custos' time-driven triggers. Safe to
 *                re-run: clears any existing Custos triggers first, so it
 *                won't stack duplicates.
 */
function installTriggers() {
    removeTriggers_();

    ScriptApp.newTrigger('tagUnreadForAutoArchive')
        .timeBased()
        .everyMinutes(1)
        .create();

    ScriptApp.newTrigger('archiveReadTaggedMessages')
        .timeBased()
        .everyMinutes(10)
        .create();

    ScriptApp.newTrigger('archiveStaleUnreadThreads')
        .timeBased()
        .everyDays(1)
        .atHour(3) // low-traffic hour, adjust to taste
        .create();
}

/**
 * @function      removeTriggers_
 * @description   Deletes only the triggers Custos owns, identified by
 *                handler function name. Leaves any unrelated triggers on
 *                the account untouched.
 */
function removeTriggers_() {
    const managedFunctions = [
        'tagUnreadForAutoArchive',
        'archiveReadTaggedMessages',
        'archiveStaleUnreadThreads'
    ];
    ScriptApp.getProjectTriggers().forEach(trigger => {
        if (managedFunctions.includes(trigger.getHandlerFunction())) {
            ScriptApp.deleteTrigger(trigger);
        }
    });
}