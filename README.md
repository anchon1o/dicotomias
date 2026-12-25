# Dicotomías

Un dilema ao día. Vota o teu bando, aposta quen gañará e á medianoite os dous loitan segundo como foron chegando os votos.

## Estrutura

- `index.html`: a páxina.
- `css/estilos.css`: estilos.
- `js/config.js`: conexión con Supabase (proxecto `xogos`, táboas con prefixo `dil_`).
- `js/textos.js`: textos en galego, castelán, catalán, éuscaro e inglés.
- `js/dilemas.js`: os dilemas (un só reconto por dilema, sexa cal sexa a lingua).
- `js/calendario.js`: seccións da semana, formatos, nomes dos personaxes e o trono.
- `js/estado.js`: votos e apostas do xogador.
- `js/personaxes.js`: debuxo vectorial dos personaxes.
- `js/loita.js`: motor da loita e escena.
- `js/app.js`: interface, calendario, galería e arranque.
- `sql/dil-supabase.sql`: táboas e funcións para Supabase.
- `sql/dil-estrea.sql`: só para quen xa executara a versión anterior; borra os votos de proba e move o calendario ao 1 de novembro.

## Instalación

1. Supabase: no proxecto `xogos`, abre **SQL Editor → New query**, pega `sql/dil-supabase.sql` e preme **Run**. O calendario empeza o 1 de novembro de 2026. Ata entón a web amosa unha conta atrás.
2. GitHub: sube todos estes arquivos ao repositorio, mantendo os cartafoles `css`, `js` e `sql`.
3. Vercel: **Add New → Project**, importa o repositorio, deixa **Framework Preset: Other** e preme **Deploy**.

Se a páxina non consegue conectar con Supabase, funciona en modo demo cos votos simulados.

## Calendario

Está na táboa `dil_dias` de Supabase: unha fila por día. Cada día da semana ten a súa sección (`js/calendario.js`):

- **Luns, para sempre** · **martes, clásico** · **mércores, que é peor?** · **xoves, decisión vital** · **venres, noite de loita** · **sábado absurdo** · **domingo, o trono**.

O `dilema` pode ser un clásico de `dilemas.js` (`pizza`), un formato con dous personaxes (`piso.duck.cactus`) ou `trono.AAAA-MM-DD`: a app calcula soa quen ten o trono e quen o reta (quen gañou a loita do venres). Con `~2` ao final repítese un dilema con votos novos.

Cando debuxes unha parella nova, engádea a `dilemas.js` e cambia o `dilema` dun martes futuro. Cun personaxe novo, engade tamén o seu nome en `NOMES`.

Os días atrasados pódense votar (non dan puntos), agás o venres e o domingo.

## Propostas da xente

O botón «+» abre un formulario para propoñer dicotomías. Gárdanse en Supabase, na táboa `dil_propostas` (non son públicas). Para velas: Supabase → Table Editor → `dil_propostas`. A columna `estado` serve para marcalas: `pendente`, `aceptada`, `feita` ou `descartada`. Máximo 10 por dispositivo e día.

## Versión

A versión actual vese ao final do calendario (p. ex. «Dicotomías v1.4 · 2026-12-20 · en liña»). Se en Vercel ves un número anterior, aínda non se publicou a última.

Cada vez que cambies algo, sube o número en dous sitios:
1. `js/config.js`: `VERSION` e `VERSION_DATE`.
2. `index.html`: o `?v=` dos arquivos css e js (obriga aos navegadores a descargar a versión nova).

Feito by ancho.
