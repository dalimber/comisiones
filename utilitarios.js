function recuperarTexto(idComponente) 
{
    let componente=document.getElementById(idComponente);
    let valor= componente.value;
     return valor;
}

function recuperarFloat(idComponente) 
{
    let valorTexto= recuperarTexto(idComponente);
    let valorFloat= parseFloat(valorTexto);
    return valorFloat; 
}

function mostrarTextoSp(idComponente,valor) 
{
    let componenteSp=document.getElementById(idComponente);
    componenteSp.textContent=valor;
    
}