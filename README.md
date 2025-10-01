# TanStack Query Learning Project (React + Vite)

> This project is a hands-on playground  for learning and experimenting with [TanStack Query](https://tanstack.com/query/latest) (formerly React Query) in a React app bootstrapped with Vite.

## 🚀 Introduction

TanStack Query is a powerful data-fetching and state management library for React. This project demonstrates how to integrate and use TanStack Query for fetching, caching, and updating server data in a modern React application.

## 🛠️ Setup & Installation

1. **Clone the repository:**
   ```sh
   git clone <your-repo-url>
   cd tanstack-query-with-react.js
   ```
2. **Install dependencies:**
   ```sh
   npm install
   ```
3. **Start the development server:**
   ```sh
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Main Dependencies

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [@tanstack/react-query](https://tanstack.com/query/latest)

## 💡 Key TanStack Query Concepts Used

- `useQuery` for fetching and caching data
- `useMutation` for creating/updating/deleting data
- Query invalidation and refetching
- Query Devtools for debugging

## 📝 Example Usage

### Fetching Data with `useQuery`

```jsx
import { useQuery } from "@tanstack/react-query";

function Todos() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["todos"],
    queryFn: () => fetch("/api/todos").then((res) => res.json()),
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return (
    <ul>
      {data.map((todo) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  );
}
```

### Mutating Data with `useMutation`

```jsx
import { useMutation, useQueryClient } from "@tanstack/react-query";

function AddTodo() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (newTodo) =>
      fetch("/api/todos", {
        method: "POST",
        body: JSON.stringify(newTodo),
        headers: { "Content-Type": "application/json" },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries(["todos"]);
    },
  });

  // ...form logic here
}
```

## 🧑‍💻 How to Use This Project

1. Explore the code in the `src/` directory, especially `App.jsx`.
2. Try adding your own queries and mutations.
3. Use [TanStack Query Devtools](https://tanstack.com/query/latest/docs/devtools) for debugging (install if not present).

## 📚 Resources

- [TanStack Query Docs](https://tanstack.com/query/latest/docs/react/overview)
- [React Query GitHub](https://github.com/TanStack/query)

---

Feel free to fork, experiment, and learn!
