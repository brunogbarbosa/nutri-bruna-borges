# Bruna Borges | Nutricionista em Goiânia, Canedo e on-line

Site editorial de Bruna Borges (@brunaborges.nutri, CRN1 22091), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta a nutrição clínica e esportiva — emagrecimento, hipertrofia, performance e longevidade —, o processo de agendamento, respostas a dúvidas e o contato pelo WhatsApp. Atendimento em Goiânia, Canedo e on-line, conforme o perfil público dela.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Build e verificação

```bash
npm run build
npm run typecheck
```

O workflow `.github/workflows/verify.yml` roda build, typecheck e validação de interface (Chromium + axe) no GitHub Actions a cada push.

## Deploy na Vercel

1. Importe este repositório na Vercel (framework detectado: Next.js, ver `vercel.json`).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com a URL pública final (usada em metadados/Open Graph).
3. Deploy automático a cada push na branch principal.

## Dados e pendências

- WhatsApp (62) 98342-7363 confirmado no link público da bio do Instagram (msha.ke/nutribrunaborges, botão de agendamento on-line/presencial) e em legenda pública do perfil; os CTAs apontam para wa.me/5562983427363.
- CRN1 22091, Goiânia/Canedo e on-line, emagrecimento e esporte, nutrição simples e eficaz conforme bio e nome do perfil; clínica e esportiva, hipertrofia, performance e longevidade conforme artes públicas do feed.
- Endereço do consultório e valores não confirmados — não afirmados no site.
- Paleta extraída da identidade e das fotos públicas dela (verde profundo #334b3d, dourado e creme) — interpretação visual.
- Monograma "BB" vetorial criado para este site, inspirado no BB dourado que ela já usa; substituir pelo arquivo oficial do logo se ela fornecer.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: endereço, valores e textos antes da divulgação oficial.
