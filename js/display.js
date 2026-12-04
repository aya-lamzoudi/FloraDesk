
import { filter } from "./filters.js";
export function affichage(arr) {

    arr = filter(arr);

    const container = document.querySelector("#plants-container")
    container.innerHTML = ""
    if (arr.length <= 0) {
        const empty = document.createElement("div")
        empty.className = "w-full text-center py-12 col-span-full"
        empty.innerHTML = `
             <p class="text-xl font-semibold">Aucune plante trouvée </p>
                <p class="text-gray-500 mt-2">
                    Essayez de modifier votre recherche ou vos filtres.
                </p>
        `
        container.appendChild(empty);

        // return;
    }
    arr.forEach(element => {
        const article = document.createElement("article");
        article.className = "bg-white rounded-xl overflow-hidden border border-[#e5e1d6] shadow-sm flex flex-col "
        article.dataset.id = element.id
        article.innerHTML = `
               <div class="h-[125px] bg-[#e3efdf] flex items-center justify-center relative">
                        <span id="critique" class=" absolute bg-red-600 p-1 rounded-full top-1 right-1 text-[12px] font-bold hidden"> Stock critique </span>
                        <img src="${element.image}" alt="${element.name}" class="image-path w-full h-full object-cover"
                            onerror="this.onerror=null; this.src='./img/default-img.png';">
                </div>

                    <div class="p-4">
                        <h3 id="name" class="plant-name font-bold text-lg flex items-center">${element.name}</h3>
                        <p id="scientificName" class="plantsc-name text-sm text-gray-500 italic sm:mt-5">${element.scientificName}</p>
                        <p id="category" class="text-sm text-[#2f6040] font-semibold ">
                            ${element.category}
                        </p>
                        <div class="flex flex-col items-start gap-1 sm:flex-row sm:justify-between text-[13px] mt-1">

                            <span id="exposition" class="inline-flex items-center gap-1 rounded-full
                                px-2 py-1 font-medium bg-green-100 text-green-700">
                                        ${element.exposition} 
                            </span> 
                            <p  class="inline-flex items-center gap-1 rounded-[10px]
                                px-3 py-1 font-medium bg-indigo-100 text-indigo-700">
                                    watering:  <span id="watering">${element.watering} </span> 
                            </p>

                        </div>
                        <div class="flex justify-between text-sm mt-3">
                            <span>Quantité : <span id="quantity">${element.quantity}</span> </span>
                            <span class="font-bold"><span id="price">${element.price}</span> DH</span>
                       </div>

                        <div class="mt-auto grid grid-cols-2 gap-2 pt-3 sm:pt-4">
                            <button id="update-plant" class="rounded-lg border border-[#2f6040] py-1.5 sm:py-2
                                     text-xs sm:text-sm font-medium text-[#2f6040] transition hover:bg-[#e3efdf]">
                                Modifier
                            </button>

                            <button id="delete-plant" class="rounded-lg border border-red-400 py-1.5 sm:py-2
                                    text-xs sm:text-sm font-medium text-red-600 transition hover:bg-red-50">
                                Supprimer
                            </button>
                        </div>
                    </div>
        `
        //         article.innerHTML = `
        // <div class="h-[125px] bg-[#e3efdf] flex items-center justify-center relative">
        //     <span id="critique" class=" absolute bg-red-600 p-1 rounded-full top-1 right-1 text-[12px] font-bold hidden"> Stock
        //         critique </span>
        //     <img src="${element.image}" alt="${element.name}" class="image-path w-full h-full object-cover"
        //         onerror="this.onerror=null; this.src='./img/default-img.png';">
        // </div>

        // <div class="p-4">
        //     <h3 id="name" class="plant-name font-bold text-lg h-[50px] flex items-center">${element.name}</h3>
        //     <p id="scientificName" class="plantsc-name text-sm text-gray-500 italic">${element.scientificName}</p>

        //     <p id="category" class="text-sm text-[#2f6040] font-semibold m-1">
        //         ${element.category}
        //     </p>
        //     <div class="flex justify-between text-[13px] mt-1">

        //         <span id="exposition" class="inline-flex items-center gap-1 rounded-full
        //                                 px-2 py-1 font-medium bg-green-100 text-green-700">
        //             ${element.exposition}
        //         </span>
        //         <p class="inline-flex items-center gap-1 rounded-[10px]
        //                                 px-3 py-1 font-medium bg-indigo-100 text-indigo-700">
        //             watering: <span id="watering">${element.watering} </span>
        //         </p>

        //     </div>
        //     <div class="flex justify-between text-sm mt-3">
        //         <span>Quantité : <span id="quantity">${element.quantity}</span> </span>
        //         <span class="font-bold"><span id="price">${element.price}</span> DH</span>
        //     </div>

        // <div class="mt-auto grid grid-cols-2 gap-2 pt-3 sm:pt-4">
        //                             <button id="update-plant" class="rounded-lg border border-[#2f6040] py-1.5 sm:py-2
        //                                      text-xs sm:text-sm font-medium text-[#2f6040] transition hover:bg-[#e3efdf]">
        //                                 Modifier
        //                             </button>

        //                             <button id="delete-plant" class="rounded-lg border border-red-400 py-1.5 sm:py-2
        //                                     text-xs sm:text-sm font-medium text-red-600 transition hover:bg-red-50">
        //                                 Supprimer
        //                             </button>
        //                         </div>
        // </div>
        // `
        if (element.quantity <= 5) article.querySelector("#critique").classList.remove("hidden")
        container.appendChild(article)
        statiqtique(arr)
    });
}


export function update(form, plant) {
    plant.name = form.querySelector("#common-name").value
    plant.scientificName = form.querySelector("#scientific-name").value
    plant.category = form.querySelector(`#category`).value
    plant.exposition = form.querySelector(`#exposition`).value
    plant.watering = form.querySelector(`#watering`).value
    plant.quantity = form.querySelector(`#quantity`).value
    plant.price = form.querySelector(`#price`).value
    if (form.querySelector(`#plant-image`).value !== "") plant.image = form.querySelector(`#plant-image`).value


}

export function Delete(plants, updateid) {
    let index = plants.findIndex(element => element.id === updateid);
    plants.splice(index, 1)
}

function statiqtique(array) {
    const totalreferences = document.querySelector("#total-references")
    const totalquantity = document.querySelector("#total-quantity")
    const totalvalue = document.querySelector("#total-value")

    let reference = 0;
    array.forEach(element => {
        if (element.quantity > 0) reference++
    });

    totalreferences.innerText = reference
    totalquantity.innerText = array.reduce((acc, element) => acc + Number(element.quantity), 0)
    totalvalue.innerText = array.reduce((acc, element) => acc + Number(element.price) * Number(element.quantity), 0).toFixed(2)

}

export function meteo(object) {

    document.querySelector("#weather-error").classList.add("hidden")
    document.querySelector("#weather-loader").classList.add("hidden")
    document.querySelector("#city-error").classList.add("hidden")
    const meteo = document.querySelector("#meteo");
    meteo.querySelector("#city").value = ""
    meteo.querySelector("#city-name").innerText = object.ville
    meteo.querySelector(".city").innerText = object.ville
    meteo.querySelector("#temperature").innerText = `${object.temperature_2m}`
    meteo.querySelector("#wind").innerText = `${object.wind_speed_10m}`
    meteo.querySelector("#precipitation").innerText = `${object.precipitation}`
    document.querySelector("#weather-advice").innerText = advice(object.temperature_2m, object.precipitation, object.wind_speed_10m)

    updateWeatherdate(object)

}

export function updateWeatherdate(meteoobj) {
    let minutes = Math.floor((Date.now() - meteoobj.lastupdate) / 60000);
    let seconds = Math.floor(((Date.now() - meteoobj.lastupdate) % 60000) / 1000);
    document.querySelector("#last-update").innerText = `${minutes} min ${seconds} sec`
}

function advice(temperature, precipitation, windSpeed) {

    if (precipitation >= 10) {
        return "Risque de pluie : réduire l'arrosage extérieur";
    }

    if (temperature >= 35) {
        return "Forte chaleur : surveiller l'hydratation";
    }

    if (temperature <= 5) {
        return "Risque de froid : protéger les plantes sensibles";
    }

    if (windSpeed >= 30) {
        return "Vent fort : protéger les plantes fragiles";
    }

    return "Conditions favorables : maintenir l'entretien habituel";
}