import { loadData } from "./api.js";
import { affichage } from "./display.js";

const data= await loadData()
const plants=data.plants
affichage(plants);

const modal= document.querySelector("#modal")
const addbtn=document.querySelector("#add-plant")
const addform=modal.querySelector("#add-plant-form")
addbtn.addEventListener("click",(e)=>{
    e.stopPropagation()
    modal.classList.remove("hidden");
})
modal.addEventListener("click",(e)=>{
    if(e.target.id=="close-btn" || e.target.id=="popup-cancel"|| e.target.id === e.currentTarget.id ){
        modal.classList.add("hidden")
    }
})

addform.addEventListener("submit",(e)=>{
    e.preventDefault()
    
})




