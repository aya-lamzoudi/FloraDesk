export function validatename(form,plants) {

    let name = form.querySelector("#common-name").value;
    let error = form.querySelector("#name-err");
    
    let found= plants.some((element)=>element.name.toLowerCase() === name.toLowerCase())||false
    console.log(found)
     if(found){
        error.innerText = "this plante is already exist";
     } else if (name === "") {
        error.innerText = "this flied should not be empty";
    } else if (!/^[a-z A-ZÀ-ÿ]{3,30}$/.test(name)) {
        error.innerText = "this name is invalid";
    } else{
        error.innerText = "";
    }
}

export function validatescname(form) {

    let name = form.querySelector("#scientific-name").value;
    let error = form.querySelector("#sc-name-err");
    if (name === "") {
        error.innerText = "this flied should not be empty";
    } else if (!/^[a-z A-ZÀ-ÿ]{3,30}$/.test(name)) {
        error.innerText = "this science name is invalid";
    } else {
        error.innerText = "";
    }
}

export function validateEmptyFlied(form,id) {
    const value = form.querySelector(`#${id}`).value;
    const error = form.querySelector(`#${id}-err`);

    if (value === "") {
        error.innerText = `Choisissez un ${id}`;
        return;
    } 
    else {
        error.innerText = "";
    }
}


export function validateville(input){
    const err=document.querySelector("#search-err");
  if(input==="") {
    err.innerText="this flied should not be empty";
    return false
}
  else {
    err.innerText="";
    return true;
}
}