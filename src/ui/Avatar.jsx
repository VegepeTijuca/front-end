import { nomeDe } from '../utils/usuario';

// Foto do usuário ou, sem foto, um círculo laranja com a inicial. "tamanho" são classes do Tailwind.
export default function Avatar({ user, tamanho = 'h-8 w-8 text-xs' }) {
  if (user?.avatar) {
    return <img src={user.avatar} alt="" className={`${tamanho} shrink-0 rounded-full object-cover`} />;
  }
  return (
    <div className={`${tamanho} grid shrink-0 place-items-center rounded-full bg-tj-orange font-semibold text-white`}>
      {nomeDe(user).charAt(0).toUpperCase()}
    </div>
  );
}
