-- Dicotomías · executar UNHA SOA VEZ, antes do 1 de novembro,
-- só se xa executaras antes dil-supabase.sql.
-- Borra os votos de proba e move o calendario para que empece o 1 de novembro de 2026.

delete from dil_votos;
delete from dil_dias;

-- todo o que necesita a web ao abrir: data de hoxe, días xa publicados e resultados dos pechados
create or replace function dil_cargar() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'hoxe',   dil_hoxe(),
    'estrea', (select min(dia) from dil_dias),
    'total',  dil_total(),
    'dias',  coalesce((
      select json_agg(json_build_object(
               'dilema', d.dilema,
               'dia',    d.dia,
               'a', case when d.dia < dil_hoxe() then dil_tramos(d.dilema, 'a') end,
               'b', case when d.dia < dil_hoxe() then dil_tramos(d.dilema, 'b') end)
             order by d.dia)
      from dil_dias d
      where d.dia <= dil_hoxe()), '[]'::json)
  )
$$;

grant execute on function dil_cargar() to anon, authenticated;

-- 4) Calendario: un dilema ao día desde a estrea, o 1 de novembro de 2026
insert into dil_dias (dia, dilema)
select date '2026-11-01' + (n - 1)::int, d
from unnest(array[
  'tortilla','mascota','bichos','cafe','vacacions','madrugar','dor',
  'xeado','cama','chocolate','temperatura','aviao','pan','vater',
  'ensalada','ovo','puntual','oido','auga','almorzo','froita',
  'ducha','palomitas','cereais','zume','papel','persiana','calcetins'
]) with ordinality as t(d, n)
on conflict do nothing;
