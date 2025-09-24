const Espadas = [
   Esp1 = 20,
   Esp2 = 60, 
   Esp3 = 50, 
   Esp4 = 80, 
   Esp5 = 90, 
   Esp6 = 0];

const EspadasFuerte = espadas.reduce((contador, espada) => Espada > 50 ? contador + 1 : contador, 0);

console.log(EspadasFUerte);