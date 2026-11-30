# Diário Terapêutico Digital · Instituto Volare

Protótipo visual do acompanhamento fisioterapêutico infantil. Os formulários, registros e interações do catálogo usam dados de demonstração.

## Desenvolvimento

```bash
npm install
npm run dev
```

- `/` redireciona para `/login`, onde é possível explorar os três perfis da demonstração.
- `/admin`, `/profissional` e `/responsavel` apresentam os perfis demonstrativos.
- `/design-system` reúne a identidade e os componentes interativos.

Os padrões para as próximas etapas estão no [guia do Design System](docs/design-system.md).

## Área dos responsáveis

No login, abra **Explorar demonstração** e selecione **Pais e responsáveis**. A conta de Juliana Almeida acompanha Helena Almeida (VOL-0001) e Laura Martins (VOL-0003), usando os mesmos cadastros da administração. O paciente selecionado é lembrado na aba do navegador.

`/responsavel` reúne o resumo do acompanhamento, o último atendimento e as atualizações. `/responsavel/sessoes` apresenta o histórico cronológico por mês. Cada detalhe de sessão mostra até três miniaturas e abre a coleção completa em `/responsavel/galeria?sessionId=<id>`. Na Galeria, o conteúdo pode ser consultado em feed, mosaico ou álbuns. As três páginas usam os mesmos registros publicados do paciente selecionado.

Juliana pode consultar 14 sessões, cinco relatórios e 285 registros de mídia (248 fotografias e 37 vídeos, incluindo dois sem arquivo). A sessão de 5 de novembro da Laura reúne 100 mídias. Os registros reutilizam 13 imagens geradas artificialmente e um enquadramento vertical derivado delas, em `public/images/therapy/`.

Os três clipes locais em `public/videos/therapy/` foram animados a partir das imagens fictícias e são silenciosos. O player usa controles nativos de vídeo e informa quando o arquivo demonstrativo está indisponível. Os relatórios apresentam observações profissionais fictícias.

Os seletores em `src/features/guardians/lib/guardian-content.ts` consultam o vínculo do responsável e filtram os registros pelo paciente ativo, status de publicação e liberação. Também verificam o vínculo entre a mídia e a sessão publicada. Essas verificações simulam o fluxo da interface e não constituem segurança ou autorização real. Os dados são fictícios e disponíveis no código do protótipo.

## Validação

```bash
npm run format
npm run lint
npm run typecheck
npm run build
```
