# UltraBrutal Cards

Loja virtual de figurinhas e cartas colecionáveis, feita com HTML, CSS e JavaScript puros, sem framework e sem back-end. O projeto foi desenvolvido para a disciplina de Programação Frontend I.

## Integrantes
- Arthur de Oliveira
- Nicolas Cardoso da Silva

## Descrição da aplicação
A UltraBrutal é uma loja fictícia de figurinhas e cartas colecionáveis. O visitante pode conhecer a loja, ver os produtos em destaque e acessar o catálogo completo. Depois de criar uma conta e fazer login, ele monta um carrinho, finaliza a compra e acompanha o histórico de pedidos. Há também uma área de administrador, com relatórios de clientes e de compras.

Não existe servidor nem banco de dados. Todos os dados (clientes, sessão e compras) ficam no `localStorage` do navegador. Eles permanecem após recarregar a página, mas ficam disponíveis apenas naquele navegador e dispositivo.

## Funcionalidades
- **Página inicial:** apresentação da loja, produtos em destaque e formulário de contato.
- **Loja:** catálogo com 10 produtos, carrinho com agrupamento por item e quantidade, total calculado e botão de remover.
- **Cadastro:** criação de conta com nome, e-mail, senha e CPF. O botão só é liberado com todos os campos preenchidos, e e-mails repetidos são recusados. Cada cliente recebe um ID (`C001`, `C002`, ...).
- **Login e logout:** autenticação de clientes e do administrador. O menu mostra o nome de quem está logado.
- **Finalizar compra:** exige login e carrinho não vazio. A compra é salva com ID (`CP001`, `CP002`, ...), itens, total e data.
- **Minha conta:** dados do cliente e histórico das próprias compras.
- **Editar dados:** alteração de nome, e-mail, senha e CPF.
- **Painel do administrador:** acesso restrito, com relatórios de todos os clientes e de todas as compras.

## Páginas
| Página | Arquivo | Descrição |
| --- | --- | --- |
| Início | `index.html` | Apresentação, destaques e contato |
| Loja | `pages/loja.html` | Catálogo e carrinho |
| Cadastro | `pages/cadastro.html` | Criação de conta |
| Login | `pages/login.html` | Entrada de clientes e do administrador |
| Minha conta | `pages/conta.html` | Dados e histórico de compras (ou painel do admin) |
| Editar dados | `pages/editarDados.html` | Atualização do cadastro |
| Relatórios | `pages/relatorios.html` | Clientes e compras (somente admin) |

## Estrutura do projeto
```
├── index.html
├── assets/        # imagens dos produtos
├── css/           # um arquivo de estilo por página, mais o styles.css geral
├── js/
│   ├── nav.js         # menu de navegação, compartilhado entre as páginas
│   ├── loja.js        # catálogo e carrinho
│   ├── cadastro.js
│   ├── login.js
│   ├── conta.js
│   ├── editarDados.js
│   └── relatorios.js
└── pages/         # demais páginas HTML
```

## Dados salvos no `localStorage`
| Chave | Conteúdo |
| --- | --- |
| `clientes` | Lista de clientes: `id`, `nome`, `email`, `senha`, `cpf` |
| `usuarioLogado` | E-mail do cliente logado, ou `admin` |
| `compras` | Lista de compras: `id`, `cliente`, `itens`, `total`, `data` |

## Como executar
Não é preciso instalar nada.

1. Clone o repositório ou baixe o ZIP e extraia.
2. Abra o arquivo `index.html` no navegador.

Se preferir, use um servidor local, como a extensão Live Server do VS Code.

## Como testar
1. Em **Login**, acesse **Cadastre-se** e crie uma conta de cliente.
2. Entre com a conta criada, vá em **Loja**, adicione produtos ao carrinho e finalize a compra.
3. Em **Minha conta**, confira o histórico de compras e use **Editar Dados**.
4. Para ver a área administrativa, saia da conta e entre com o acesso de demonstração:
   - Usuário: `admin`
   - Senha: `123456`
5. Em **Ver Relatórios**, consulte todos os clientes e todas as compras.

## Limitações
Este é um projeto didático, só de front-end:
- Senhas e CPF ficam salvos em texto puro no `localStorage`, e o acesso de administrador está fixo no código. Não use dados reais.
- O formulário de contato da página inicial não envia a mensagem para lugar nenhum.
- O carrinho não é salvo: ao recarregar a página da loja, ele esvazia.
- Os dados são locais: limpar os dados do navegador apaga clientes e compras.

## Tecnologias utilizadas
- HTML5
- CSS3
- JavaScript (ES6)
- `localStorage` do navegador