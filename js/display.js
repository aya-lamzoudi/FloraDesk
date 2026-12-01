
export function affichage(arr){
    console.log(arr);
    
    const container=document.querySelector("#plants-container")
    arr.forEach(element => {
        const article= document.createElement("article");
        article.className="bg-white rounded-xl overflow-hidden border border-[#e5e1d6] shadow-sm"
        article.dataset.id=element.id
        article.innerHTML=`
        <div class="h-[125px] bg-[#e3efdf] flex items-center justify-center">
                        <img src="${element.image}" alt="" class="w-full h-full object-cover"
                            onerror="this.onerror=null; this.src='./img/default-img.jpg';">
                    </div>

                    <div class="p-4">
                        <h3 id="name" class="font-bold text-lg">${element.name}</h3>
                        <p id="scientificName" class="text-sm text-gray-500 italic">${element.scientificName}</p>

                        <p id="category" class="text-sm text-[#2f6040] font-semibold mt-1">
                            ${element.category}
                        </p>

                        <div class="flex justify-between text-sm mt-3">
                            <span id= "quantity">Quantité : ${element.quantity}</span>
                            <span id="price" class="font-bold">${element.price} DH</span>
                        </div>

                        <div class="grid grid-cols-2 gap-2 mt-4">
                            <button class="border border-[#2f6040] text-[#2f6040]
                                           rounded-lg py-2 hover:bg-[#e3efdf]">
                                Modifier
                            </button>

                            <button class="border border-red-400 text-red-600
                                           rounded-lg py-2 hover:bg-red-50">
                                Supprimer
                            </button>
                        </div>
                    </div>
        `
        container.appendChild(article)
    });
}