interface IProduto {
    nome: string,
    categoria: string,
    quantidade: number
};

export const produtos: IProduto[] = [
    { nome: "Notebook", categoria: "Computadores", quantidade: 35 },
    { nome: "Desktop", categoria: "Computadores", quantidade: 10 },
    { nome: "Smartphone", categoria: "Celulares", quantidade: 83 },
    { nome: "Tablet", categoria: "Celulares", quantidade: 28 },
    { nome: "Fone de ouvido", categoria: "Acessorios", quantidade: 60 },
    { nome: "Carregador", categoria: "Acessorios", quantidade: 16 }
];

export const agruparCategorias = (pr: IProduto[]): Record<string, number> => {
    return pr.reduce((acc, pr)=>{
        acc[pr.categoria] = (acc[pr.categoria] ?? 0) + pr.quantidade
        return acc;
    },{} as Record<string, number>)
}

/*
Estrutura do reduce:
array.reduce((acumulador, item) => {
  // lógica
  return acumulador
}, valorInicial)

EXEMPLO:
const numeros = [1, 2, 3]
const soma = numeros.reduce((acc, num) => {
  return acc + num
}, 0)

Record é um tipo utilitário do TypeScript que cria um objeto com chaves e valores tipados.
Record<Chaves, TipoDosValores>
*/