// Imports
import { useEffect, useState } from "react"

function App() {

//Estados
//Url da imagem; id da imagem; carregamento; error
    const [imagemGato, setImagemGato ] = useState<string | null>(null);
    const [idGato, setIdGato] = useState<string | null>(null);
    const [carregando, setCarregando] = useState<boolean>(false);
    const [erro, setErro] = useState<string | null>(null);


// requisições de carregar imagem; curtir, descurtir
async function carregandoImagem() {
  try{
      setCarregando(true);
      setErro(null)
      const resposta = await fetch( 'https://api.thecatapi.com/v1/images/search')
      if (!resposta.ok) {
        throw new Error('Erro ao carregar imagem');
      }

      // converter dados da api
      const dados = await resposta.json();  

      //2° verificação se o objeto está vazio
      if (!dados || dados.lenght == 0 ) {
        throw new Error('Nenhuma imagem encontrada!');
      }

      //extrair url e id da imagem
      setImagemGato(dados[0].url);
      setIdGato(dados[0].id);

  } catch{
      setErro('Erro ao carregar imagem');

  } finally {
    setCarregando(false)
  }
}

async function votarGato(value: number) {
  if (!idGato) {
    alert('Nenhum gato carregado');
    return;
  }

  try {
    const response = await fetch(
      'https://api.thecatapi.com/v1/votes',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'SUA_API_KEY'
        },
        body: JSON.stringify({
          image_id: idGato,
          value: value
        })
      }
    );

    console.log(response.status)
    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      throw new Error('Erro ao votar');
    }

    alert('Voto enviado com sucesso!');
  } catch (error) {
    console.error(error);
    alert('Erro ao enviar voto');
  } finally {
    console.log('Requisição finalizada');
  }
}

// exibição desses informações dos botões

  return (
    <div>
      <h1>🐱Gerador de Gatinho 😸</h1>

      {
        carregando ? (
        <p> Carregando imagem... </p>
          ) : imagemGato ? (
            <img 
              src={imagemGato}
              alt="imagem de gato"
              />
            ) : (
              <p> Nenhuma imagem carregada </p>
            )
          }

        {
          erro && (
            <p> {erro} </p>
          )
        }

      <div>

        <button onClick={() => votarGato(1)}>
          👍Like
        </button>

        <button onClick={() => votarGato(0)}>
          👎 Deslike
        </button>

      </div>

        <button onClick={carregandoImagem}> 
          Gerar Novo Gatinho
        </button>
      
    </div>
  )

}

export default App