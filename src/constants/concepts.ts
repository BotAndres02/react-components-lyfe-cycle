import type { DataProps } from "../components/BrotherComponent";

export const data: DataProps[] = [
  {
    id: 1,
    title: "🚀 Mounting",
    text: "Component is created and added to DOM. useEffect with empty dependency array [] runs once.",
    colors: {
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      textColor: "text-green-800",
    },
  },
  {
    id: 2,
    title: "🔄 Updating",
    text: "Props or state change triggers re-render. useEffect runs when dependencies change.",
    colors: {
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      textColor: "text-blue-800",
    },
  },
  {
    id: 3,
    title: "🗑️ Unmounting",
    text: "Component is removed from DOM. Cleanup functions in useEffect return statements run.",
    colors: {
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      textColor: "text-red-800",
    },
  },
];
