//Lista de albuns com nome e imagem local
const albumMusica = [
    { nome: "Man's Best Friend", imagem: "img/SC-2.jpg"},
    { nome: "Short n' Sweet", imagem: "img/SC-1.jpg"},
    { nome: "Emails I Can't Send", imagem: "img/SC-5.jpg"},
    { nome: "Evolution", imagem: "img/SC-6.jpg"},
    { nome: "Guitar Songs", imagem: "img/BL-5.jpg"},
    { nome: "Don't Smile at Me", imagem: "img/BL-1.jpg"},
];

//Começa todos os votos zerados
const votos = new Array(albumMusica.lenght).fill(0);
