import { createContext } from "react";

// Список користувачів (дані за замовчуванням)
const defaultUsers = [
  { name: "Олена", email: "olena@example.com" },
  { name: "Софія", email: "sofia@example.com" },
  { name: "Катерина", email: "katya@example.com" },
  { name: "Марія", email: "maria@example.com" },
  { name: "Валентина", email: "valentina@example.com" }
];

// Створюємо контекст
export const AppContext = createContext({
  users: defaultUsers
});

// Провайдер
export const AppProvider = ({ children }) => {
  return (
    <AppContext.Provider value={{ users: defaultUsers }}>
      {children}
    </AppContext.Provider>
  );
};
