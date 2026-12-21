"use client";

export default function DeleteButton() {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!confirm("¿Eliminar este producto? No se puede deshacer.")) {
          e.preventDefault();
        }
      }}
      className="text-sm text-brand/50 hover:text-red-600"
    >
      Eliminar
    </button>
  );
}