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
//=========================================================
// Valida un input numérico
//=========================================================
function validarNumero(input)
{

    // Elimina espacios al inicio y final
    const valor = input.value.trim();


    // Mensaje que se mostrará
    let mensaje = "";


    //-----------------------------------------------------
    // Validación: Campo vacío
    //-----------------------------------------------------
    if(valor === "")
    {
        mensaje = "Campo obligatorio";
    }

    //-----------------------------------------------------
    // Validación: Solo números
    //-----------------------------------------------------
    else if(!/^\d+$/.test(valor))
    {
        mensaje = "Solo se permiten números";
    }

    //-----------------------------------------------------
    // Validación: Máximo 5 dígitos
    //-----------------------------------------------------
    else if(valor.length > 5)
    {
        mensaje = "Máximo 5 dígitos";
    }


    //-----------------------------------------------------
    // Mostrar u ocultar mensaje
    //-----------------------------------------------------
    mostrarMensaje(input,mensaje);

}
//=========================================================
// Muestra un mensaje elegante junto al input
//=========================================================
function mostrarMensaje(input,mensaje)
{

    // Busca si ya existe un mensaje junto al input
    let burbuja = input.parentNode.querySelector(".mensajeError");


    //-----------------------------------------------------
    // Si aún no existe, la crea
    //-----------------------------------------------------
    if(!burbuja)
    {

        // Crear el elemento
        burbuja = document.createElement("div");

        // Asignar la clase CSS
        burbuja.className = "mensajeError";

        // Agregarla al contenedor
        input.parentNode.appendChild(burbuja);

    }


    //-----------------------------------------------------
    // Si existe un error
    //-----------------------------------------------------
    if(mensaje !== "")
    {

        // Cambiar el texto
        burbuja.textContent = mensaje;

        // Mostrar con transición
        burbuja.classList.add("visible");

        // Quita cualquier estado anterior
input.classList.remove("inputCorrecto");

// Marca el input como incorrecto
input.classList.add("inputError");

    }

    //-----------------------------------------------------
    // Si no existe error
    //-----------------------------------------------------
    else
    {

        // Ocultar mensaje
        burbuja.classList.remove("visible");

        // Elimina el estilo de error
input.classList.remove("inputError");

// Marca el campo como válido
input.classList.add("inputCorrecto");

    }
// Actualiza el estado del botón
validarFormulario();
}
//=========================================================
// Habilita o deshabilita el botón Calcular
//=========================================================
function validarFormulario()
{

    // Obtener los tres inputs
    const sueldo = document.getElementById("txtSueldoBase");
    const ventas = document.getElementById("txtVentas");
    const precio = document.getElementById("txtPrecio");

    // Obtener el botón
    const boton = document.getElementById("btnCalcularComi");


    //-----------------------------------------------------
    // Verificar que TODOS tengan la clase de correcto
    //-----------------------------------------------------
    const formularioCorrecto =

        sueldo.classList.contains("inputCorrecto") &&
        ventas.classList.contains("inputCorrecto") &&
        precio.classList.contains("inputCorrecto");


    //-----------------------------------------------------
    // Activar o desactivar botón
    //-----------------------------------------------------
    boton.disabled = !formularioCorrecto;

}