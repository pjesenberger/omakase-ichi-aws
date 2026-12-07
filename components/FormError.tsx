// Red message shown above a form when the server refuses it

export default function FormError({ message }: { message?: string }) {
  if (!message) return null;

  return <p className="mb-3.5 bg-[#f5e1e1] px-4 py-3 text-sm font-medium text-red">{message}</p>;
}
