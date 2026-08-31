/**
 * Custos rule registry.
 * Each rule declares its own config schema here. The settings UI is
 * generated entirely from this list, add a rule, the UI grows with it,
 * no UI code to touch. Every rule gets an implicit `enabled` boolean,
 * don't declare it per rule.
 */
const CUSTOS_RULES = [
    {
        id: 'autoArchive',
        label: 'Auto-archive read messages',
        description: 'Tags unread inbox messages, then archives them once read (and unstarred, if configured).',
        fields: [
            { key: 'labelName', label: 'Label name', type: 'string', default: 'autoarchive' },
            { key: 'excludeStarred', label: 'Skip starred messages', type: 'boolean', default: true },
            { key: 'maxThreadsPerRun', label: 'Max threads per run', type: 'number', default: 100 }
        ]
    },
    {
        id: 'staleThreadSweep',
        label: 'Archive stale unread threads',
        description: 'Archives unread messages that have sat untouched past a configurable age.',
        fields: [
            { key: 'olderThanDays', label: 'Days before considered stale', type: 'number', default: 14 },
            { key: 'excludeStarred', label: 'Skip starred messages', type: 'boolean', default: true },
            { key: 'excludeImportant', label: 'Skip important messages', type: 'boolean', default: true },
            { key: 'maxThreadsPerRun', label: 'Max threads per run', type: 'number', default: 100 }
        ]
    }
];