console.log("CALCULATOR ENGAGE");
let tipo = window.prompt("Escolha uma operação (tudo minusculo, sem acento)")
let a = window.prompt("Insira um número")
let b = window.prompt("Insira outro número")
let c;

switch (tipo){
    case "soma":
        c = parseInt(a)+parseInt(b)
        window.alert(a + " mais " + b + " é igual a " + c)
        break;
    case "subtracao":
        c = parseInt(a)-parseInt(b)
        window.alert(a + " menos " + b + " é igual a " + c)
        break;
    case "multiplicacao":
        c = parseInt(a)*parseInt(b)
        window.alert(a + " vezes " + b + " é igual a " + c)
        break;
    case "divisao":
        c = parseInt(a)/parseInt(b)
        window.alert(a + " dividido por " + b + " é igual a " + c)
        break;
}