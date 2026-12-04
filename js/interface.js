export function togglepopup(article) {
    const modal = document.querySelector("#update-modal")
    const form = modal.querySelector("form")
    if (article) {
        form.querySelector("#common-name").value = article.querySelector(".plant-name").textContent.trim();
        form.querySelector("#scientific-name").value = article.querySelector(".plantsc-name").textContent.trim();
        form.querySelector(`#category`).value = article.querySelector("#category").textContent.trim();
        form.querySelector(`#exposition`).value = article.querySelector("#exposition").textContent.trim();
        form.querySelector(`#watering`).value = article.querySelector("#watering").textContent.trim();
        form.querySelector(`#quantity`).value = article.querySelector("#quantity").textContent.trim();
        form.querySelector(`#price`).value = article.querySelector("#price").textContent.trim();
        // form.querySelector(`#plant-image`).value = article.querySelector(".image-path")
    }
    modal.classList.remove("hidden");

}




export function showsuccess(message) {
    const success = document.querySelector("#success-msg");
    const text = document.querySelector("#success-text");

    text.innerText = message;
    success.classList.remove("hidden");

    setTimeout(() => {
        success.classList.add("hidden");
    }, 3000);
}



export function showerror(message) {
    const error = document.querySelector("#error-msg");
    const text = document.querySelector("#error-text");

    text.innerText = message;
    error.classList.remove("hidden");

    setTimeout(() => {
        error.classList.add("hidden");
    }, 3000);
}