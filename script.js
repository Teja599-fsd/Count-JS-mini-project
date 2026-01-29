let counterElement = document.getElementById("countValue");

function incButton(){
    let presentCountvalue = counterElement.textContent;
    let updatedCountvalue = parseInt(presentCountvalue) + 1;
    counterElement.textContent = updatedCountvalue;
    counterElement.style.color = "green";
}

function decButton(){
    let presentCountvalue = counterElement.textContent;
    let updatedCountvalue = parseInt(presentCountvalue) - 1;
    counterElement.textContent = updatedCountvalue;
    counterElement.style.color = "red";
}

function resButton(){
    let updatedCountvalue = 0;
    counterElement.textContent = updatedCountvalue;
    counterElement.style.color = "black";
}