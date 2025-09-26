let nameCard = document.querySelector('.card_detail_name');
let nameInput = document.querySelector('#cardholder');
let nameErrorDiv= document.querySelector('.form_cardholder_error');

//card number
let numberCard = document.querySelector('.card_number');
let numberInput = document.querySelector('#cardNumber');
let numberErrorDiv = document.querySelector('.form_inputnumber_error');

//MM
let monthCard = document.querySelector('.card_month');
let monthInput = document.querySelector('#cardMonth');
let monthErrorDiv = document.querySelector('.form_input_mm_error');

//yy
let yearCard = document.querySelector('.card_year');
let yearInput = document.querySelector('#cardYear');
let yearErrorDiv = document.querySelector('.form_input_yy_error');

//CVC
let cvcCard = document.querySelector('.card_back_cvc');
let cvcInput =document.querySelector('#cardCvc');
let cvcErrorDiv = document.querySelector('.form_input_cvc_error');

//ingreso dinamico del nombre
nameInput.addEventListener('input', ()=>{
    if(nameInput.value == ''){
        nameCard.innerText = 'jane appleseed'
    }else{
        nameCard.innerText = nameInput.value;
    }
    
});

//ingreso dinamico del numero
numberInput.addEventListener('input', ()=>{
    let inputValue = event.target.value;
    //actualizando grafica mente la tarjeta
    numberCard.innerText = numberInput.value;
    
     //validando que hay una letra
    let regExp = /[A-z]/g;
    if (regExp.test(numberInput.value)){
        showError(numberInput, numberErrorDiv, 'wrong format, numbers only');
        
    }else{
        /*para evitar que el usuario coloque espacios y para especificar que se escriban solo numeros y se espacie cada 4 numeros*/
        numberInput.value = inputValue.replace(/\s/g, '').replace(/([0-9]{4})/g, '$1 ').trim();
        showError(numberInput, numberErrorDiv, '', false);
    }
     
    //para cuando no se escriba nada se coloquen los ceros
    if(numberInput.value == ''){
        numberCard.innerText = '0000 0000 0000 0000';
    }
});

//ingreso dinamico del mes
monthInput.addEventListener('input', ()=>{
    monthCard.innerText = monthInput.value;
    validateLetters(monthInput, monthErrorDiv)  
});

//ingreso dinamico del año
yearInput.addEventListener('input', ()=>{
    yearCard.innerText = yearInput.value;
    validateLetters(yearInput, yearErrorDiv)
});

//ingreso dinamico del cvc
cvcInput.addEventListener('input', ()=>{
    cvcCard.innerText = cvcInput.value;
    validateLetters(cvcInput, cvcErrorDiv);
});

//boton de confirmar
let confirmBtn = document.querySelector('.form_submit')

let nameValidation = false;
let numberValidation = false;
let monthValidation = false;
let yearValidation = false;
let cvcValidation = false;

//seccion formulario y thanks
let formSection = document.querySelector('.form');
let thankSection = document.querySelector('.thanks_section');


confirmBtn.addEventListener('click', event=>{
     event.preventDefault();
   

    //validar name cuando esten vacios
    if(verifyIsFilled(nameInput, nameErrorDiv)){
        nameValidation = true;
    }else{
        nameValidation = false;
    };

    //validar numero
    if(verifyIsFilled(numberInput, numberErrorDiv) == true){
        if(numberInput.value.length == 19){
            showError(numberInput, numberErrorDiv, '', false); 
            numberValidation = true;
        }else{
            showError(numberInput, numberErrorDiv, 'wrong number');
            numberValidation = false;
        }
    };



    
    //validar mes
    if(verifyIsFilled(monthInput, monthErrorDiv)){
       if(parseInt(monthInput.value)>0 && parseInt(monthInput.value)<=12){
          showError(monthInput, monthErrorDiv, '', false);
          monthValidation = true;
       }else{
          showError(monthInput, monthErrorDiv, 'Wrong Month');
          monthValidation = false;
       }
    }

    //validar año
    if(verifyIsFilled(yearInput, yearErrorDiv)){
        if(parseInt(yearInput.value)>= 25 && parseInt(yearInput.value)<30){
            showError(yearInput, yearErrorDiv, '', false);
            yearValidation = true;
        }else{
            showError(yearInput, yearErrorDiv, 'wrong year');
            yearValidation = false;
        }
    }
    //validar cvc
    if(verifyIsFilled(cvcInput, cvcErrorDiv)){
        if(cvcInput.value.length == 3){
            showError(cvcInput, cvcErrorDiv, '', false);
            cvcValidation = true;
        }else{
            showError(cvcInput, cvcErrorDiv, 'wrong cvc')
            cvcValidation = false;
        }
    }

    //para quitar el formulario y que aparesca thank you
    if(nameValidation == true && numberValidation == true && monthValidation == true && yearValidation  == true && cvcValidation == true){
        formSection.style.display = 'none';
        thankSection.style.display = 'block';
    }
});





//funciones
function showError(divInput, divError, msgError, show = true){
    if(show){
        divError.innerText = msgError;
        divInput.style.borderColor = '#FF0000';
    }else{
    //para cuando se quita el error vuelva a su estado normal
        divError.innerText = msgError;
        divInput.style.borderColor = 'hsl(212, 12%, 71%)';
   }
}

//para validar que no quede con espacios vacios
function verifyIsFilled(divInput, divError){
    if(divInput.value.length > 0){
        showError(divInput, divError, "",false);
        return true;
    }else{
        showError(divInput, divError,"Can't be blank");
        return false;
    }
}

//validar que solo se escriban numeros
function validateLetters(input, divError){
    let regExp = /[A-z]/g;
    if (regExp.test(input.value)){
        showError(input, divError, 'wrong format, numbers only');
    }else{
        showError(input, divError, '',false)
    }
}