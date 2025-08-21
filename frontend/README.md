## Consultório Médico – API (Node/Express) e Front-end (Vite/React)

Aplicação para gestão de consultório médico com API REST em Node.js/Express (dados em memória) e front-end em React (Vite), usando TailwindCSS e React Router.

### Stack
- Backend: Node.js, Express, CORS, Morgan
- Frontend: Vite + React, React Router, TailwindCSS, Axios/Fetch

### Requisitos
- Node.js 18+ e npm

---

### TL;DR (como rodar rápido)
- Backend:
  1. Instale deps: `npm install`
  2. Adicione scripts no `package.json`:
     ```json
     {
       "scripts": {
         "start": "node src/server.js",
         "dev": "nodemon src/server.js"
       }
     }
     ```
  3. Rode: `npm run dev` → API em `http://localhost:3000`

- Frontend:
  1. Crie o app: `npm create vite@latest frontend -- --template react`
  2. Instale deps: `cd frontend && npm i && npm i axios react-router-dom && npm i -D tailwindcss postcss autoprefixer && npx tailwindcss init -p`
  3. Configure Tailwind (ver abaixo) e rode: `npm run dev` → `http://localhost:5173`

---

### Estrutura sugerida
```
portifolio/
├─ src/                          # Backend (Node/Express)
│  ├─ controllers/
│  ├─ routes/
│  ├─ models/
│  ├─ app.js
│  └─ server.js
├─ frontend/                     # Front-end (Vite/React)
│  ├─ src/
│  │  ├─ components/
│  │  ├─ pages/
│  │  └─ services/
│  │     └─ api.js
│  ├─ index.html
│  └─ vite.config.js
├─ package.json
└─ README.md
```

---

## Backend (API REST)

- Dados em memória (arrays/objetos). Ao reiniciar o servidor, os dados são perdidos.
- Status: 200/201/204 para sucesso, 400/404 para erros comuns.

### Dependências
```
npm i express cors morgan
npm i -D nodemon
```

### Scripts (package.json)
```json
{
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  }
}
```

### Endpoints
- Pacientes (`/patients`)
  - GET `/patients` – listar
  - GET `/patients/:id` – detalhe
  - POST `/patients` – criar
    - body: `{ "name": string, "email": string, "phone": string }`
  - PUT `/patients/:id` – atualizar
  - DELETE `/patients/:id` – excluir

- Médicos (`/doctors`)
  - GET `/doctors`
  - GET `/doctors/:id`
  - POST `/doctors` – criar
    - body: `{ "name": string, "specialty": string, "email": string }`
  - PUT `/doctors/:id`
  - DELETE `/doctors/:id`

- Consultas (`/appointments`)
  - GET `/appointments`
  - GET `/appointments/:id`
  - POST `/appointments` – agendar
    - body: `{ "patientId": number, "doctorId": number, "date": ISOString, "reason": string }`
  - PUT `/appointments/:id`
  - DELETE `/appointments/:id` – cancelar

### Exemplos (cURL)
Criar paciente:
```bash
curl -X POST http://localhost:3000/patients \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana Silva","email":"ana@example.com","phone":"(11)99999-9999"}'
```
Listar consultas:
```bash
curl http://localhost:3000/appointments
```

---

## Front-end (Vite + React)

### Criar projeto
```
npm create vite@latest frontend -- --template react
```

### Instalar dependências
```
cd frontend
npm i
npm i axios react-router-dom
npm i -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Configurar Tailwind
`tailwind.config.js`:
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: { extend: {} },
  plugins: [],
}
```
`src/index.css` (ou `src/main.css`):
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Estrutura (frontend)
```
frontend/
└─ src/
   ├─ components/
   │  └─ NavBar.jsx
   ├─ pages/
   │  ├─ PatientsPage.jsx
   │  ├─ DoctorsPage.jsx
   │  └─ AppointmentsPage.jsx
   └─ services/
      └─ api.js
```

### Serviço HTTP `src/services/api.js`
```js
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000",
  headers: { "Content-Type": "application/json" },
});
```

### Rotas (exemplo)
```jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PatientsPage from "./pages/PatientsPage";
import DoctorsPage from "./pages/DoctorsPage";
import AppointmentsPage from "./pages/AppointmentsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/patients" replace />} />
        <Route path="/patients" element={<PatientsPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/appointments" element={<AppointmentsPage />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Rodar o front-end
```
npm run dev
```
- App: `http://localhost:5173`

---

### Notas
- Ajuste `baseURL` em `frontend/src/services/api.js` conforme o host/porta da API.
- Como os dados são em memória, crie pacientes e médicos antes de agendar consultas.

