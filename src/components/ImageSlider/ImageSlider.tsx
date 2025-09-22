import { useState } from "react";
import "./stylesImageSlider.css"


const ImageSlider = ({ media }: { media: string[] }) => {

    const [currentIndex, setCurrentIndex] = useState(0)
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const nextImage = () => {
        if (currentIndex < media.length - 1) {
            setCurrentIndex(currentIndex + 1)
        }
    }

    const prevImage = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1)
        }
    }


    const openModal = (imageUrl: string) => {
        setSelectedImage(imageUrl)
        setModalOpen(true)
    };


    const closeModal = () => {
        setModalOpen(false)
        setSelectedImage(null)
    }


    return (
        <div className="ctn-slider">
            <div className="slider-container">
                {media.map((item, index) => (
                    <div
                        key={index}
                        className={`slide ${index === currentIndex ? "active" : ""}`}
                        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                        <img src={item} alt={`media-${index}`} onClick={() => openModal(item)} />
                    </div>
                ))}
            </div>

            {/* Botão para voltar */}
            {currentIndex > 0 && (
                <button className="slider-btn left" onClick={prevImage}>&lt;</button>
            )}

            {/* Botão para avançar */}
            {currentIndex < media.length - 1 && (
                <button className="slider-btn right" onClick={nextImage}>&gt;</button>
            )}

            {/* Indicador de posição */}
            <div className="slider-indicators">
                {media.map((_, index) => (
                    <span key={index} className={index === currentIndex ? "active" : ""}></span>
                ))}
            </div>

            {/* Modal */}
            {modalOpen && selectedImage && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <i className='bx bx-x' id="close-btn-modal" onClick={closeModal}></i>
                        <img src={selectedImage} alt="Imagem ampliada" />
                    </div>
                </div>
            )}
        </div>
    )
}

export default ImageSlider

