import React from 'react';
import { IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonImg, IonButton, IonIcon } from '@ionic/react';
import { bookOutline } from 'ionicons/icons';

interface BookProps {
  title: string;
  author: string;
  description: string;
  coverImage?: string;
}

const BookItem: React.FC<BookProps> = ({ title, author, description, coverImage }) => {
  return (
    <IonCard>
      {coverImage ? (
        <IonImg src={coverImage} alt={`Cover for ${title}`} style={{ height: '200px', objectFit: 'cover' }} />
      ) : (
        <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f4f5f8' }}>
          <IonIcon icon={bookOutline} style={{ fontSize: '64px', color: '#92949c' }} />
        </div>
      )}
      <IonCardHeader>
        <IonCardSubtitle>{author}</IonCardSubtitle>
        <IonCardTitle>{title}</IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        {description}
        <div style={{ marginTop: '10px' }}>
          <IonButton fill="clear" color="primary">Lire plus</IonButton>
        </div>
      </IonCardContent>
    </IonCard>
  );
};

export default BookItem;
