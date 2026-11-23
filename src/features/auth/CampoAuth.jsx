import { campoAuth, labelAuth } from '../../ui/classes';

// Rótulo + campo no estilo do login e do cadastro. Aceita qualquer prop de <input>.
// Vem como obrigatório por padrão (dá pra sobrescrever com required={false}).
export default function CampoAuth({ id, rotulo, ...props }) {
  return (
    <div>
      <label className={labelAuth} htmlFor={id}>
        {rotulo}
      </label>
      <input className={campoAuth} id={id} required {...props} />
    </div>
  );
}
