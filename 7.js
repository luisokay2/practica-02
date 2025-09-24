const Pergaminos = [
   Per1 = 65, 
   Per2 = 70, 
   Per3 = 85, 
   Per4 = 90, 
   Per5 = 50];

const Legibles = Pergaminos.every(pergamino => pergamino > 60);

console.log(Legibles);