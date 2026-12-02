const produtos = [
    {
        secao: 'secao-acidos',
        imagem: '../assets/sanlimp_1l.png',
        alt: 'Frasco de 1 litro do Sanlimp',
        categoria: 'Ácidos para limpeza',
        nome: 'Sanlimp 1 L',
        descricao: 'Ácido para limpeza pesada. Remove encardidos e sujeira difícil de pisos e azulejos.',
        preco: 'R$ 11,82'
    },
    {
        secao: 'secao-acidos',
        imagem: '../assets/sanlimp_5l.png',
        alt: 'Galão de 5 litros do Sanlimp',
        categoria: 'Ácidos para limpeza',
        nome: 'Sanlimp 5 L',
        descricao: 'O mesmo Sanlimp em galão de 5 litros. Mais econômico para quem limpa grandes áreas.',
        preco: 'R$ 57,40'
    },
    {
        secao: 'secao-limpa-pedras',
        imagem: '../assets/limpa_pedras.png',
        alt: 'Frasco do Limpa Pedras Super Storm 1 litro',
        categoria: 'Limpa pedras',
        nome: 'Limpa Pedras 1 L',
        descricao: 'Concentrado, livre de ácidos e biodegradável. Rende até 10 litros. Fragrância Bamboo.',
        preco: 'R$ 24,90'
    }
];

produtos.forEach((item) => {
    const containerPai = document.getElementById(item.secao);

    containerPai.insertAdjacentHTML('beforeend', `
        <article class="produto">
            <img src="${item.imagem}" alt="${item.alt}">
            <p class="categoria">${item.categoria}</p>
            <h3>${item.nome}</h3>
            <p class="descricao">${item.descricao}</p>
            <p class="preco"><strong>${item.preco}</strong></p>
            <a href="../login/login.html" class="botao">Comprar</a>
        </article>`);
});
