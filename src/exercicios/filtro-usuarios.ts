export interface IUser {
    id: number,
    nome: string,
    email: string
};

export const usuarios:IUser[] =[
    { id: 1, nome: "Maria", email: "maria@email.com" },
    { id: 2, nome: "Mariana", email: "mariana@email.com" },
    { id: 3, nome: "Ana", email: "ana@email.com" }
];

export const filtroUsuarios = (user:IUser[]): string[] => {
    return user.map(user => user.nome)
};



