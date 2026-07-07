const VENTAS_BASE=5;
function calcularComision(numeroVentas,precioProducto) 
{
    let comision=0;
    if (numeroVentas> VENTAS_BASE) 
        {
            let ventasExtras=numeroVentas-VENTAS_BASE;
            comision=ventasExtras*(precioProducto*0.1);
        } else {
        
    }
    return comision;
}
function calcular() 
{
    //RECUPERAR PROPIEDADES DE CAJAS DE TEXTO
    let cmpSueldoBase= document.getElementById("txtSueldoBase");
    let cmpVentas= document.getElementById("txtVentas");
    let cmptPrecio= document.getElementById("txtPrecio");
    //RECUPERAR VALOR DE CAJA DE TEXTO
    let sueldoBaseStr=cmpSueldoBase.value;
    let ventasStr=cmpVentas.value;
    let precioStr=cmptPrecio.value;
    //CONVERTIR VALOR STRING A FLOAT
    let sueldoBaseFlt=parseFloat(sueldoBaseStr);
    let ventasFlt=parseFloat(ventasStr);
    let precioFlt=parseFloat(precioStr);
    //LLAMAR A FUNCION QUE CALCULA COMISION
    let comision=calcularComision(ventasFlt,precioFlt);
    //CALCULAR SUELDO TOTAL
    let total = sueldoBaseFlt+comision;
    //
    let cmpSpSueldoBase=document.getElementById("spSueldoBase");
    let cmpSpComision=document.getElementById("spComision");
    let cmpSpTotal=document.getElementById("spTotal");

    cmpSpSueldoBase.textContent=sueldoBaseFlt;
    cmpSpComision.textContent=comision;
    cmpSpTotal.textContent=total;
}