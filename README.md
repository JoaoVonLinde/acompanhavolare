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

## Validação

```bash
npm run format
npm run lint
npm run typecheck
npm run build
```
