export default function Loja() {
  const produtos = [
    { id: 1, nome: "Body Infantil Lilás", preco: "R$ 59,90", imagem: "/images/produto1.jpg" },
    { id: 2, nome: "Macacão Roxo Claro", preco: "R$ 89,90", imagem: "/images/produto2.jpg" },
    { id: 3, nome: "Kit Babadores", preco: "R$ 39,90", imagem: "/images/produto3.jpg" },
    { id: 4, nome: "Manta Lilás", preco: "R$ 79,90", imagem: "/images/produto4.jpg" },
    { id: 5, nome: "Touca de Algodão", preco: "R$ 29,90", imagem: "/images/produto5.jpg" },
    { id: 6, nome: "Chupeta Roxa", preco: "R$ 19,90", imagem: "/images/produto6.jpg" },
    { id: 7, nome: "Meias Fofinhas", preco: "R$ 25,90", imagem: "/images/produto7.jpg" }
  ]
  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      {produtos.map((p) => (
        <div key={p.id} className="bg-white rounded-2xl shadow p-4 text-center">
          <img src={p.imagem} alt={p.nome} className="mx-auto mb-4 rounded-xl h-40 object-cover"/>
          <h2 className="text-xl font-semibold text-lilas">{p.nome}</h2>
          <p className="text-gray-600">{p.preco}</p>
          <button className="mt-2 px-4 py-2 bg-lilas text-white rounded-xl hover:bg-purple-600">Comprar</button>
        </div>
      ))}
    </div>
  )
}