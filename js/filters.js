export let filters = {
    recherch: "",
    category: "tous",
    sort: "name-asc"
};

console.log(filters)
function sortPlants(plants, tri) {
    const sortOptions = {
        "name-asc": (a, b) => a.name.localeCompare(b.name),
        "name-desc": (a, b) => b.name.localeCompare(a.name),
        "price-asc": (a, b) => a.price - b.price,
        "price-desc": (a, b) => b.price - a.price,
        "quantity-asc": (a, b) => a.quantity - b.quantity,
        "quantity-desc": (a, b) => b.quantity - a.quantity
    };

    let compare = sortOptions[tri];

    if (!compare) compare = sortOptions["name-asc"];

    return plants.toSorted(compare);
}


export function filter(array) {
    array = sortPlants(array, filters.sort)
    console.log(array)
    return array.filter((element) =>
     (element.name.toLowerCase().includes(filters.recherch.toLowerCase()) ||
      element.scientificName.toLowerCase().includes(filters.recherch.toLowerCase()))
     && (filters.category == "tous" || element.category === filters.category)
    )
}