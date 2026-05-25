import { useContext, useState } from "react";
import {EstoqueContex } from "../context/EstoqueContex";

export default function FormProduto(){
    const { AdicionarProduto } = useContext(EstoqueContex);

    const [nome, setNome] = useState("");
    const [quantidade, setQuantidade] = useState("");
    const [preco, setPreco] = useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();
        AdicionarProduto({nome, quantidade, preco});
        setNome("");
        setQuantidade("");
        setPreco("");
     
    };

    return(
        <form onSubmit={handleSubmit}>
            <input
            type="text"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            />
            <input
            type="number"
            placeholder="Quantidade"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
            />
            <input
            type="number"
            placeholder="Preço"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            />
            <button type="submit">Cadastrar</button>
        </form>
    )
}