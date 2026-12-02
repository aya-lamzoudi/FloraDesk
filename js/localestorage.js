const CLE = 'plants';

export function sauvegarder(plants) {
    localStorage.setItem(CLE, JSON.stringify(plants));
}

export function charger() {
    return JSON.parse(localStorage.getItem(CLE)) ?? [];
}
