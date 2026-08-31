/**
 * @function      tagUnreadForAutoArchive
 * @description   Labels unread inbox threads that aren't already tagged, so
 *                they can be picked up for archival once read.
 * @trigger       Time-driven, every 1 minute.
 */
function tagUnreadForAutoArchive() {
    const config = getRuleConfig_('autoArchive');
    if (!config.enabled) return;

    const label = getOrCreateLabel_(config.labelName);
    const query = `in:inbox is:unread -label:${config.labelName}`;
    const threads = GmailApp.search(query, 0, config.maxThreadsPerRun);

    if (threads.length === 0) return;

    label.addToThreads(threads);
}

/**
 * @function      archiveReadTaggedMessages
 * @description   Archives tagged threads once read (and unstarred, if
 *                configured), then removes the tag.
 * @trigger       Time-driven, every 10 minutes.
 */
function archiveReadTaggedMessages() {
    const config = getRuleConfig_('autoArchive');
    if (!config.enabled) return;

    const label = getOrCreateLabel_(config.labelName);
    const starredExclusion = config.excludeStarred ? '-is:starred' : '';
    const query = `label:${config.labelName} -is:unread ${starredExclusion}`.trim();
    const threads = GmailApp.search(query, 0, config.maxThreadsPerRun);

    if (threads.length === 0) return;

    GmailApp.moveThreadsToArchive(threads);
    label.removeFromThreads(threads);
}

/**
 * @function      getOrCreateLabel_
 * @description   Fetches a Gmail label by name, creating it if missing.
 */
function getOrCreateLabel_(name) {
    return GmailApp.getUserLabelByName(name) || GmailApp.createLabel(name);
}