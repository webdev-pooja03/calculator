const dispaly=document.getElementById('display');

function pick(val){
    document.getElementById("display").value+=val;
}

function clear(){
    dispaly.value='';
}

// Delete last character
function deleteLast(){
    dispaly.value.slice(0,-1);
}

// Calculate Result
function result(){
    try{
        dispaly.value=eval(dispaly.value);
    }
    catch(error){
        dispaly.value='Error';
    }
}
