import React, { useState, useRef } from 'react';
import "./stylesImageInput.css"

interface ImageInputProps {
    onImageSelected: (image: string | null) => void;
    fileMetaData: (file: File | null) => void;
}


const ImageInput : React.FC<ImageInputProps> = ({ onImageSelected, fileMetaData }) => {
    const [image, setImage] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
    
        if (!file) {
          onImageSelected(null);
          return;
        }
    
        fileMetaData(file); // Passa os metadados para o componente pai
    
        const reader = new FileReader();
        reader.onload = (e) => {
          const dataURL = e.target?.result as string | null;
          setImage(dataURL);
          onImageSelected(dataURL);
        };
    
        reader.readAsDataURL(file);
    };
    
      const handleClick = () => {
        inputRef.current?.click();
    }

    return (
        <div className="image-input-container">
            <div className="image-input" onClick={handleClick}>
                <div className="icon-container">
                    <i className="fas fa-camera"></i>
                </div>
                <p className="image-input-text">
                    {image ? 'Imagem Selecionada' : 'Selecionar Imagem'}
                </p>
            </div>
            <input
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                ref={inputRef}
                onChange={handleImageChange}
            />
        </div>
    );
};

export default ImageInput;