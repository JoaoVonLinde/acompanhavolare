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

`/responsavel` é a página inicial. As rotas de sessões, relatórios, galeria, perfil e paciente oferecem listagens e detalhes demonstrativos para navegação.

O módulo contém oito sessões, seis relatórios, doze registros de fotografia e quatro registros de vídeo. As fotos e a imagem de abertura foram geradas com a ferramenta integrada de geração de imagens e estão em `public/images/therapy/`. Os prompts pediram uma clínica fictícia, luz natural, materiais de fisioterapia infantil e enquadramentos sem rostos. O painel de doze fotos cobre equilíbrio, coordenação, mobilidade e materiais da clínica. A imagem de abertura mostra uma criança em uma base de equilíbrio, com apoio da profissional.

Os vídeos usam miniaturas locais e apresentam o estado de arquivo indisponível. O player com controles nativos pode reproduzir um arquivo demonstrativo local quando seu caminho é informado no mock. Os relatórios apresentam observações profissionais fictícias e são identificados como material de demonstração.

Os seletores em `src/features/guardians/lib/guardian-content.ts` consultam o vínculo do responsável e filtram os registros pelo paciente ativo, status de publicação e liberação. Também verificam o vínculo entre a mídia e a sessão publicada. Essas verificações simulam o fluxo da interface e não constituem segurança ou autorização real. Os dados são fictícios e disponíveis no código do protótipo.

## Validação

```bash
npm run format
npm run lint
npm run typecheck
npm run build
```
