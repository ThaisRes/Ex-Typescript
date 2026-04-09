export const buscarPorId = <T extends {id: number}>(itens : T[], id:number): T | undefined => {
    return itens.find((item)=> item.id = id)
};

/*
function identidade<T>(valor: T): T {
  return valor
}
//funciona com qualquer tipo:
identidade<string>("oi")
identidade<number>(123)
identidade<boolean>(true)
*/