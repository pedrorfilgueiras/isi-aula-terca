function calcular (){
    // passo 1 - obter o valor que o usuario digitou no INPUT
    // passo 2 - realizar o calculo
    /// passo 3 - alterar o conteudo do o que tem na tag SPAN

    let valorbr = document.getElementById("valorbr").value; 
    let valours = valorbr * 5.403;
    document.getElementById("valor").innerHTML = valours;
}