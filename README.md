# CidadeSegura

App mobile para **reportar problemas urbanos de forma rápida e fácil**: buracos, iluminação
queimada, lixo, vazamentos e praças degradadas. O cidadão registra o problema com foto e
local, acompanha o andamento numa timeline e recebe notificações a cada mudança de status.

**Área:** Segurança · **Tema:** Aplicativo para reportar problemas urbanos

**Grupo:** Gustavo Pasqualin · Matheus Marques · Felipe Dangui

---

## Como rodar

**Pré-requisitos:** [Node.js](https://nodejs.org) 20 ou mais novo e o app **Expo Go** no
celular ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) /
[iOS](https://apps.apple.com/app/expo-go/id982107779)).

```bash
npm install
npm start
```

- **No celular:** leia o QR code que aparece no terminal com o Expo Go (Android) ou com a
  câmera (iOS). O celular e o computador precisam estar na mesma rede Wi-Fi.
- **No navegador:** aperte `w` no terminal (ou rode `npm run web`). O mapa usa uma versão
  ilustrada, porque o `react-native-maps` não funciona na web.
- **Emulador Android:** aperte `a` com o emulador do Android Studio aberto.

> Se a porta 8081 estiver ocupada, use `npx expo start --port 8095`.

### Entrar no app

Use a conta de demonstração (também tem um botão na tela de login que preenche os dados):

| E-mail | Senha |
|---|---|
| `gustavo@email.com` | `123456` |

"Entrar com Google" também funciona: é simulado e entra com a mesma conta. Você também
pode criar uma conta nova em **Cadastre-se**.

### Roteiro sugerido para a apresentação

1. **Começar** → login com a conta demo.
2. Na Home, toque em **Novo Reporte** e passe pelas 3 etapas (Tipo → Detalhes → Confirmação).
3. Toque em **Acompanhar reporte** e depois em **Simular atualização**: o status muda na
   timeline e chega uma notificação nova (o sino da Home mostra o contador).
4. Abra o **Mapa** (pins vermelho/amarelo/verde, filtros e legenda) e toque num pin.
5. Em **Perfil → Configurações** dá para **restaurar os dados de demonstração**.

---

## Tecnologias

| Item | Escolha |
|---|---|
| Base | React Native 0.88 + Expo SDK 58 (TypeScript) |
| Navegação | Expo Router (rotas por arquivos em `src/app`) |
| Estado | Zustand |
| Estilo | `StyleSheet` nativo + design tokens (`src/constants/theme.ts`) |
| Mapa | react-native-maps (Android/iOS), mapa ilustrado na web |
| Dados | Mockados no AsyncStorage, com camada de serviços pronta para uma API |
| Outros | expo-location, expo-image-picker, expo-linear-gradient, @expo/vector-icons |

## Estrutura de pastas

```
src/
├── app/                    # Telas (cada arquivo é uma rota do Expo Router)
│   ├── _layout.tsx         # Layout raiz: sessão + rotas públicas/protegidas
│   ├── index.tsx           # Redireciona para a abertura ou para a Home
│   ├── boas-vindas.tsx     # Splash / Onboarding
│   ├── login.tsx · cadastro.tsx
│   ├── (tabs)/             # Barra inferior: inicio, mapa, reportes, perfil
│   ├── novo-reporte.tsx    # Fluxo em 3 etapas
│   ├── reporte/[id].tsx    # Detalhes do reporte + timeline
│   ├── notificacoes.tsx
│   └── sobre.tsx · configuracoes.tsx · ajuda.tsx
├── components/             # Componentes reutilizáveis (Button, Input, Card, StatusBadge…)
│   └── map/                # ReportsMap (.tsx nativo / .web.tsx), StatusPin, MapLegend
├── constants/              # Tema, tipos de problema, imagens, configuração
├── data/mock.ts            # Dados iniciais (usuários, reportes, notificações)
├── hooks/                  # useUserLocation
├── services/               # Acesso a dados
│   ├── types.ts            # Contratos (interfaces) dos serviços
│   ├── mock/               # Implementação atual (AsyncStorage)
│   └── http/               # Esqueleto da implementação com API REST
├── store/                  # Stores Zustand (auth, reportes, notificações, configurações)
├── types/                  # Tipos de domínio (Report, User, AppNotification…)
└── utils/                  # Datas, ids, diálogos
```

## Backend: mock hoje, API amanhã

As telas e stores conhecem **apenas as interfaces** de `src/services/types.ts`. Hoje elas
são atendidas por `src/services/mock/` (AsyncStorage, com um atraso simulado de rede).
Na primeira execução o app grava os dados de `src/data/mock.ts`.

Para ligar uma API real:

1. Crie um arquivo `.env` com `EXPO_PUBLIC_API_URL=https://sua-api.com`.
2. Ajuste as rotas em `src/services/http/index.ts` (já existe um esqueleto REST).
3. Mude `USE_MOCK_API` para `false` em `src/constants/config.ts`.

## Scripts

| Comando | O que faz |
|---|---|
| `npm start` | Inicia o servidor do Expo |
| `npm run web` | Abre no navegador |
| `npm run typecheck` | Verifica os tipos (TypeScript) |
| `npm run lint` | Roda o ESLint |

## Observações

- **Mapa no Android fora do Expo Go:** num build próprio (`eas build`) o Google Maps exige uma
  chave de API, configurada no plugin `react-native-maps` do `app.json`. No Expo Go não é
  preciso.
- **Localização e câmera** pedem permissão na primeira vez que forem usadas.
- Os créditos das fotos de demonstração estão em
  [`assets/images/CREDITOS.md`](assets/images/CREDITOS.md).
