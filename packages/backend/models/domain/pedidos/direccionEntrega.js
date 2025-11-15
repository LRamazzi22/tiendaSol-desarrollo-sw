export class DireccionEntrega
{
    constructor(calle, altura, departamento, codigoPostal, ciudad, provincia, pais)
    {
        this.calle = calle;
        this.altura = altura;
        this.departamento = departamento;
        this.codigoPostal = codigoPostal;
        this.ciudad = ciudad;
        this.provincia = provincia;
        this.pais = pais;
    }

    toString() {
        return `${this.calle} ${this.altura}${this.departamento ? ', ' + this.departamento : ''}, 
        ${this.codigoPostal} ${this.ciudad}, ${this.provincia}, ${this.pais}`;
    }

}
