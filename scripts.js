// Referências aos campos do formulário
const form = document.getElementById('userForm');
const nome = document.getElementById('nome');
const email = document.getElementById('email');
const cep = document.getElementById('cep');
const rua = document.getElementById('rua');
const bairro = document.getElementById('bairro');
const cidade = document.getElementById('cidade');
const estado = document.getElementById('estado');

// Função para preencher o endereço via CEP
async function buscarCEP() {
    const cepValor = cep.value.replace(/\D/g, ''); // remove caracteres não numéricos
    if (cepValor.length !== 8) return;

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cepValor}/json/`);
        const data = await response.json();

        if (data.erro) {
            alert('CEP não encontrado!');
            return;
        }

        rua.value = data.logradouro || '';
        bairro.value = data.bairro || '';
        cidade.value = data.localidade || '';
        estado.value = data.uf || '';
    } catch (error) {
        console.error('Erro ao buscar CEP:', error);
    }
}

// Função para salvar dados no Web Storage
function salvarDados() {
    const usuario = {
        nome: nome.value,
        email: email.value,
        cep: cep.value,
        rua: rua.value,
        bairro: bairro.value,
        cidade: cidade.value,
        estado: estado.value
    };
    localStorage.setItem('usuario', JSON.stringify(usuario));
}

// Função para restaurar dados do Web Storage
function restaurarDados() {
    const dados = localStorage.getItem('usuario');
    if (dados) {
        const usuario = JSON.parse(dados);
        nome.value = usuario.nome || '';
        email.value = usuario.email || '';
        cep.value = usuario.cep || '';
        rua.value = usuario.rua || '';
        bairro.value = usuario.bairro || '';
        cidade.value = usuario.cidade || '';
        estado.value = usuario.estado || '';
    }
}

// Eventos
cep.addEventListener('blur', buscarCEP); // ao sair do campo CEP
form.addEventListener('submit', (e) => {
    e.preventDefault();
    salvarDados();
    alert('Dados salvos com sucesso!');
});

// Restaurar dados ao carregar a página
window.addEventListener('load', restaurarDados);
