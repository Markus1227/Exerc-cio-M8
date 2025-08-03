const form = document.getElementById('form-agenda');

const nome = [];
const numero = [];

let linhas = '';

form.addEventListener('submit', function(e) {
    e.preventDefault();

    adicionaLinha();
    atualizaTabela();
});

function adicionaLinha() {
    const inputNomeDoContato = document.getElementById('nome-do-contato');
    const inputNumeroDoContato = document.getElementById('numero-do-contato');

    if (nome.includes(inputNomeDoContato.value)) {
        alert(`O nome: ${inputNomeDoContato.value} já existe`);
    } else {

    nome.push(inputNomeDoContato.value);
    numero.push(inputNumeroDoContato.value);

    let linha = '<tr>';
    linha += `<td>${inputNomeDoContato.value}</td>`;
    linha += `<td>${inputNumeroDoContato.value}</td>`;
    linha += '</tr>';

    linhas += linha;

}

    inputNomeDoContato.value = '';
    inputNumeroDoContato.value = '';

}

function atualizaTabela() {
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = linhas;
}
