import React, { useState } from 'react';
import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { useParams } from 'react-router';
import './Page.css';
import BookForm from '../components/BookForm';
import BookList from '../components/BookList';

interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  coverImage?: string;
}

const Page: React.FC = () => {
  const { name } = useParams<{ name: string; }>();
  
  // State to hold the list of books
  const [books, setBooks] = useState<Book[]>([
    {
      id: '1',
      title: 'Le Petit Prince',
      author: 'Antoine de Saint-Exupéry',
      description: 'Un pilote d\'avion s\'échoue dans le désert du Sahara et rencontre un jeune garçon venu d\'une autre planète...',
    }
  ]);

  const handleAddBook = (newBook: Book) => {
    setBooks(prevBooks => [newBook, ...prevBooks]);
  };

  // We only show the library features if the path is Library or Inbox, just for demo
  const isLibraryView = name === 'Library' || name === 'Inbox';

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>{name === 'Inbox' ? 'Ma Bibliothèque' : name}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">{name === 'Inbox' ? 'Ma Bibliothèque' : name}</IonTitle>
          </IonToolbar>
        </IonHeader>

        {isLibraryView ? (
          <>
            <div style={{ marginBottom: '30px' }}>
              <h2 style={{ paddingLeft: '10px' }}>Ajouter un nouveau livre</h2>
              <BookForm onBookAdded={handleAddBook} />
            </div>
            
            <div>
              <h2 style={{ paddingLeft: '10px' }}>Liste des livres</h2>
              <BookList books={books} />
            </div>
          </>
        ) : (
          <div className="container">
            <strong>{name}</strong>
            <p>Explore <a target="_blank" rel="noopener noreferrer" href="https://ionicframework.com/docs/components">UI Components</a></p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Page;
