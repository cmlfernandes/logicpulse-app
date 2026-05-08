# logicpulse-app

Aplicação web da LogicPulse.

## Formulário de Contacto

Página de contacto profissional construída com **HTML5**, **Tailwind CSS** (via CDN) e **JavaScript vanilla**.

### Funcionalidades

- Design moderno e responsivo (mobile-first).
- Validação client-side em tempo real (`blur` + `input`).
- Feedback visual de erro/sucesso por campo.
- Contador de caracteres na mensagem.
- Estado de carregamento (loading) no botão de submissão.
- Alerta de sucesso animado.
- Acessibilidade básica: `label` associados, `aria` semântico via HTML, suporte a navegação por teclado.

### Campos validados

| Campo      | Regra                                              |
|------------|----------------------------------------------------|
| Nome       | Obrigatório, mínimo 2 caracteres                   |
| Apelido    | Obrigatório, mínimo 2 caracteres                   |
| Email      | Obrigatório, formato `nome@dominio.tld`            |
| Telefone   | Opcional, dígitos/espaços/`+-()` (7-20 caracteres) |
| Assunto    | Obrigatório, opção do `select`                     |
| Mensagem   | Obrigatório, entre 10 e 1000 caracteres            |
| Termos     | Obrigatório (checkbox)                             |

### Como executar

Abrir o ficheiro `index.html` diretamente no navegador, ou servir localmente:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .
```

### Estrutura

```
.
├── index.html   # Estrutura + estilos Tailwind
├── script.js    # Lógica de validação e submissão
└── README.md
```

### Próximos passos

- Substituir a simulação `setTimeout` em `script.js` por uma chamada real à API (ex: `fetch('/api/contact', ...)`).
- Adicionar proteção contra spam (reCAPTCHA / honeypot).
- Migrar Tailwind do CDN para build local em produção.
