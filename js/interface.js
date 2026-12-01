export function togglepopup(article) {
    const modal = document.querySelector("#update-modal")
    const form = modal.querySelector("form")
    if (article) {
            form.querySelector("#common-name").value=article.querySelector(".plant-name").textContent.trim();
            form.querySelector("#scientific-name").value =article.querySelector(".plantsc-name").textContent.trim();
            form.querySelector(`#category`).value =article.querySelector("#category").textContent.trim();
            form.querySelector(`#exposition`).value=article.querySelector("#exposition").textContent.trim();
            form.querySelector(`#watering`).value=article.querySelector("#watering").textContent.trim();
            form.querySelector(`#quantity`).value=article.querySelector("#quantity").textContent.trim();
            form.querySelector(`#price`).value=article.querySelector("#price").textContent.trim();
            // form.querySelector(`#plant-image`).value = article.querySelector(".image-path")
    }
    modal.classList.remove("hidden");

}