function getObject(obj) {
  var theObj;
  if(document.all) {
    if(typeof obj=="string") {
      return document.all(obj);
    } else {
      return obj.style;
    }
  }
  if(document.getElementById) {
    if(typeof obj=="string") {
      return document.getElementById(obj);
    } else {
      return obj.style;
    }
  }
  return null;
}


function countChar(formText,labelText,textToDisplay,characters) {
  var formTextObj=getObject(formText);
  var labelTextObj=getObject(labelText);
  var length=characters - formTextObj.value.length;
  if(length <= 0) {
    length=0;
    textToDisplay='<span class="formvalueDisable"> '+textToDisplay+' </span>';
    formTextObj.value=formTextObj.value.substr(0,characters);
  }
  labelTextObj.innerHTML = textToDisplay.replace("{CHAR}",length);
}

