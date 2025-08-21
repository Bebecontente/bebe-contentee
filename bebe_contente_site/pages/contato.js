export default function Contato() {
  return (
    <div className="max-w-2xl mx-auto p-10 text-center">
      <h1 className="text-3xl font-bold text-lilas mb-4">Fale Conosco</h1>
      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Seu nome" className="p-2 border rounded-lg"/>
        <input type="email" placeholder="Seu e-mail" className="p-2 border rounded-lg"/>
        <textarea placeholder="Sua mensagem" className="p-2 border rounded-lg"/>
        <button type="submit" className="bg-lilas text-white py-2 rounded-lg hover:bg-purple-600">
          Enviar
        </button>
      </form>
    </div>
  )
}