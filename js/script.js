var titulo_pagina = document.getElementById('titulo_pagina');
titulo_pagina.textContent = 'Samuel Nutrição';

var pacientes = document.querySelectorAll('.paciente')
console.log(pacientes);

for(var contador = 0; contador <= 4; contador++) {
  
  var tdPeso = pacientes[contador].querySelector('.info-peso');
  var peso = tdPeso.textContent;
  console.log(peso);

  var tdAltura = pacientes[contador].querySelector('.info-altura');
  var altura = tdAltura.textContent;
  
  var tdGordura = pacientes[contador].querySelector('.info-gordura');
  var gordura = tdGordura.textContent;
  
  var tdImc = pacientes[contador].querySelector('.info-imc');
  var imc = tdImc.textContent;

  var pesoEhValido = true;
  var alturaEhValida = true;

  if (peso < 0) { 

    tdPeso.textContent = 'Peso inválido';
    }

  if (altura < 1.10) {
    tdAltura.textContent = 'Altura inválida';
  }
    

  
}
function calculaImc(peso, altura){
  imc = peso / (altura * altura);
  return imc.toFixed(2);
}

// var nome = document.getElementById('nome');
// nome.textContent = 'tonhão';

// var celulapeso = document.getElementById('peso');
// var peso = celulapeso.textContent;

// var celulaaltura = document.getElementById('altura');
//var altura = celulaaltura.textContent;

// var celulagordura = document.getElementById('gordura')
// var gordura = celulagordura.textContent;

// if (peso <0 ) {
//  celulapeso.textContent = 'Peso inválido';
// }

// if (altura < 1,10 ) {
//  celulaaltura.textContent = 'Altura inválida';
// }
// if (gordura < 0) { celulagordura.textContent = 'Gordura inválida';
// }


