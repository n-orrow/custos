/**
 * @function      archiveStaleUnreadThreads
 * @description   Archives unread inbox threads older than a configured
 *                threshold, regardless of the autoarchive label. Single-step:
 *                no tagging phase, unlike the autoArchive rule.
 * @trigger       Time-driven, daily.
 */
function archiveStaleUnreadThreads() {
    const config = getRuleConfig_('staleThreadSweep');
    if (!config.enabled) return;

    const starredExclusion = config.excludeStarred ? '-is:starred' : '';
    const importantExclusion = config.excludeImportant ? '-is:important' : '';
    const query = `in:inbox is:unread older_than:${config.olderThanDays}d ${starredExclusion} ${importantExclusion}`
        .trim()
        .replace(/\s+/g, ' ');
    const threads = GmailApp.search(query, 0, config.maxThreadsPerRun);

    if (threads.length === 0) return;

    GmailApp.moveThreadsToArchive(threads);
}