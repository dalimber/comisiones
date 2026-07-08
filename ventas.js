const VENTAS_BASE = 5;
function calcularComision(numeroVentas, precioProducto) 
{
    let comision = 0;
    if (numeroVentas > VENTAS_BASE) {
        let ventasExtras = numeroVentas - VENTAS_BASE;
        comision = ventasExtras * (precioProducto * 0.1);
    }
    return comision;
}
function calcular() {
    if(validarVentas()==false)
    {
        return;
    }
    //RECUPERAR PROPIEDADES DE CAJAS DE TEXTO
    /*let cmpSueldoBase= document.getElementById("txtSueldoBase");
    let cmpVentas= document.getElementById("txtVentas");
    let cmptPrecio= document.getElementById("txtPrecio");*/
    //RECUPERAR VALOR DE CAJA DE TEXTO
    /*let sueldoBaseStr=recuperarTexto("txtSueldoBase");
    let ventasStr=recuperarTexto("txtVentas");
    let precioStr=recuperarTexto("txtPrecio");*/
    //CONVERTIR VALOR STRING A FLOAT
    let sueldoBaseFlt = recuperarFloat("txtSueldoBase");
    let ventasFlt = recuperarFloat("txtVentas");
    let precioFlt = recuperarFloat("txtPrecio");
    //LLAMAR A FUNCION QUE CALCULA COMISION
    let comision = calcularComision(ventasFlt, precioFlt);
    //CALCULAR SUELDO TOTAL
    let total = sueldoBaseFlt + comision;
    //
    /*let cmpSpSueldoBase = document.getElementById("spSueldoBase");
    let cmpSpComision = document.getElementById("spComision");
    let cmpSpTotal = document.getElementById("spTotal");

    cmpSpSueldoBase.textContent = sueldoBaseFlt;
    cmpSpComision.textContent = comision;
    cmpSpTotal.textContent = total;*/

    let cmpSpSueldoBase = mostrarTextoSp("spSueldoBase",sueldoBaseFlt);
    let cmpSpComision = mostrarTextoSp("spComision",comision);
    let cmpSpTotal = mostrarTextoSp("spTotal",total);
}
function validarVentas() 
{
        let numeroVentasStr=recuperarTexto("txtVentas");
    if (numeroVentasStr.length>5) 
        {alert("Maximo 5 caracteres")
            return false;
        } 
        else 
            {return true;}
    
}