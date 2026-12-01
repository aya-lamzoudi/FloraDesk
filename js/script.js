import { loadData } from "./api.js";
import { affichage } from "./display.js";
import { validatename, validatescname, validateEmptyFlied } from "./validation.js";
const data = await loadData()
const plants = data.plants
let id = 100;
affichage(plants);

const modal = document.querySelector("#modal")
const addbtn = document.querySelector("#add-plant")
const addform = modal.querySelector("#add-plant-form")
addbtn.addEventListener("click", (e) => {
    e.stopPropagation()
    modal.classList.remove("hidden");
})
modal.addEventListener("click", (e) => {
    if (e.target.id == "close-btn" || e.target.id == "popup-cancel" || e.target.id === e.currentTarget.id) {
        modal.classList.add("hidden")
    }
})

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
            "id": id++,
            "name": addform.querySelector("#common-name").value,
            "scientificName": addform.querySelector("#scientific-name").value,
            "category": addform.querySelector(`#category`).value,
            "exposition": addform.querySelector(`#exposition`).value,
            "watering": addform.querySelector(`#watering`).value,
            "quantity": addform.querySelector(`#quantity`).value,
            "price": addform.querySelector(`#price`).value,
            "image": addform.querySelector(`#plant-image`).value?? './img/default-img.jpg',
        }
        plants.push(newplant)
        affichage(plants);
        modal.classList.add("hidden")
    }
})




