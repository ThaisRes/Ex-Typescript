export enum Status {
    Pendente = "Pendente", 
    Enviado = "Enviado", 
    Entregue = "Entregue"
}


export const mensagemPedido = (status:Status): string => {
    switch (status) {
        case Status.Pendente:
          return "Seu pedido está pendente."
    
        case Status.Enviado:
          return "Seu pedido já saiu para entrega!"
    
        case Status.Entregue:
          return "Seu pedido foi entregue com sucesso!"
    
        default:
          return "Status desconhecido."
   }
};
