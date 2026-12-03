const CLE = 'plants';

export function sauvegarder(plants,CLE) {
    localStorage.setItem(CLE, JSON.stringify(plants));
}

export function charger(CLE) {
    return JSON.parse(localStorage.getItem(CLE)) ?? [];
}


