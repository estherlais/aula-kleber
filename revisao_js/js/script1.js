
/*
! Para editarmos o HTML precisamos descobrir as TAGS
! Const - COnstante (Não muda após o valor inicial)
! Poderia ser "let" (Variável normal) mas const é mais seguro para TAGS
*/

const btn2 = document.querySelector ("#btn2");
// ! const btn2 = document.getElementById ("btn2");

// ? Agora temos o btn2 (A TAG) para controlarmos aqui no JS

function mudarLetra(){
    // ! Pegando a tag (btn2) e mexendo no style (css) e usando Style
    // ! JavaScript DOM
    btn2.getElementsByClassName.fontSize = "22px";
}

// & Associando o botão à função
btn2.addEventListener ('click', mudarLetra);