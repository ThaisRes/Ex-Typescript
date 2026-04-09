import { agruparCategorias, produtos } from "./exercicios/agrupador-estoque.ts";
import { buscarPorId } from "./exercicios/buscaID-Generics.ts";
import { calculoDesconto } from "./exercicios/calculo-desconto.ts"
import { filtroUsuarios, IUser, usuarios } from "./exercicios/filtro-usuarios.ts";
import { mensagemPedido, Status } from "./exercicios/pedidos-enum.ts"

console.clear();

console.log("Executando exercicios: \n");

console.log("Exercício 1) Calcular descontos: ");
console.log(calculoDesconto(3000, "ELETRONICOS"));

console.log("Exercício 2) Filtro de Usuários: ");
console.log(filtroUsuarios(usuarios));

console.log("Exercício 3)  Agrupador de Estoque: ");
console.log(agruparCategorias(produtos));

console.log("Exercício 4)  Buca por ID com Generics: ");
console.log(buscarPorId<IUser>(usuarios, 3));

console.log("Exercício 5)  Sistema de Pedidos com Enum: ");
console.log(mensagemPedido(Status.Pendente));