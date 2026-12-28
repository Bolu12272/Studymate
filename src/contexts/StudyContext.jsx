import { createContext, useContext, useState, useEffect } from 'react';

const StudyContext = createContext();

export function StudyProvider({ children }) {
  const [favourites, setFavourites] = useState(() => {
    const savedFavourites = localStorage.getItem('studymate-favourites');
    return savedFavourites ? JSON.parse(savedFavourites) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      'studymate-favourites',
      JSON.stringify(favourites)
    );
  }, [favourites]);

  const addFavourite = (book) => {
    setFavourites((previousFavourites) => {
      const alreadySaved = previousFavourites.some(
        (item) => item.key === book.key
      );

      if (alreadySaved) return previousFavourites;

      return [...previousFavourites, book];
    });
  };

  const removeFavourite = (bookKey) => {
    setFavourites((previousFavourites) =>
      previousFavourites.filter((book) => book.key !== bookKey)
    );
  };

  return (
    <StudyContext.Provider
      value={{ favourites, addFavourite, removeFavourite }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  return useContext(StudyContext);
}
