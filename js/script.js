import { loadData, loadmetio } from "./api.js";
import { affichage, update, Delete, meteo } from "./display.js";
import { validatename, validatescname, validateEmptyFlied } from "./validation.js";
import { togglepopup } from "./interface.js";
import { filters } from "./filters.js"

import { charger, sauvegarder } from "./localestorage.js";

let plants = charger();
console.log("local", plants)
if (plants.length <= 0) {
    console.log("localstorage data")
    const data = await loadData()
    const plantsjson = data.plants
    //sauvgader data from json in local storage!
    sauvegarder(plantsjson)
    plants = charger();
}

let id = 100;
affichage(plants);


const modal = document.querySelector("#modal")
const addbtn = document.querySelector("#add-plant")
const addform = document.querySelector("#add-plant-form")
const updatemodal = document.querySelector("#update-modal")
const updateform = updatemodal.querySelector("#update-plant-form")
let updateid;

console.log("try", filters)
addbtn.addEventListener("click", (e) => {
    e.stopPropagation()
    modal.classList.remove("hidden")
})
modal.addEventListener("click", (e) => {
    if (e.target.id == "close-btn" || e.target.id == "popup-cancel" || e.target.id === e.currentTarget.id) {
        modal.classList.add("hidden")
    }
})

updatemodal.addEventListener("click", (e) => {
    if (e.target.id == "close-btn" || e.target.id == "popup-cancel" || e.target.id === e.currentTarget.id) {
        updatemodal.classList.add("hidden")

    }
})
//event lisner sur article container


const articlecontainer = document.querySelector("#plants-container")

articlecontainer.addEventListener("click", (e) => {

    let article = e.target.closest("article")
    console.log(article)
    updateid = article.dataset.id
    console.log(id)
    console.log(e.target)
    if (e.target.id == "delete-plant") {
        const confirm = document.querySelector("#confirme-delete")
        confirm.classList.remove("hidden")
        confirm.addEventListener("click", (e) => {
            // console.log(e.target)
            if (e.target.id == "delete-close-btn" || e.target.id == "delete-cancel-btn") {
                confirm.classList.add("hidden")

            } else if (e.target.id == "delete-confirm-btn") {
                console.log(plants.length)
                Delete(plants, updateid)
                console.log(plants.length)
                sauvegarder(plants)
                affichage(plants)

                confirm.classList.add("hidden")

            }
        })

    }
    if (e.target.id == "update-plant") {
        togglepopup(article)

    }
})
// add form event lisner
addform.addEventListener("submit", (e) => {
    e.preventDefault()
    validatename(addform)
    validatescname(addform)
    validateEmptyFlied(addform, "category")
    validateEmptyFlied(addform, "exposition")
    validateEmptyFlied(addform, "price")
    validateEmptyFlied(addform, "quantity")
    validateEmptyFlied(addform, "watering")

    // check errors

    let errors = addform.querySelectorAll(".message");
    let haserror = Array.from(errors).some(error => error.innerText !== "")
    console.log(haserror)

    if (!haserror) {
        const newplant = {
            "id": Date.now(),
            "name": addform.querySelector("#common-name").value,
            "scientificName": addform.querySelector("#scientific-name").value,
            "category": addform.querySelector(`#category`).value,
            "exposition": addform.querySelector(`#exposition`).value,
            "watering": addform.querySelector(`#watering`).value,
            "quantity": addform.querySelector(`#quantity`).value,
            "price": addform.querySelector(`#price`).value,
            "image": addform.querySelector(`#plant-image`).value ?? './img/default-img.jpg',
        }
        plants.push(newplant)
        sauvegarder(plants)
        affichage(plants);
        modal.classList.add("hidden")
        addform.reset()
    }
})

// update form eventlisner
updateform.addEventListener("submit", (e) => {
    e.preventDefault()
    validatename(updateform)
    validatescname(updateform)
    validateEmptyFlied(updateform, "category")
    validateEmptyFlied(updateform, "exposition")
    validateEmptyFlied(updateform, "price")
    validateEmptyFlied(updateform, "quantity")
    validateEmptyFlied(updateform, "watering")

    // check errors

    let errors = updateform.querySelectorAll(".message");
    let haserror = Array.from(errors).some(error => error.innerText !== "")
    console.log(haserror)

    if (!haserror) {
        plants.forEach(element => {
            if (element.id == updateid) {
                update(updateform, element)
            }
        });
        sauvegarder(plants)
        affichage(plants);
        updatemodal.classList.add("hidden")
        updateform.reset()
    }
})


// filter & tri & recherche

//recherch
const input = document.querySelector("#search")
input.addEventListener("input", (e) => {
    filters.recherch = input.value
    affichage(plants)
})
const category = document.querySelector("#category")
category.addEventListener("change", (e) => {
    filters.category = category.value
    console.log(filters)
    affichage(plants)
})
const sort = document.querySelector("#sort")
sort.addEventListener("change", (e) => {
    console.log(sort.value)
    filters.sort = sort.value
    console.log(filters)
    affichage(plants)
})

let ville = "safi"
let meteodata = await loadmetio(ville)
meteo(meteodata.current,ville)
document.querySelector("#city").addEventListener("change", async () => {
    ville = document.querySelector("#city").value
     meteodata = await loadmetio(ville)
    console.log("hey")
    console.log(meteodata.current.temperature_2m, "hioh ioh")
    meteo(meteodata.current,ville)
})

