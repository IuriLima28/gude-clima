const clima = document.getElementById("clima")

async function buscar(){


    // função no seco
    let cidade = document.getElementById("cidade").value 

    const chave = "221de16b07fe654b3047194d63ecb8ac"


    const link = "https://api.openweathermap.org/data/2.5/weather?q="+cidade+"&appid="+chave+"&units=metric&lang=pt_br"

    const resposta = await fetch(link)

    const resultado = await resposta.json()

    if(cidade == ''){
        clima.innerHTML = "<h1>ERRO! Não tenta achar erro, espertalhão!</h1><img src='https://i.pinimg.com/736x/13/4e/84/134e84dd752f3914e3e48c9507186046.jpg'>"

    }
    else if(resultado.cod !== 200){
        clima.innerHTML = "<h1>ERRO! Lugar não encontrado!</h1><img src='https://i.pinimg.com/736x/2a/ab/4f/2aab4fc7cdacd03647d88858d44e21ed.jpg'>"

    }
    const temperatura = resultado.main.temp

    const sensacao = resultado.main.feels_like

    let cidadeCerta = cidade[0].toUpperCase() + cidade.slice(1);




    // deixar arrumadinho :3
    // eu n usei ia só quis usar comentario pq acho bonito msm


    // *perguntar pro teacher pq usa esse [0]
    const descricao = resultado.weather[0].description

    const tipo = resultado.weather[0].main

    const descricaoCerta = descricao[0].toUpperCase() + descricao.slice(1);

    let imagem = ''
    switch (tipo){
        case "Clear":{
            imagem = 'https://i.pinimg.com/736x/df/8a/f5/df8af5f271320f728cb4c645a44a205d.jpg'
            break
        }
        case "Snow":{
            imagem = 'https://i.pinimg.com/736x/26/f3/1d/26f31df52ab1c4f8bb4a9e50130f6358.jpg'
            break
        }
        case "Clouds":{
            imagem = 'https://i.pinimg.com/736x/1d/7e/8a/1d7e8ab9e98dfc45e454073f83db13f1.jpg'
            break
        }
        case 'Drizzle':
        case "Rain":{
            imagem = 'https://i.pinimg.com/736x/29/23/e1/2923e14bd341bada8e47f010c017f7f2.jpg'
            break
        }
        case "Thunderstorm":{
            imagem = 'https://i.pinimg.com/736x/8d/3d/03/8d3d031883fdf10c68bbefdfc6c1fc97.jpg'
            break
        }
        default:
            imagem = 'https://i.pinimg.com/736x/20/5c/d6/205cd63a1bcd2789d92690d6cc5b629c.jpg'
        
    }

    





    clima.innerHTML = "<h1>Está fazendo "+temperatura+" graus em "+cidadeCerta+"!</h1> <br> <p>Sensação termica de "+sensacao+"</p><br><p>"+descricaoCerta+"</p><img src='"+imagem+"'>"



    console.log(resultado)
}