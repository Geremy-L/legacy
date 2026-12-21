import { login } from "../actions";

type Props = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: Props) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <h1 className="text-2xl font-bold">Acceso al panel</h1>
      <p className="mt-1 text-sm text-brand/60">Solo para el administrador.</p>

      <form action={login} className="mt-8 space-y-4">
        <label className="block text-sm font-medium">
          Correo
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1 w-full rounded-md border border-brand/20 bg-white px-3 py-2 outline-none focus:border-accent"
          />
        </label>

        <label className="block text-sm font-medium">
          Contraseña
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="mt-1 w-full rounded-md border border-brand/20 bg-white px-3 py-2 outline-none focus:border-accent"
          />
        </label>

        {error && (
          <p className="text-sm text-red-600">Correo o contraseña incorrectos.</p>
        )}

        <button
          type="submit"
          className="w-full rounded-full bg-brand px-8 py-3 font-semibold text-sand transition hover:bg-brand/85"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}