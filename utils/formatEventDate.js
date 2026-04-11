export function formatEventDate(value) {
    if (!value) {
        return 'Datum volgt';
    }

    return new Intl.DateTimeFormat('nl-NL', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(new Date(value));
}
