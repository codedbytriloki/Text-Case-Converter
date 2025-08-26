
function covertCase(type){
  
  const inputText = document.getElementById("inputText").value;
  let coverter = "";

  if(!inputText.trim()){
    return;
  }

  if(type === 'upper'){
    coverter = inputText.toUpperCase();
  }
  else if(type === 'lower'){
    coverter = inputText.toLowerCase();
  }
  else if(type === 'capitalize'){
    coverter = inputText.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  }
  else if(type === 'toggle'){
    coverter = [...inputText].map(char => {
      return char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase();
    }).join("");
  }
  document.getElementById("result").innerHTML = coverter;
  
}

// let text = "hello"
// console.log([...text]); 