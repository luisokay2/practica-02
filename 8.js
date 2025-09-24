const Hechizos = [
   Hch1 = 60, 
   Hch2 =80, 
   Hch3 =110, 
   Hch4 =95, 
   Hch5 =85];

const Hechizofuerte = Hechizos.some(hechizo => hechizo > 100);

console.log(Hechizofuerte);