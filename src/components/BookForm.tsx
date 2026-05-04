import React, { useState } from 'react';
import {
  IonItem, IonLabel, IonInput, IonTextarea, IonButton,
  IonIcon, IonImg, IonCard, IonCardContent, IonToast, IonSpinner
} from '@ionic/react';
import { cameraOutline, checkmarkCircleOutline, cloudUploadOutline } from 'ionicons/icons';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

interface BookFormProps {
  onBookAdded: (book: any) => void;
}

const BookForm: React.FC<BookFormProps> = ({ onBookAdded }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [photoInfo, setPhotoInfo] = useState<{ webPath?: string, format?: string, dataUrl?: string } | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const takePicture = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera // Change to CameraSource.Prompt to allow picking from gallery
      });

      setPhotoInfo({
        webPath: image.webPath,
        format: image.format,
      });
    } catch (error) {
      console.error("Camera error:", error);
      setToastMessage("Erreur lors de l'ouverture de la caméra.");
      setShowToast(true);
    }
  };

  const uploadBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author) {
      setToastMessage("Veuillez remplir au moins le titre et l'auteur.");
      setShowToast(true);
      return;
    }

    setIsLoading(true);

    try {
      let uploadedImageUrl = undefined;

      // 1. Upload image if exists
      if (photoInfo && photoInfo.webPath) {
        // Fetch the image from the webPath to get a Blob
        const response = await fetch(photoInfo.webPath);
        const blob = await response.blob();

        // Create FormData to send to our Express backend
        const formData = new FormData();
        formData.append('coverImage', blob, `cover-${Date.now()}.${photoInfo.format || 'jpg'}`);

        // Call the backend API
        const uploadRes = await fetch('http://192.168.1.5:3000/api/upload', {
          method: 'POST',
          body: formData,
        });

        if (uploadRes.ok) {
          const uploadData = await uploadRes.json();
          // We got the path back from the backend
          uploadedImageUrl = 'http://192.168.1.5:3000/' + uploadData.path.replace(/\\/g, '/');
          console.log("Image uploaded to:", uploadedImageUrl);
        } else {
          throw new Error("Failed to upload image");
        }
      }

      // 2. Create the new book object
      const newBook = {
        id: Date.now().toString(),
        title,
        author,
        description,
        coverImage: uploadedImageUrl || (photoInfo?.webPath) // fallback to local webPath for display if upload fails but we still want to show it
      };

      // 3. Notify parent component
      onBookAdded(newBook);

      // 4. Reset form
      setTitle('');
      setAuthor('');
      setDescription('');
      setPhotoInfo(null);

      setToastMessage("Livre ajouté avec succès!");
      setShowToast(true);

    } catch (error) {
      console.error("Upload error:", error);
      setToastMessage("Erreur lors de l'ajout du livre.");
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <IonCard>
      <IonCardContent>
        <form onSubmit={uploadBook}>
          <IonItem>
            <IonLabel position="floating">Titre du livre</IonLabel>
            <IonInput
              placeholder={title}
              onIonChange={e => setTitle(e.detail.value!)}
              required
            />
          </IonItem>

          <IonItem>
            <IonLabel position="floating">Auteur</IonLabel>
            <IonInput
              placeholder={author}
              onIonChange={e => setAuthor(e.detail.value!)}
              required
            />
          </IonItem>

          <IonItem>
            <IonLabel position="floating">Description</IonLabel>
            <IonTextarea
              placeholder={description}
              onIonChange={e => setDescription(e.detail.value!)}
              rows={3}
            />
          </IonItem>

          <div style={{ marginTop: '20px', marginBottom: '20px', textAlign: 'center' }}>
            {photoInfo?.webPath && (
              <div style={{ marginBottom: '15px' }}>
                <IonImg src={photoInfo.webPath} style={{ width: '100%', maxHeight: '250px', objectFit: 'contain' }} />
              </div>
            )}

            <IonButton type="button" fill="outline" onClick={takePicture}>
              <IonIcon slot="start" icon={cameraOutline} />
              Prendre une photo de couverture
            </IonButton>
          </div>

          <IonButton type="submit" expand="block" disabled={isLoading}>
            {isLoading ? <IonSpinner name="crescent" /> : (
              <>
                <IonIcon slot="start" icon={cloudUploadOutline} />
                Ajouter le livre
              </>
            )}
          </IonButton>
        </form>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={3000}
          icon={checkmarkCircleOutline}
        />
      </IonCardContent>
    </IonCard>
  );
};

export default BookForm;
