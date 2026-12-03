export async function loadData() {
   try {
      const promise = await fetch("js/plants.json");
      if (!promise.ok) throw new Error("err:", promise.status)
      const plants = await promise.json();
      return plants
   } catch (err) {
      console.error(err);
   }

}

export async function loadmetio(ville) {
   try {
      document.querySelector("#weather-loader").classList.remove("hidden")
      const responce = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&countryCode=MA`
      )
      if (!responce.ok) throw new Error("err status is ,", responce.status)
         console.log(responce.status,":status")
      // if(responce.status===404){
      //    document.querySelector("#weather-loader").classList.add("hidden")
      //    document.querySelector("#city-error").classList.remove("hidden")
      //    return;
      // }
      const firstrequeste = await responce.json();
      console.log(firstrequeste.results)
      
      if(firstrequeste.results===undefined){
         console.log("not found this ville")
          document.querySelector("#weather-loader").classList.add("hidden")
         document.querySelector("#city-error").classList.remove("hidden")
         return;
      }
      const firstdata = {
         latitude: firstrequeste.results[0].latitude,
         longitude: firstrequeste.results[0].longitude
      }
      console.log(firstrequeste.results[0])
      const responce2 = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${firstdata.latitude}&longitude=${firstdata.longitude}&current=temperature_2m,wind_speed_10m,precipitation&daily=precipitation_probability_max&forecast_days=1&timezone=auto`)
      console.log(responce2.status,":status")
      const secondrequest=await responce2.json()
      console.log(secondrequest);
      return secondrequest;
   } catch (e) {
      console.log(e)
      document.querySelector("#weather-loader").classList.add("hidden")
      document.querySelector("#weather-error").classList.remove("hidden")
   }
}



