"use client";

/**
 * File: ProfileImage.tsx
 * Description: Componente responsável pela exibição e troca dinâmica da imagem de perfil.
 * Gerencia o estado local da foto (preview), permitindo ao usuário efetuar upload via <input type="file" /> oculto.
 */

import React, { useRef, useState, useEffect } from 'react';

interface ProfileImageProps {
  src?: string;
  name: string;
}

const ProfileImage: React.FC<ProfileImageProps> = ({ src, name }) => {
  const [previewSrc, setPreviewSrc] = useState<string | undefined>(src);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Sincroniza caso o pai mude a property inicial
    if (src) {
      setPreviewSrc(src);
    }
  }, [src]);

  const handleContainerClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setPreviewSrc(imageUrl);
    }
  };

  return (
    <>
      <div 
        className="profile-image-container" 
        onClick={handleContainerClick}
        title="Trocar Foto"
        style={{ cursor: 'pointer' }}
      >
        {previewSrc ? (
          <img src={previewSrc} alt={name} className="profile-image" />
        ) : (
          <div className="profile-image-placeholder">
            {name.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="overlay-hint">
          <span>Trocar Foto</span>
        </div>
      </div>

      <input 
        type="file" 
        accept="image/*" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        style={{ display: 'none' }} 
      />
    </>
  );
};

export default ProfileImage;
