import React from 'react';
import { IonGrid, IonRow, IonCol } from '@ionic/react';
import BookItem from './BookItem';

interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  coverImage?: string;
}

interface BookListProps {
  books: Book[];
}

const BookList: React.FC<BookListProps> = ({ books }) => {
  return (
    <IonGrid>
      <IonRow>
        {books.map((book) => (
          <IonCol size="12" sizeMd="6" sizeLg="4" key={book.id}>
            <BookItem 
              title={book.title} 
              author={book.author} 
              description={book.description}
              coverImage={book.coverImage} 
            />
          </IonCol>
        ))}
      </IonRow>
    </IonGrid>
  );
};

export default BookList;
