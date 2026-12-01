export async function loadData() {
    try{
      const promise=await fetch("js/plants.json");
      if(!promise.ok) throw new Error("err:",promise.status)
      const plants =await promise.json();
       return plants
    }catch(err){
       console.error(err);
    }
    
}



