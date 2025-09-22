import './stylesItemPost.css'
import Perfil from "../../assets/Ge7hHtEXsAAJAAX.jpg"
import ImageSlider from '../ImageSlider/ImageSlider'
import { useState } from 'react'


const ItemPost = () => {
    const text = "Vaquinha para quitação da Neo Química Arena chega a R$ 5 milhões em doações em 16 horas de campanha.\n\nA meta da torcida do Corinthians é arrecadar R$ 700 milhões em 6 meses para encerrar a dívida do estádio.\n\n📸 Alexandre Kocinas/Corinthians."
    const likes = 100000
    const comentarios = 20
    const shares = 100

    const [liked, setLiked] = useState(false)
    const [saved, setSaved] = useState(false)


    const formatTextWithBreaks = (text: string) => (
        <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{text}</pre>
    )

    const media = [
        "https://pbs.twimg.com/media/GlhiPq6W0AAVbs5?format=jpg&name=large",
        "https://pbs.twimg.com/media/GkU04QXWgAALW0O?format=jpg&name=large",
        "https://pbs.twimg.com/media/GkjGqMhbQAAvTFD?format=jpg&name=4096x4096",
        "https://pbs.twimg.com/media/Gh5hTjybMAAzcMt?format=jpg&name=4096x4096",
        "https://pbs.twimg.com/media/GkjqUT4W8AAKjlE?format=jpg&name=4096x4096",
        "https://pbs.twimg.com/media/GZFhwyiXAAAna5q?format=jpg&name=large"
    ]

    function formatarNumero(numero : number) {
        if (numero >= 100000) {
            return Math.floor(numero / 1000) + "mil";
        } else if (numero >= 1000) {
            return "1mil";
        } else {
            return numero.toString();
        }
    }


    return(
        <div className='container-item-post-card'>
            <div className='ctn-header-card'>
                <div className='ctn-perfil-username'>
                    <img
                        className='img-perfil-post'
                        src={Perfil}
                        alt='Perfil'
                    />
                    <p>
                        Craftapple
                    </p>
                </div>

                <div className='ctn-options-post'>
                    <i className='bx bx-dots-horizontal' id='dots-horizontal'></i>
                </div>
            </div>

            <div className='ctn-main-content-post-text'>
                {formatTextWithBreaks(text)}
            </div>

            {media[0].length > 0 && (
                <div className='ctn-display-media-post'>
                    <ImageSlider media={media} />
                </div>
            )}
            
            <div className='ctn-user-interacoes-options'>
                <div className='ctn-icons-interacao'>
                    <i className='bx bxs-heart' id={liked ? 'user-interacoes-options-icons-liked' : 'user-interacoes-options-icons'} onClick={() => setLiked(!liked)}></i>
                    <span>
                        {formatarNumero(likes)}
                    </span>
                </div>

                <div className='ctn-icons-interacao'>
                    <i className='bx bxs-comment' id='user-interacoes-options-icons'></i>
                    <span>
                        {formatarNumero(comentarios)}
                    </span>
                </div>

                <div className='ctn-icons-interacao'>
                    <i className='bx bxs-paper-plane' id='user-interacoes-options-icons'></i>
                    <span>
                        {formatarNumero(shares)}
                    </span>
                </div>

                <div className='ctn-icons-interacao'>
                    <i className='bx bxs-bookmark' id={saved ? 'user-interacoes-options-icons-saved' : 'user-interacoes-options-icons'} onClick={() => setSaved(!saved)}></i>
                </div>
            </div>
        </div>
    )
}

export default ItemPost
