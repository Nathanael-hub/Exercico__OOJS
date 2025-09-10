function Veiculo(fabricante, modelo, ano, cor) {
    this.fabricante = fabricante;
    this.modelo = modelo;
    this.ano = ano;
    this.cor = cor;
}

function Moto(fabricante, modelo, ano, cor, cilindrada) {
    Veiculo.call(this, fabricante, modelo, ano, cor);
    this.cilindrada = cilindrada;
}
Moto.prototype = Object.create(Veiculo.prototype);
Moto.prototype.constructor = Moto;

function Carro(fabricante, modelo, ano, cor, portas) {
    Veiculo.call(this, fabricante, modelo, ano, cor);
    this.portas = portas;
}
Carro.prototype = Object.create(Veiculo.prototype);
Carro.prototype.constructor = Carro;



const carro1 = new Veiculo("Audi", "A3", 2015, "Preto", 4);
const moto1 = new Veiculo("Kawasaki", "Z400", 2020, "Verde", 400);

console.log(carro1);
console.log(moto1);